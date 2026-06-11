/** Reflète les DTOs du backend (ArticleResponse / ArticleRequest). */
export interface Article {
  id: number;
  libelle: string;
  gencod: string | null;
  quantiteStock: number;
  prixTtc: number;
}

export type ArticleRequest = Omit<Article, 'id'>;
