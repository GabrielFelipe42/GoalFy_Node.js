import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import { Client, CreateClientData, UpdateClientData, ApiResponse } from '../types/Client';
import { clientService } from '../services/clientService';

interface ClientState {
  clients: Client[];
  loading: boolean;
  error: string | null;
}

type ClientAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_CLIENTS'; payload: Client[] }
  | { type: 'ADD_CLIENT'; payload: Client }
  | { type: 'UPDATE_CLIENT'; payload: Client }
  | { type: 'REMOVE_CLIENT'; payload: string };

interface ClientContextType {
  state: ClientState;
  fetchClients: () => Promise<void>;
  createClient: (data: CreateClientData) => Promise<Client | null>;
  updateClient: (id: string, data: UpdateClientData) => Promise<Client | null>;
  deleteClient: (id: string) => Promise<boolean>;
  clearError: () => void;
}

const initialState: ClientState = {
  clients: [],
  loading: false,
  error: null,
};

const clientReducer = (state: ClientState, action: ClientAction): ClientState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_CLIENTS':
      return { ...state, clients: action.payload };
    case 'ADD_CLIENT':
      return { ...state, clients: [...state.clients, action.payload] };
    case 'UPDATE_CLIENT':
      return {
        ...state,
        clients: state.clients.map(client =>
          client.id === action.payload.id ? action.payload : client
        ),
      };
    case 'REMOVE_CLIENT':
      return {
        ...state,
        clients: state.clients.filter(client => client.id !== action.payload),
      };
    default:
      return state;
  }
};

const ClientContext = createContext<ClientContextType | undefined>(undefined);

export const useClientContext = () => {
  const context = useContext(ClientContext);
  if (!context) {
    throw new Error('useClientContext deve ser usado dentro de ClientProvider');
  }
  return context;
};

interface ClientProviderProps {
  children: ReactNode;
}

export const ClientProvider: React.FC<ClientProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(clientReducer, initialState);

  const fetchClients = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const response = await clientService.getAllClients();
      
      if (response.success && response.data) {
        dispatch({ type: 'SET_CLIENTS', payload: response.data });
      } else {
        dispatch({ type: 'SET_ERROR', payload: response.message || 'Erro ao buscar clientes' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao buscar clientes' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const createClient = useCallback(async (data: CreateClientData): Promise<Client | null> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const response = await clientService.createClient(data);
      
      if (response.success && response.data) {
        dispatch({ type: 'ADD_CLIENT', payload: response.data });
        return response.data;
      } else {
        dispatch({ type: 'SET_ERROR', payload: response.message || 'Erro ao criar cliente' });
        return null;
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao criar cliente' });
      return null;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const updateClient = useCallback(async (id: string, data: UpdateClientData): Promise<Client | null> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const response = await clientService.updateClient(id, data);
      
      if (response.success && response.data) {
        dispatch({ type: 'UPDATE_CLIENT', payload: response.data });
        return response.data;
      } else {
        dispatch({ type: 'SET_ERROR', payload: response.message || 'Erro ao atualizar cliente' });
        return null;
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao atualizar cliente' });
      return null;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const deleteClient = useCallback(async (id: string): Promise<boolean> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const response = await clientService.deleteClient(id);
      
      if (response.success) {
        dispatch({ type: 'REMOVE_CLIENT', payload: id });
        return true;
      } else {
        dispatch({ type: 'SET_ERROR', payload: response.message || 'Erro ao deletar cliente' });
        return false;
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Erro ao deletar cliente' });
      return false;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null });
  }, []);

  const value: ClientContextType = {
    state,
    fetchClients,
    createClient,
    updateClient,
    deleteClient,
    clearError,
  };

  return (
    <ClientContext.Provider value={value}>
      {children}
    </ClientContext.Provider>
  );
};
