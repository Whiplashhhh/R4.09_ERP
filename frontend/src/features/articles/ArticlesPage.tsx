import { useEffect, useState } from 'react';
import { articleApi } from '../../api/articleApi';
import { getApiErrorMessage } from '../../api/http';
import { SEUIL_STOCK_BAS } from '../../types/article';
import type { Article, ArticleRequest } from '../../types/article';
import { ArticleForm } from './ArticleForm';

export function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);
  // null = pas de formulaire ; 'new' = création ; un Article = édition
  const [editing, setEditing] = useState<Article | 'new' | null>(null);

  const reload = () => {
    articleApi
      .list()
      .then(setArticles)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  useEffect(reload, []);

  const handleSubmit = (data: ArticleRequest) => {
    setError(null);
    const call =
      editing === 'new' || editing === null
        ? articleApi.create(data)
        : articleApi.update(editing.id, data);
    call
      .then(() => {
        setEditing(null);
        reload();
      })
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  const handleDelete = (article: Article) => {
    setError(null);
    articleApi
      .remove(article.id)
      .then(reload)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  return (
    <section>
      <header className="page-header">
        <h1>Articles</h1>
        <button onClick={() => setEditing('new')}>Nouvel article</button>
      </header>

      {error && <p className="error">{error}</p>}

      {editing && (
        <ArticleForm
          initial={editing === 'new' ? null : editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      )}

      <table>
        <thead>
          <tr>
            <th>Libellé</th>
            <th>Gencod</th>
            <th>Stock</th>
            <th>Prix TTC</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {articles.map((a) => (
            <tr key={a.id}>
              <td>{a.libelle}</td>
              <td>{a.gencod}</td>
              <td className={a.quantiteStock <= SEUIL_STOCK_BAS ? 'stock-bas' : ''}>
                {a.quantiteStock}
              </td>
              <td>{a.prixTtc.toFixed(2)} €</td>
              <td className="actions">
                <button onClick={() => setEditing(a)}>Modifier</button>
                <button className="danger" onClick={() => handleDelete(a)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
          {articles.length === 0 && (
            <tr>
              <td colSpan={5}>Aucun article.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
