import { http } from './http';
import type { Devis, DevisRequest } from '../types/devis';

export const devisApi = {
  list: () => http.get<Devis[]>('/devis').then((r) => r.data),
  create: (data: DevisRequest) => http.post<Devis>('/devis', data).then((r) => r.data),
  accepter: (id: number) => http.post<Devis>(`/devis/${id}/accepter`).then((r) => r.data),
  remove: (id: number) => http.delete(`/devis/${id}`).then(() => undefined),
};
