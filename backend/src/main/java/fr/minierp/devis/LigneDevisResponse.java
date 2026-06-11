package fr.minierp.devis;

import java.math.BigDecimal;

/** DTO de reponse pour une ligne de devis. */
public record LigneDevisResponse(
        Long id,
        Long articleId,
        String articleLibelle,
        int quantite,
        BigDecimal prixUnitaire) {

    static LigneDevisResponse from(LigneDevis ligne) {
        return new LigneDevisResponse(
                ligne.getId(),
                ligne.getArticle().getId(),
                ligne.getArticle().getLibelle(),
                ligne.getQuantite(),
                ligne.getPrixUnitaire());
    }
}
