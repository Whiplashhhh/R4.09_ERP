package fr.minierp.client;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/** DTO de requete pour creer ou modifier un client. */
public record ClientRequest(
        @NotBlank String nom,
        @NotBlank String prenom,
        String telephone,
        @Email String email) {
}
