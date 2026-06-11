package fr.minierp.client;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import fr.minierp.common.NotFoundException;

@Service
@Transactional
public class ClientService {

    private final ClientRepository repository;

    public ClientService(ClientRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<ClientResponse> findAll() {
        return repository.findAll().stream().map(ClientResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public ClientResponse findById(Long id) {
        return ClientResponse.from(getOrThrow(id));
    }

    public ClientResponse create(ClientRequest request) {
        Client client = new Client(request.nom(), request.prenom(), request.telephone(), request.email());
        return ClientResponse.from(repository.save(client));
    }

    public ClientResponse update(Long id, ClientRequest request) {
        Client client = getOrThrow(id);
        client.setNom(request.nom());
        client.setPrenom(request.prenom());
        client.setTelephone(request.telephone());
        client.setEmail(request.email());
        return ClientResponse.from(client);
    }

    public void delete(Long id) {
        repository.delete(getOrThrow(id));
    }

    private Client getOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Client " + id + " introuvable"));
    }
}
