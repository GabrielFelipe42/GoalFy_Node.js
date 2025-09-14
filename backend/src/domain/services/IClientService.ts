import { Client, CreateClientData, UpdateClientData } from '../entities/Client';

export interface IClientService {
  getAllClients(): Promise<Client[]>;
  getClientById(id: string): Promise<Client>;
  createClient(data: CreateClientData): Promise<Client>;
  updateClient(id: string, data: UpdateClientData): Promise<Client>;
  deleteClient(id: string): Promise<void>;
}
