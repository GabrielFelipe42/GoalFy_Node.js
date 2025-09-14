import { IClientService } from '../../domain/services/IClientService';
import { IClientRepository } from '../../domain/repositories/IClientRepository';
import { Client, CreateClientData, UpdateClientData } from '../../domain/entities/Client';

export class ClientService implements IClientService {
  constructor(private clientRepository: IClientRepository) {}

  async getAllClients(): Promise<Client[]> {
    return await this.clientRepository.findAll();
  }

  async getClientById(id: string): Promise<Client> {
    const client = await this.clientRepository.findById(id);
    
    if (!client) {
      throw new Error('Cliente não encontrado');
    }

    return client;
  }

  async createClient(data: CreateClientData): Promise<Client> {
    // Verificar se já existe um cliente com o mesmo email
    const existingClient = await this.clientRepository.findByEmail(data.email);
    
    if (existingClient) {
      throw new Error('Já existe um cliente com este email');
    }

    return await this.clientRepository.create(data);
  }

  async updateClient(id: string, data: UpdateClientData): Promise<Client> {
    // Verificar se o cliente existe
    const existingClient = await this.clientRepository.findById(id);
    
    if (!existingClient) {
      throw new Error('Cliente não encontrado');
    }

    // Se está alterando o email, verificar se não existe outro cliente com o mesmo email
    if (data.email && data.email !== existingClient.email) {
      const clientWithEmail = await this.clientRepository.findByEmail(data.email);
      
      if (clientWithEmail) {
        throw new Error('Já existe um cliente com este email');
      }
    }

    return await this.clientRepository.update(id, data);
  }

  async deleteClient(id: string): Promise<void> {
    // Verificar se o cliente existe
    const existingClient = await this.clientRepository.findById(id);
    
    if (!existingClient) {
      throw new Error('Cliente não encontrado');
    }

    await this.clientRepository.delete(id);
  }
}
