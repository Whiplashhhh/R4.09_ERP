package fr.minierp.devis;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * DTO de reponse pour exposer un devis dans l'API.
 * Le total est toujours calcule (somme des lignes), jamais stocke.
 */
public record DevisResponse(
        Long id,
        Long clientId,
        String clientNom,
        String clientPrenom,
        LocalDate date,
        StatutDevis statut,
        List<LigneDevisResponse> lignes,
        BigDecimal total) {

    static DevisResponse from(Devis devis) {
        BigDecimal total = devis.getLignes().stream()
                .map(l -> l.getPrixUnitaire().multiply(BigDecimal.valueOf(l.getQuantite())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return new DevisResponse(
                devis.getId(),
                devis.getClient().getId(),
                devis.getClient().getNom(),
                devis.getClient().getPrenom(),
                devis.getDate(),
                devis.getStatut(),
                devis.getLignes().stream().map(LigneDevisResponse::from).toList(),
                total);
    }
}
