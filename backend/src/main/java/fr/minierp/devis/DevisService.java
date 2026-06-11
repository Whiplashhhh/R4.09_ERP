package fr.minierp.devis;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import fr.minierp.article.Article;
import fr.minierp.article.ArticleRepository;
import fr.minierp.client.Client;
import fr.minierp.client.ClientRepository;
import fr.minierp.common.ConflictException;
import fr.minierp.common.NotFoundException;

@Service
@Transactional
public class DevisService {

    private final DevisRepository repository;
    private final ClientRepository clientRepository;
    private final ArticleRepository articleRepository;

    public DevisService(DevisRepository repository, ClientRepository clientRepository,
            ArticleRepository articleRepository) {
        this.repository = repository;
        this.clientRepository = clientRepository;
        this.articleRepository = articleRepository;
    }

    @Transactional(readOnly = true)
    public List<DevisResponse> findAll() {
        return repository.findAll().stream().map(DevisResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public DevisResponse findById(Long id) {
        return DevisResponse.from(getOrThrow(id));
    }

    public DevisResponse create(DevisRequest request) {
        Client client = clientRepository.findById(request.clientId())
                .orElseThrow(() -> new NotFoundException("Client " + request.clientId() + " introuvable"));
        Devis devis = new Devis(client, LocalDate.now());
        for (LigneDevisRequest ligne : request.lignes()) {
            Article article = articleRepository.findById(ligne.articleId())
                    .orElseThrow(() -> new NotFoundException("Article " + ligne.articleId() + " introuvable"));
            // prixUnitaire = snapshot du prix de l'article au moment de la creation
            devis.getLignes().add(new LigneDevis(article, ligne.quantite(), article.getPrixTtc()));
        }
        return DevisResponse.from(repository.save(devis));
    }

    public DevisResponse accepter(Long id) {
        Devis devis = getOrThrow(id);
        if (devis.getStatut() == StatutDevis.ACCEPTE) {
            throw new ConflictException("Le devis n°" + id + " est déjà accepté.");
        }
        // Decremente le stock ligne par ligne ; un meme article peut apparaitre sur
        // plusieurs lignes, le controle se fait donc sur le stock deja decremente.
        // En cas de stock insuffisant, l'exception annule toute la transaction.
        for (LigneDevis ligne : devis.getLignes()) {
            Article article = ligne.getArticle();
            if (article.getQuantiteStock() < ligne.getQuantite()) {
                throw new ConflictException("Stock insuffisant pour « " + article.getLibelle()
                        + " » : " + article.getQuantiteStock() + " en stock, "
                        + ligne.getQuantite() + " demandé(s).");
            }
            article.setQuantiteStock(article.getQuantiteStock() - ligne.getQuantite());
        }
        devis.setStatut(StatutDevis.ACCEPTE);
        return DevisResponse.from(devis);
    }

    public void delete(Long id) {
        Devis devis = getOrThrow(id);
        if (devis.getStatut() == StatutDevis.ACCEPTE) {
            throw new ConflictException("Le devis n°" + id + " est accepté et ne peut plus être supprimé.");
        }
        repository.delete(devis);
    }

    private Devis getOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Devis " + id + " introuvable"));
    }
}
