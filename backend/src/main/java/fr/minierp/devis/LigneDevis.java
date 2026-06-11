package fr.minierp.devis;

import java.math.BigDecimal;

import fr.minierp.article.Article;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class LigneDevis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Article article;

    private int quantite;

    /** Snapshot du prixTtc de l'article au moment de l'ajout (les anciens devis ne bougent pas). */
    @Column(precision = 10, scale = 2)
    private BigDecimal prixUnitaire;

    protected LigneDevis() {
        // requis par JPA
    }

    public LigneDevis(Article article, int quantite, BigDecimal prixUnitaire) {
        this.article = article;
        this.quantite = quantite;
        this.prixUnitaire = prixUnitaire;
    }

    public Long getId() {
        return id;
    }

    public Article getArticle() {
        return article;
    }

    public int getQuantite() {
        return quantite;
    }

    public BigDecimal getPrixUnitaire() {
        return prixUnitaire;
    }
}
