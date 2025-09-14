import { Request, Response } from 'express';
import { IClientService } from '../../domain/services/IClientService';
import { validateCreateClient, validateUpdateClient } from '../../application/validators/ClientValidator';

export class ClientController {
  constructor(private clientService: IClientService) {}

  async getAllClients(req: Request, res: Response): Promise<void> {
    try {
      const clients = await this.clientService.getAllClients();
      res.json({
        success: true,
        data: clients,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido',
      });
    }
  }

  async getClientById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const client = await this.clientService.getClientById(id);
      
      res.json({
        success: true,
        data: client,
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Cliente não encontrado' ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error instanceof Error ? error.message : 'Erro interno do servidor',
      });
    }
  }

  async createClient(req: Request, res: Response): Promise<void> {
    try {
      const { error, value } = validateCreateClient(req.body);
      
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message,
          })),
        });
        return;
      }

      const client = await this.clientService.createClient(value);
      
      res.status(201).json({
        success: true,
        data: client,
        message: 'Cliente criado com sucesso',
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('já existe') ? 409 : 500;
      res.status(statusCode).json({
        success: false,
        message: error instanceof Error ? error.message : 'Erro interno do servidor',
      });
    }
  }

  async updateClient(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { error, value } = validateUpdateClient(req.body);
      
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message,
          })),
        });
        return;
      }

      const client = await this.clientService.updateClient(id, value);
      
      res.json({
        success: true,
        data: client,
        message: 'Cliente atualizado com sucesso',
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Cliente não encontrado' ? 404 : 
                        error instanceof Error && error.message.includes('já existe') ? 409 : 500;
      res.status(statusCode).json({
        success: false,
        message: error instanceof Error ? error.message : 'Erro interno do servidor',
      });
    }
  }

  async deleteClient(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.clientService.deleteClient(id);
      
      res.json({
        success: true,
        message: 'Cliente deletado com sucesso',
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message === 'Cliente não encontrado' ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error instanceof Error ? error.message : 'Erro interno do servidor',
      });
    }
  }
}
