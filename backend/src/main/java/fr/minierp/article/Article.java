package fr.minierp.article;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Article {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String libelle;
    private String gencod;
    private int quantiteStock;

    @Column(precision = 10, scale = 2)
    private BigDecimal prixTtc;

    protected Article() {
        // requis par JPA
    }

    public Article(String libelle, String gencod, int quantiteStock, BigDecimal prixTtc) {
        this.libelle = libelle;
        this.gencod = gencod;
        this.quantiteStock = quantiteStock;
        this.prixTtc = prixTtc;
    }

    public Long getId() {
        return id;
    }

    public String getLibelle() {
        return libelle;
    }

    public void setLibelle(String libelle) {
        this.libelle = libelle;
    }

    public String getGencod() {
        return gencod;
    }

    public void setGencod(String gencod) {
        this.gencod = gencod;
    }

    public int getQuantiteStock() {
        return quantiteStock;
    }

    public void setQuantiteStock(int quantiteStock) {
        this.quantiteStock = quantiteStock;
    }

    public BigDecimal getPrixTtc() {
        return prixTtc;
    }

    public void setPrixTtc(BigDecimal prixTtc) {
        this.prixTtc = prixTtc;
    }
}
