import React, { useState, useEffect } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { ClientProvider, useClientContext } from '../../contexts/ClientContext';
import { ClientList } from '../ClientList/ClientList';
import { Modal } from '../Modal/Modal';
import { ClientForm } from '../ClientForm/ClientForm';
import { Button } from '../Button/Button';
import { theme } from '../../styles/theme';
import { Client } from '../../types/Client';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans.join(', ')};
`;

const Header = styled.header`
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.colors.shadow.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.light};
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
`;

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

const ErrorMessage = styled.div`
  background-color: ${({ theme }) => theme.colors.error}20;
  color: ${({ theme }) => theme.colors.error};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme }) => theme.colors.error}40;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CloseErrorButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.error};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.error}20;
  }
`;

const AppContent: React.FC = () => {
  const {
    state,
    fetchClients,
    createClient,
    updateClient,
    deleteClient,
    clearError,
  } = useClientContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  const handleCreateClient = async (data: any) => {
    const success = await createClient(data);
    if (success) {
      setIsModalOpen(false);
    }
  };

  const handleUpdateClient = async (data: any) => {
    if (editingClient) {
      const success = await updateClient(editingClient.id, data);
      if (success) {
        setIsModalOpen(false);
        setEditingClient(null);
      }
    }
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setIsModalOpen(true);
  };

  const handleDeleteClient = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      await deleteClient(id);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingClient(null);
  };

  const handleNewClient = () => {
    setEditingClient(null);
    setIsModalOpen(true);
  };

  return (
    <AppContainer>
      <Header>
        <HeaderContent>
          <Logo>GoalFy</Logo>
          <Button onClick={handleNewClient}>
            Novo Cliente
          </Button>
        </HeaderContent>
      </Header>

      <Main>
        {state.error && (
          <ErrorMessage>
            <span>{state.error}</span>
            <CloseErrorButton onClick={clearError} aria-label="Fechar erro">
              ×
            </CloseErrorButton>
          </ErrorMessage>
        )}

        <ClientList
          clients={state.clients}
          onEdit={handleEditClient}
          onDelete={handleDeleteClient}
          loading={state.loading}
        />

        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={editingClient ? 'Editar Cliente' : 'Novo Cliente'}
          size="lg"
        >
          <ClientForm
            client={editingClient || undefined}
            onSubmit={editingClient ? handleUpdateClient : handleCreateClient}
            onCancel={handleCloseModal}
            loading={state.loading}
          />
        </Modal>
      </Main>
    </AppContainer>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <ClientProvider>
        <AppContent />
      </ClientProvider>
    </ThemeProvider>
  );
};

export default App;
