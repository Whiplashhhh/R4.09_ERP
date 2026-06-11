package fr.minierp.devis;

import org.springframework.data.jpa.repository.JpaRepository;

public interface DevisRepository extends JpaRepository<Devis, Long> {

    boolean existsByClientId(Long clientId);

    boolean existsByLignesArticleId(Long articleId);
}
