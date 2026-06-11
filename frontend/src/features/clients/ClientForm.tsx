import { useState } from 'react';
import type { Client, ClientRequest } from '../../types/client';

interface Props {
  /** Client à éditer, ou null pour une création. */
  initial: Client | null;
  onSubmit: (data: ClientRequest) => void;
  onCancel: () => void;
}

export function ClientForm({ initial, onSubmit, onCancel }: Props) {
  const [nom, setNom] = useState(initial?.nom ?? '');
  const [prenom, setPrenom] = useState(initial?.prenom ?? '');
  const [telephone, setTelephone] = useState(initial?.telephone ?? '');
  const [email, setEmail] = useState(initial?.email ?? '');

  const handleSubmit = () => {
    onSubmit({ nom, prenom, telephone: telephone || null, email: email || null });
  };

  return (
    <div className="card">
      <h2>{initial ? `Modifier ${initial.prenom} ${initial.nom}` : 'Nouveau client'}</h2>
      <div className="form-grid">
        <label>
          Nom
          <input value={nom} onChange={(e) => setNom(e.target.value)} />
        </label>
        <label>
          Prénom
          <input value={prenom} onChange={(e) => setPrenom(e.target.value)} />
        </label>
        <label>
          Téléphone
          <input value={telephone} onChange={(e) => setTelephone(e.target.value)} />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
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
