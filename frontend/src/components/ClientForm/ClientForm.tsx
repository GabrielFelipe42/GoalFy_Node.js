import React, { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import styled from 'styled-components';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import { Client } from '../../types/Client';
import { cepService } from '../../services/clientService';

interface ClientFormProps {
  client?: Client;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SectionTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
  padding-bottom: ${({ theme }) => theme.spacing.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.light};
`;

const ErrorMessage = styled.div`
  background-color: ${({ theme }) => theme.colors.error}20;
  color: ${({ theme }) => theme.colors.error};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  border: 1px solid ${({ theme }) => theme.colors.error}40;
`;

const validationSchema = yup.object({
  name: yup
    .string()
    .required('Nome é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),
  email: yup
    .string()
    .required('Email é obrigatório')
    .email('Email deve ter um formato válido'),
  phone: yup
    .string()
    .matches(
      /^\(\d{2}\)\s\d{4,5}-\d{4}$|^\d{10,11}$/,
      'Telefone deve estar no formato (00) 00000-0000 ou 00000000000'
    )
    .optional(),
  address: yup.object({
    street: yup.string().required('Rua é obrigatória'),
    number: yup.string().required('Número é obrigatório'),
    neighborhood: yup.string().required('Bairro é obrigatório'),
    city: yup.string().required('Cidade é obrigatória'),
    state: yup.string().required('Estado é obrigatório').length(2, 'Estado deve ter 2 caracteres'),
    zipCode: yup
      .string()
      .required('CEP é obrigatório')
      .matches(/^\d{5}-?\d{3}$/, 'CEP deve estar no formato 00000-000 ou 00000000'),
  }).optional(),
});

type FormData = {
  name: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
};

export const ClientForm: React.FC<ClientFormProps> = ({
  client,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [cepLoading, setCepLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      name: client?.name || '',
      email: client?.email || '',
      phone: client?.phone || '',
      address: {
        street: client?.address?.street || '',
        number: client?.address?.number || '',
        neighborhood: client?.address?.neighborhood || '',
        city: client?.address?.city || '',
        state: client?.address?.state || '',
        zipCode: client?.address?.zipCode || '',
      },
    },
  });

  const handleCepSearch = useCallback(async (cep: string) => {
    setCepLoading(true);
    setFormError(null);

    try {
      const response = await cepService.getAddressByCep(cep);
      
      if (response.success && response.data) {
        setValue('address.street', response.data.street);
        setValue('address.neighborhood', response.data.neighborhood);
        setValue('address.city', response.data.city);
        setValue('address.state', response.data.state);
      } else {
        setFormError(response.message || 'CEP não encontrado');
      }
    } catch (error) {
      setFormError('Erro ao buscar CEP');
    } finally {
      setCepLoading(false);
    }
  }, [setValue]);

  const watchedZipCode = watch('address.zipCode');

  useEffect(() => {
    if (watchedZipCode && watchedZipCode.length === 8) {
      handleCepSearch(watchedZipCode);
    }
  }, [watchedZipCode, handleCepSearch]);

  // Formatar campos quando necessário
  const phoneValue = watch('phone');
  const zipCodeValue = watch('address.zipCode');

  useEffect(() => {
    if (phoneValue) {
      const formatted = formatPhone(phoneValue);
      if (formatted !== phoneValue) {
        setValue('phone', formatted);
      }
    }
  }, [phoneValue, setValue]);

  useEffect(() => {
    if (zipCodeValue) {
      const formatted = formatCep(zipCodeValue);
      if (formatted !== zipCodeValue) {
        setValue('address.zipCode', formatted);
      }
    }
  }, [zipCodeValue, setValue]);

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 10) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const formatCep = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 5) return numbers;
    return `${numbers.slice(0, 5)}-${numbers.slice(5, 8)}`;
  };

  const onFormSubmit = async (data: FormData) => {
    setFormError(null);
    
    try {
      await onSubmit(data);
      reset();
    } catch (error) {
      setFormError('Erro ao salvar cliente');
    }
  };

  return (
    <Form onSubmit={handleSubmit(onFormSubmit)}>
      {formError && <ErrorMessage>{formError}</ErrorMessage>}
      
      <FormSection>
        <SectionTitle>Informações Pessoais</SectionTitle>
        <FormRow>
          <Input
            label="Nome"
            required
            fullWidth
            placeholder="Digite o nome completo"
            error={errors.name?.message}
            {...register('name')}
          />
          <Input
            label="Email"
            type="email"
            required
            fullWidth
            placeholder="Digite o email"
            error={errors.email?.message}
            {...register('email')}
          />
        </FormRow>
        <FormRow>
          <Input
            label="Telefone"
            type="tel"
            fullWidth
            placeholder="(00) 00000-0000"
            error={errors.phone?.message}
            {...register('phone')}
          />
        </FormRow>
      </FormSection>

      <FormSection>
        <SectionTitle>Endereço</SectionTitle>
        <FormRow>
          <Input
            label="CEP"
            required
            fullWidth
            placeholder="00000-000"
            error={errors.address?.zipCode?.message}
            {...register('address.zipCode')}
          />
          <Input
            label="Número"
            required
            fullWidth
            placeholder="123"
            error={errors.address?.number?.message}
            {...register('address.number')}
          />
        </FormRow>
        <FormRow>
          <Input
            label="Rua"
            required
            fullWidth
            placeholder="Nome da rua"
            error={errors.address?.street?.message}
            {...register('address.street')}
          />
          <Input
            label="Bairro"
            required
            fullWidth
            placeholder="Nome do bairro"
            error={errors.address?.neighborhood?.message}
            {...register('address.neighborhood')}
          />
        </FormRow>
        <FormRow>
          <Input
            label="Cidade"
            required
            fullWidth
            placeholder="Nome da cidade"
            error={errors.address?.city?.message}
            {...register('address.city')}
          />
          <Input
            label="Estado"
            required
            fullWidth
            placeholder="SP"
            error={errors.address?.state?.message}
            {...register('address.state')}
          />
        </FormRow>
      </FormSection>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" loading={loading || cepLoading}>
          {client ? 'Atualizar' : 'Criar'} Cliente
        </Button>
      </div>
    </Form>
  );
};
