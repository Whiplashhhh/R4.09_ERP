package fr.minierp.devis;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.junit.jupiter.api.Test;

import fr.minierp.article.Article;
import fr.minierp.client.Client;

class DevisResponseTest {

    @Test
    void totalEstLaSommeDesQuantitesFoisPrixUnitaires() {
        Client client = new Client("Dupont", "Anna", null, null);
        Devis devis = new Devis(client, LocalDate.of(2026, 6, 11));
        devis.getLignes().add(new LigneDevis(
                new Article("Stylo", null, 10, new BigDecimal("1.50")), 3, new BigDecimal("1.50")));
        devis.getLignes().add(new LigneDevis(
                new Article("Cahier", null, 5, new BigDecimal("3.20")), 2, new BigDecimal("3.20")));

        DevisResponse response = DevisResponse.from(devis);

        // 3 x 1.50 + 2 x 3.20 = 10.90
        assertEquals(new BigDecimal("10.90"), response.total());
        assertEquals(StatutDevis.BROUILLON, response.statut());
    }

    @Test
    void totalUtiliseLePrixUnitaireSnapshotPasLePrixActuelDeLArticle() {
        Article article = new Article("Stylo", null, 10, new BigDecimal("1.50"));
        Client client = new Client("Dupont", "Anna", null, null);
        Devis devis = new Devis(client, LocalDate.of(2026, 6, 11));
        devis.getLignes().add(new LigneDevis(article, 2, article.getPrixTtc()));

        // Le prix de l'article change apres la creation du devis
        article.setPrixTtc(new BigDecimal("9.99"));

        assertEquals(new BigDecimal("3.00"), DevisResponse.from(devis).total());
    }
}
