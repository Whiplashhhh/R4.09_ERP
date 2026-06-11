package fr.minierp.article;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import fr.minierp.common.ConflictException;
import fr.minierp.common.NotFoundException;
import fr.minierp.devis.DevisRepository;

@Service
@Transactional
public class ArticleService {

    private final ArticleRepository repository;
    private final DevisRepository devisRepository;

    public ArticleService(ArticleRepository repository, DevisRepository devisRepository) {
        this.repository = repository;
        this.devisRepository = devisRepository;
    }

    @Transactional(readOnly = true)
    public List<ArticleResponse> findAll() {
        return repository.findAll().stream().map(ArticleResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public ArticleResponse findById(Long id) {
        return ArticleResponse.from(getOrThrow(id));
    }

    public ArticleResponse create(ArticleRequest request) {
        Article article = new Article(
                request.libelle(), request.gencod(), request.quantiteStock(), request.prixTtc());
        return ArticleResponse.from(repository.save(article));
    }

    public ArticleResponse update(Long id, ArticleRequest request) {
        Article article = getOrThrow(id);
        article.setLibelle(request.libelle());
        article.setGencod(request.gencod());
        article.setQuantiteStock(request.quantiteStock());
        article.setPrixTtc(request.prixTtc());
        return ArticleResponse.from(article);
    }

    public void delete(Long id) {
        Article article = getOrThrow(id);
        if (devisRepository.existsByLignesArticleId(id)) {
            throw new ConflictException("Suppression impossible : l'article « " + article.getLibelle()
                    + " » est utilisé dans au moins un devis.");
        }
        repository.delete(article);
    }

    private Article getOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Article " + id + " introuvable"));
    }
}
