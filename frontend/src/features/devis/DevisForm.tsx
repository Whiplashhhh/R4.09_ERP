import { useEffect, useState } from 'react';
import { articleApi } from '../../api/articleApi';
import { clientApi } from '../../api/clientApi';
import { getApiErrorMessage } from '../../api/http';
import type { Article } from '../../types/article';
import type { Client } from '../../types/client';
import type { DevisRequest } from '../../types/devis';

interface Props {
  onSubmit: (data: DevisRequest) => void;
  onCancel: () => void;
}

/** Ligne en cours de saisie (en texte ; convertie à la soumission, validation côté backend). */
interface LigneForm {
  articleId: string;
  quantite: string;
}

export function DevisForm({ onSubmit, onCancel }: Props) {
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [clientId, setClientId] = useState('');
  const [lignes, setLignes] = useState<LigneForm[]>([{ articleId: '', quantite: '1' }]);

  useEffect(() => {
    clientApi
      .list()
      .then(setClients)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
    articleApi
      .list()
      .then(setArticles)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  }, []);

  const updateLigne = (index: number, change: Partial<LigneForm>) => {
    setLignes(lignes.map((l, i) => (i === index ? { ...l, ...change } : l)));
  };

  // Aperçu indicatif : le total de référence est toujours calculé par le backend.
  const total = lignes.reduce((sum, l) => {
    const article = articles.find((a) => a.id === parseInt(l.articleId, 10));
    return article ? sum + article.prixTtc * (parseInt(l.quantite, 10) || 0) : sum;
  }, 0);

  const handleSubmit = () => {
    onSubmit({
      clientId: parseInt(clientId, 10),
      lignes: lignes.map((l) => ({
        articleId: parseInt(l.articleId, 10),
        quantite: parseInt(l.quantite, 10),
      })),
    });
  };

  return (
    <div className="card">
      <h2>Nouveau devis</h2>

      {error && <p className="error">{error}</p>}

      <div className="form-grid">
        <label>
          Client
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">-- Choisir un client --</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom} {c.prenom}
              </option>
            ))}
          </select>
        </label>
      </div>

      <h3>Lignes</h3>
      {lignes.map((ligne, i) => (
        <div key={i} className="form-grid">
          <label>
            Article
            <select
              value={ligne.articleId}
              onChange={(e) => updateLigne(i, { articleId: e.target.value })}
            >
              <option value="">-- Choisir un article --</option>
              {articles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.libelle} ({a.prixTtc.toFixed(2)} €)
                </option>
              ))}
            </select>
          </label>
          <label>
            Quantité
            <input
              type="number"
              min="1"
              value={ligne.quantite}
              onChange={(e) => updateLigne(i, { quantite: e.target.value })}
            />
          </label>
          {lignes.length > 1 && (
            <div className="actions">
              <button
                className="danger"
                onClick={() => setLignes(lignes.filter((_, j) => j !== i))}
              >
                Retirer
              </button>
            </div>
          )}
        </div>
      ))}

      <div className="actions">
        <button
          className="secondary"
          onClick={() => setLignes([...lignes, { articleId: '', quantite: '1' }])}
        >
          Ajouter une ligne
        </button>
      </div>

      <p>
        <strong>Total : {total.toFixed(2)} €</strong>
      </p>

      <div className="actions">
        <button onClick={handleSubmit}>Enregistrer</button>
        <button className="secondary" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </div>
  );
}
