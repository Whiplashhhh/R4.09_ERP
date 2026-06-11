package fr.minierp.devis;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

/** DTO de requete pour creer un devis (au moins une ligne). */
public record DevisRequest(
        @NotNull Long clientId,
        @NotEmpty @Valid List<LigneDevisRequest> lignes) {
}
