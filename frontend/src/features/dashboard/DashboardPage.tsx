import { useEffect, useState } from 'react';
import { articleApi } from '../../api/articleApi';
import { clientApi } from '../../api/clientApi';
import { devisApi } from '../../api/devisApi';
import { getApiErrorMessage } from '../../api/http';
import { SEUIL_STOCK_BAS } from '../../types/article';
import type { Article } from '../../types/article';
import type { Client } from '../../types/client';
import type { Devis } from '../../types/devis';

const eur = (n: number) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

export function DashboardPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [devis, setDevis] = useState<Devis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([clientApi.list(), articleApi.list(), devisApi.list()])
      .then(([c, a, d]) => {
        setClients(c);
        setArticles(a);
        setDevis(d);
      })
      .catch((e: unknown) => setError(getApiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Chargement…</p>;
  }

  const brouillons = devis.filter((d) => d.statut === 'BROUILLON');
  const acceptes = devis.filter((d) => d.statut === 'ACCEPTE');
  const montantEnAttente = brouillons.reduce((somme, d) => somme + d.total, 0);
  const montantAccepte = acceptes.reduce((somme, d) => somme + d.total, 0);
  const unitesEnStock = articles.reduce((somme, a) => somme + a.quantiteStock, 0);
  const valeurStock = articles.reduce((somme, a) => somme + a.quantiteStock * a.prixTtc, 0);
  const stockBas = articles.filter((a) => a.quantiteStock <= SEUIL_STOCK_BAS);
  const derniersDevis = [...devis].sort((x, y) => y.id - x.id).slice(0, 5);

  return (
    <section>
      <header className="page-header">
        <h1>Tableau de bord</h1>
      </header>

      {error && <p className="error">{error}</p>}

      <div className="kpi-grid">
        <div className="kpi">
          <span className="kpi-label">Montant en attente</span>
          <span className="kpi-value">{eur(montantEnAttente)}</span>
          <span className="kpi-sub">
            {brouillons.length} devis brouillon{brouillons.length > 1 ? 's' : ''}
          </span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Montant accepté</span>
          <span className="kpi-value">{eur(montantAccepte)}</span>
          <span className="kpi-sub">
            {acceptes.length} devis accepté{acceptes.length > 1 ? 's' : ''}
          </span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Valeur du stock</span>
          <span className="kpi-value">{eur(valeurStock)}</span>
          <span className="kpi-sub">
            {unitesEnStock} unités · {articles.length} référence{articles.length > 1 ? 's' : ''}
          </span>
        </div>
        <div className={stockBas.length > 0 ? 'kpi kpi-alerte' : 'kpi'}>
          <span className="kpi-label">Stock bas (≤ {SEUIL_STOCK_BAS})</span>
          <span className="kpi-value">{stockBas.length}</span>
          <span className="kpi-sub">article{stockBas.length > 1 ? 's' : ''} à réapprovisionner</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Clients</span>
          <span className="kpi-value">{clients.length}</span>
          <span className="kpi-sub">dans la base</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Devis</span>
          <span className="kpi-value">{devis.length}</span>
          <span className="kpi-sub">
            {brouillons.length} brouillon{brouillons.length > 1 ? 's' : ''} · {acceptes.length}{' '}
            accepté{acceptes.length > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      <h2 className="section-title">Articles en stock bas</h2>
      {stockBas.length === 0 ? (
        <p className="muted">Aucun article en stock bas.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Libellé</th>
              <th>Gencod</th>
              <th>Stock</th>
              <th>Prix TTC</th>
            </tr>
          </thead>
          <tbody>
            {stockBas.map((a) => (
              <tr key={a.id}>
                <td>{a.libelle}</td>
                <td>{a.gencod}</td>
                <td className="stock-bas">{a.quantiteStock}</td>
                <td>{eur(a.prixTtc)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 className="section-title">Derniers devis</h2>
      {derniersDevis.length === 0 ? (
        <p className="muted">Aucun devis.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>N°</th>
              <th>Client</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {derniersDevis.map((d) => (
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
                <td>{eur(d.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
