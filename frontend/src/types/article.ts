/** Reflète les DTOs du backend (ArticleResponse / ArticleRequest). */
export interface Article {
  id: number;
  libelle: string;
  gencod: string | null;
  quantiteStock: number;
  prixTtc: number;
}

export type ArticleRequest = Omit<Article, 'id'>;

/** En dessous ou égal à ce seuil, un article est considéré en stock bas. */
export const SEUIL_STOCK_BAS = 5;
