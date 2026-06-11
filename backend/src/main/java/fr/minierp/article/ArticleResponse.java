package fr.minierp.article;

import java.math.BigDecimal;

/** DTO de reponse pour exposer un article dans l'API. */
public record ArticleResponse(Long id, String libelle, String gencod, int quantiteStock, BigDecimal prixTtc) {

    static ArticleResponse from(Article article) {
        return new ArticleResponse(
                article.getId(),
                article.getLibelle(),
                article.getGencod(),
                article.getQuantiteStock(),
                article.getPrixTtc());
    }
}
