import { http } from './http';
import type { Client, ClientRequest } from '../types/client';

export const clientApi = {
  list: () => http.get<Client[]>('/clients').then((r) => r.data),
  create: (data: ClientRequest) => http.post<Client>('/clients', data).then((r) => r.data),
  update: (id: number, data: ClientRequest) =>
    http.put<Client>(`/clients/${id}`, data).then((r) => r.data),
  remove: (id: number) => http.delete(`/clients/${id}`).then(() => undefined),
};
