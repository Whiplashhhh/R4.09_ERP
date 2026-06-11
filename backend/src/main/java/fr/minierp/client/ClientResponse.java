package fr.minierp.client;

/** DTO de reponse pour exposer un client dans l'API. */
public record ClientResponse(Long id, String nom, String prenom, String telephone, String email) {

    static ClientResponse from(Client client) {
        return new ClientResponse(
                client.getId(),
                client.getNom(),
                client.getPrenom(),
                client.getTelephone(),
                client.getEmail());
    }
}
