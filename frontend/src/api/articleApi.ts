import { http } from './http';
import type { Article, ArticleRequest } from '../types/article';

export const articleApi = {
  list: () => http.get<Article[]>('/articles').then((r) => r.data),
  create: (data: ArticleRequest) => http.post<Article>('/articles', data).then((r) => r.data),
  update: (id: number, data: ArticleRequest) =>
    http.put<Article>(`/articles/${id}`, data).then((r) => r.data),
  remove: (id: number) => http.delete(`/articles/${id}`).then(() => undefined),
};
