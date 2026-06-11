import { useEffect, useState } from 'react';
import { devisApi } from '../../api/devisApi';
import { getApiErrorMessage } from '../../api/http';
import type { Devis, DevisRequest } from '../../types/devis';
import { DevisForm } from './DevisForm';

export function DevisPage() {
  const [devis, setDevis] = useState<Devis[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  // id du devis dont le détail (lignes) est affiché, ou null
  const [detailId, setDetailId] = useState<number | null>(null);

  const reload = () => {
    devisApi
      .list()
      .then(setDevis)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  useEffect(reload, []);

  const handleSubmit = (data: DevisRequest) => {
    setError(null);
    devisApi
      .create(data)
      .then(() => {
        setCreating(false);
        reload();
      })
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  const handleAccepter = (d: Devis) => {
    setError(null);
    devisApi
      .accepter(d.id)
      .then(reload)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  const handleDelete = (d: Devis) => {
    setError(null);
    devisApi
      .remove(d.id)
      .then(reload)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  const detail = devis.find((d) => d.id === detailId) ?? null;

  return (
    <section>
      <header className="page-header">
        <h1>Devis</h1>
        <button onClick={() => setCreating(true)}>Nouveau devis</button>
      </header>

      {error && <p className="error">{error}</p>}

      {creating && <DevisForm onSubmit={handleSubmit} onCancel={() => setCreating(false)} />}

      <table>
        <thead>
          <tr>
            <th>N°</th>
            <th>Client</th>
            <th>Date</th>
            <th>Statut</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {devis.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>
                {d.clientNom} {d.clientPrenom}
              </td>
              <td>{new Date(d.date).toLocaleDateString('fr-FR')}</td>
              <td>
                <span className={`badge ${d.statut === 'ACCEPTE' ? 'accepte' : 'brouillon'}`}>
                  {d.statut === 'ACCEPTE' ? 'Accepté' : 'Brouillon'}
                </span>
              </td>
              <td>{d.total.toFixed(2)} €</td>
              <td className="actions">
                <button
                  className="secondary"
                  onClick={() => setDetailId(detailId === d.id ? null : d.id)}
                >
                  {detailId === d.id ? 'Masquer' : 'Détail'}
                </button>
                {d.statut === 'BROUILLON' && (
                  <>
                    <button onClick={() => handleAccepter(d)}>Accepter</button>
                    <button className="danger" onClick={() => handleDelete(d)}>
                      Supprimer
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {devis.length === 0 && (
            <tr>
              <td colSpan={6}>Aucun devis.</td>
            </tr>
          )}
        </tbody>
      </table>

      {detail && (
        <div className="card">
          <h2>Devis n°{detail.id}</h2>
          <table>
            <thead>
              <tr>
                <th>Article</th>
                <th>Quantité</th>
                <th>Prix unitaire</th>
                <th>Total ligne</th>
              </tr>
            </thead>
            <tbody>
              {detail.lignes.map((l) => (
                <tr key={l.id}>
                  <td>{l.articleLibelle}</td>
                  <td>{l.quantite}</td>
                  <td>{l.prixUnitaire.toFixed(2)} €</td>
                  <td>{(l.quantite * l.prixUnitaire).toFixed(2)} €</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            <strong>Total : {detail.total.toFixed(2)} €</strong>
          </p>
        </div>
      )}
    </section>
  );
}
