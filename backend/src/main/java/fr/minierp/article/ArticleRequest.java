package fr.minierp.article;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

/** DTO de requete pour creer ou modifier un article. */
public record ArticleRequest(
        @NotBlank String libelle,
        String gencod,
        @NotNull @PositiveOrZero Integer quantiteStock,
        @NotNull @PositiveOrZero BigDecimal prixTtc) {
}
