package fr.minierp.devis;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

/** DTO de requete pour une ligne d'un devis a creer. */
public record LigneDevisRequest(
        @NotNull Long articleId,
        @NotNull @Positive Integer quantite) {
}
