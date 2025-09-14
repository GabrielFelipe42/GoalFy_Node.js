import { IClientRepository } from '../../domain/repositories/IClientRepository';
import { Client, CreateClientData, UpdateClientData } from '../../domain/entities/Client';
import prisma from '../database/PrismaClient';

export class ClientRepository implements IClientRepository {
  async findAll(): Promise<Client[]> {
    const clients = await prisma.client.findMany({
      include: {
        address: true,
      },
    });

    return clients.map(this.mapToDomain);
  }

  async findById(id: string): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        address: true,
      },
    });

    return client ? this.mapToDomain(client) : null;
  }

  async findByEmail(email: string): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: { email },
      include: {
        address: true,
      },
    });

    return client ? this.mapToDomain(client) : null;
  }

  async create(data: CreateClientData): Promise<Client> {
    const client = await prisma.client.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address ? {
          create: {
            street: data.address.street,
            number: data.address.number,
            neighborhood: data.address.neighborhood,
            city: data.address.city,
            state: data.address.state,
            zipCode: data.address.zipCode,
          },
        } : undefined,
      },
      include: {
        address: true,
      },
    });

    return this.mapToDomain(client);
  }

  async update(id: string, data: UpdateClientData): Promise<Client> {
    const client = await prisma.client.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address ? {
          upsert: {
            create: {
              street: data.address.street,
              number: data.address.number,
              neighborhood: data.address.neighborhood,
              city: data.address.city,
              state: data.address.state,
              zipCode: data.address.zipCode,
            },
            update: {
              street: data.address.street,
              number: data.address.number,
              neighborhood: data.address.neighborhood,
              city: data.address.city,
              state: data.address.state,
              zipCode: data.address.zipCode,
            },
          },
        } : undefined,
      },
      include: {
        address: true,
      },
    });

    return this.mapToDomain(client);
  }

  async delete(id: string): Promise<void> {
    await prisma.client.delete({
      where: { id },
    });
  }

  private mapToDomain(client: any): Client {
    return {
      id: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone,
      address: client.address ? {
        street: client.address.street,
        number: client.address.number,
        neighborhood: client.address.neighborhood,
        city: client.address.city,
        state: client.address.state,
        zipCode: client.address.zipCode,
      } : undefined,
      createdAt: client.createdAt,
      updatedAt: client.updatedAt,
    };
  }
}
