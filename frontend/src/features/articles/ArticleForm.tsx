import { useState } from 'react';
import type { Article, ArticleRequest } from '../../types/article';

interface Props {
  /** Article à éditer, ou null pour une création. */
  initial: Article | null;
  onSubmit: (data: ArticleRequest) => void;
  onCancel: () => void;
}

export function ArticleForm({ initial, onSubmit, onCancel }: Props) {
  const [libelle, setLibelle] = useState(initial?.libelle ?? '');
  const [gencod, setGencod] = useState(initial?.gencod ?? '');
  // Champs numériques gérés en texte ; convertis à la soumission (validation côté backend).
  const [quantiteStock, setQuantiteStock] = useState(initial ? String(initial.quantiteStock) : '');
  const [prixTtc, setPrixTtc] = useState(initial ? String(initial.prixTtc) : '');

  const handleSubmit = () => {
    onSubmit({
      libelle,
      gencod: gencod || null,
      quantiteStock: parseInt(quantiteStock, 10),
      prixTtc: parseFloat(prixTtc),
    });
  };

  return (
    <div className="card">
      <h2>{initial ? `Modifier ${initial.libelle}` : 'Nouvel article'}</h2>
      <div className="form-grid">
        <label>
          Libellé
          <input value={libelle} onChange={(e) => setLibelle(e.target.value)} />
        </label>
        <label>
          Gencod (code-barres)
          <input value={gencod} onChange={(e) => setGencod(e.target.value)} />
        </label>
        <label>
          Quantité en stock
          <input
            type="number"
            min="0"
            value={quantiteStock}
            onChange={(e) => setQuantiteStock(e.target.value)}
          />
        </label>
        <label>
          Prix TTC (€)
          <input
            type="number"
            min="0"
            step="0.01"
            value={prixTtc}
            onChange={(e) => setPrixTtc(e.target.value)}
          />
        </label>
      </div>
      <div className="actions">
        <button onClick={handleSubmit}>Enregistrer</button>
        <button className="secondary" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </div>
  );
}
