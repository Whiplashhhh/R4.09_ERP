package fr.minierp.devis;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import fr.minierp.client.Client;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
public class Devis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Client client;

    private LocalDate date;

    @Enumerated(EnumType.STRING)
    private StatutDevis statut;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "devis_id", nullable = false)
    private List<LigneDevis> lignes = new ArrayList<>();

    protected Devis() {
        // requis par JPA
    }

    public Devis(Client client, LocalDate date) {
        this.client = client;
        this.date = date;
        this.statut = StatutDevis.BROUILLON;
    }

    public Long getId() {
        return id;
    }

    public Client getClient() {
        return client;
    }

    public LocalDate getDate() {
        return date;
    }

    public StatutDevis getStatut() {
        return statut;
    }

    public void setStatut(StatutDevis statut) {
        this.statut = statut;
    }

    public List<LigneDevis> getLignes() {
        return lignes;
    }
}
