/** Reflète les DTOs du backend (DevisResponse / DevisRequest). */
export type StatutDevis = 'BROUILLON' | 'ACCEPTE';

export interface LigneDevis {
  id: number;
  articleId: number;
  articleLibelle: string;
  quantite: number;
  prixUnitaire: number;
}

export interface Devis {
  id: number;
  clientId: number;
  clientNom: string;
  clientPrenom: string;
  date: string;
  statut: StatutDevis;
  lignes: LigneDevis[];
  total: number;
}

export interface DevisRequest {
  clientId: number;
  lignes: { articleId: number; quantite: number }[];
}
