import axios from 'axios';
import { Client, CreateClientData, UpdateClientData, ApiResponse } from '../types/Client';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const clientService = {
  async getAllClients(): Promise<ApiResponse<Client[]>> {
    try {
      const response = await api.get('/clients');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar clientes',
      };
    }
  },

  async getClientById(id: string): Promise<ApiResponse<Client>> {
    try {
      const response = await api.get(`/clients/${id}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao buscar cliente',
      };
    }
  },

  async createClient(data: CreateClientData): Promise<ApiResponse<Client>> {
    try {
      const response = await api.post('/clients', data);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao criar cliente',
        errors: error.response?.data?.errors,
      };
    }
  },

  async updateClient(id: string, data: UpdateClientData): Promise<ApiResponse<Client>> {
    try {
      const response = await api.put(`/clients/${id}`, data);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao atualizar cliente',
        errors: error.response?.data?.errors,
      };
    }
  },

  async deleteClient(id: string): Promise<ApiResponse<void>> {
    try {
      const response = await api.delete(`/clients/${id}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erro ao deletar cliente',
      };
    }
  },
};

export const cepService = {
  async getAddressByCep(cep: string): Promise<{
    success: boolean;
    data?: {
      street: string;
      neighborhood: string;
      city: string;
      state: string;
    };
    message?: string;
  }> {
    try {
      // Remove caracteres não numéricos do CEP
      const cleanCep = cep.replace(/\D/g, '');
      
      if (cleanCep.length !== 8) {
        return {
          success: false,
          message: 'CEP deve ter 8 dígitos',
        };
      }

      const response = await axios.get(`https://viacep.com.br/ws/${cleanCep}/json/`);
      
      if (response.data.erro) {
        return {
          success: false,
          message: 'CEP não encontrado',
        };
      }

      return {
        success: true,
        data: {
          street: response.data.logradouro,
          neighborhood: response.data.bairro,
          city: response.data.localidade,
          state: response.data.uf,
        },
      };
    } catch (error) {
      return {
        success: false,
        message: 'Erro ao buscar CEP',
      };
    }
  },
};
