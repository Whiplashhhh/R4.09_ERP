/** Reflète les DTOs du backend (ClientResponse / ClientRequest). */
export interface Client {
  id: number;
  nom: string;
  prenom: string;
  telephone: string | null;
  email: string | null;
}

export type ClientRequest = Omit<Client, 'id'>;
