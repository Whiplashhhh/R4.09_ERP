import { useEffect, useState } from 'react';
import { clientApi } from '../../api/clientApi';
import { getApiErrorMessage } from '../../api/http';
import type { Client, ClientRequest } from '../../types/client';
import { ClientForm } from './ClientForm';

export function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [error, setError] = useState<string | null>(null);
  // null = pas de formulaire ; 'new' = création ; un Client = édition
  const [editing, setEditing] = useState<Client | 'new' | null>(null);

  const reload = () => {
    clientApi
      .list()
      .then(setClients)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  useEffect(reload, []);

  const handleSubmit = (data: ClientRequest) => {
    setError(null);
    const call =
      editing === 'new' || editing === null
        ? clientApi.create(data)
        : clientApi.update(editing.id, data);
    call
      .then(() => {
        setEditing(null);
        reload();
      })
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  const handleDelete = (client: Client) => {
    setError(null);
    clientApi
      .remove(client.id)
      .then(reload)
      .catch((e: unknown) => setError(getApiErrorMessage(e)));
  };

  return (
    <section>
      <header className="page-header">
        <h1>Clients</h1>
        <button onClick={() => setEditing('new')}>Nouveau client</button>
      </header>

      {error && <p className="error">{error}</p>}

      {editing && (
        <ClientForm
          initial={editing === 'new' ? null : editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      )}

      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Téléphone</th>
            <th>Email</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id}>
              <td>{c.nom}</td>
              <td>{c.prenom}</td>
              <td>{c.telephone}</td>
              <td>{c.email}</td>
              <td className="actions">
                <button onClick={() => setEditing(c)}>Modifier</button>
                <button className="danger" onClick={() => handleDelete(c)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
          {clients.length === 0 && (
            <tr>
              <td colSpan={5}>Aucun client.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
