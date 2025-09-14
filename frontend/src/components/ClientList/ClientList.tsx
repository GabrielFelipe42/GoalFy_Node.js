import React from 'react';
import styled from 'styled-components';
import { Client } from '../../types/Client';
import { Button } from '../Button/Button';

interface ClientListProps {
  clients: Client[];
  onEdit: (client: Client) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.colors.shadow.sm};
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const ClientCount = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  background-color: ${({ theme }) => theme.colors.surfaceSecondary};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.borderRadius.full};
`;

const List = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  }
`;

const ClientCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.colors.shadow.sm};
  border: 1px solid ${({ theme }) => theme.colors.border.light};
  transition: all 0.2s ease-in-out;
  
  &:hover {
    box-shadow: ${({ theme }) => theme.colors.shadow.md};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ClientName = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
`;

const ClientInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const InfoLabel = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  min-width: 60px;
`;

const InfoValue = styled.span`
  color: ${({ theme }) => theme.colors.text.primary};
`;

const AddressInfo = styled.div`
  background-color: ${({ theme }) => theme.colors.surfaceSecondary};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const AddressTitle = styled.h4`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
`;

const AddressText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin: 0;
  line-height: 1.4;
`;

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  justify-content: flex-end;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing['3xl']};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const EmptyTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
`;

const EmptyDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  margin: 0;
`;

const LoadingState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing['3xl']};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

export const ClientList: React.FC<ClientListProps> = ({
  clients,
  onEdit,
  onDelete,
  loading = false,
}) => {
  if (loading) {
    return (
      <Container>
        <LoadingState>Carregando clientes...</LoadingState>
      </Container>
    );
  }

  if (clients.length === 0) {
    return (
      <Container>
        <EmptyState>
          <EmptyTitle>Nenhum cliente encontrado</EmptyTitle>
          <EmptyDescription>
            Clique em "Novo Cliente" para adicionar o primeiro cliente.
          </EmptyDescription>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>Clientes</Title>
        <ClientCount>{clients.length} cliente{clients.length !== 1 ? 's' : ''}</ClientCount>
      </Header>
      
      <List>
        {clients.map((client) => (
          <ClientCard key={client.id}>
            <ClientName>{client.name}</ClientName>
            
            <ClientInfo>
              <InfoItem>
                <InfoLabel>Email:</InfoLabel>
                <InfoValue>{client.email}</InfoValue>
              </InfoItem>
              {client.phone && (
                <InfoItem>
                  <InfoLabel>Telefone:</InfoLabel>
                  <InfoValue>{client.phone}</InfoValue>
                </InfoItem>
              )}
            </ClientInfo>

            {client.address && (
              <AddressInfo>
                <AddressTitle>Endereço</AddressTitle>
                <AddressText>
                  {client.address.street}, {client.address.number}
                  <br />
                  {client.address.neighborhood} - {client.address.city}/{client.address.state}
                  <br />
                  CEP: {client.address.zipCode}
                </AddressText>
              </AddressInfo>
            )}

            <Actions>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onEdit(client)}
              >
                Editar
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => onDelete(client.id)}
              >
                Excluir
              </Button>
            </Actions>
          </ClientCard>
        ))}
      </List>
    </Container>
  );
};
