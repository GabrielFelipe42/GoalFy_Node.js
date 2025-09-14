import { Router } from 'express';
import { ClientController } from '../controllers/ClientController';
import { IClientService } from '../../domain/services/IClientService';

export const createClientRoutes = (clientService: IClientService): Router => {
  const router = Router();
  const clientController = new ClientController(clientService);

  router.get('/', (req, res) => clientController.getAllClients(req, res));
  router.get('/:id', (req, res) => clientController.getClientById(req, res));
  router.post('/', (req, res) => clientController.createClient(req, res));
  router.put('/:id', (req, res) => clientController.updateClient(req, res));
  router.delete('/:id', (req, res) => clientController.deleteClient(req, res));

  return router;
};
