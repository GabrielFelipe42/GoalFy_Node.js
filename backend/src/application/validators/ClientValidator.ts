import Joi from 'joi';

const addressSchema = Joi.object({
  street: Joi.string().required().messages({
    'string.empty': 'Rua é obrigatória',
    'any.required': 'Rua é obrigatória',
  }),
  number: Joi.string().required().messages({
    'string.empty': 'Número é obrigatório',
    'any.required': 'Número é obrigatório',
  }),
  neighborhood: Joi.string().required().messages({
    'string.empty': 'Bairro é obrigatório',
    'any.required': 'Bairro é obrigatório',
  }),
  city: Joi.string().required().messages({
    'string.empty': 'Cidade é obrigatória',
    'any.required': 'Cidade é obrigatória',
  }),
  state: Joi.string().required().length(2).messages({
    'string.empty': 'Estado é obrigatório',
    'any.required': 'Estado é obrigatório',
    'string.length': 'Estado deve ter exatamente 2 caracteres',
  }),
  zipCode: Joi.string().pattern(/^\d{5}-?\d{3}$/).required().messages({
    'string.empty': 'CEP é obrigatório',
    'any.required': 'CEP é obrigatório',
    'string.pattern.base': 'CEP deve estar no formato 00000-000 ou 00000000',
  }),
});

export const createClientSchema = Joi.object({
  name: Joi.string().required().min(2).max(100).messages({
    'string.empty': 'Nome é obrigatório',
    'any.required': 'Nome é obrigatório',
    'string.min': 'Nome deve ter pelo menos 2 caracteres',
    'string.max': 'Nome deve ter no máximo 100 caracteres',
  }),
  email: Joi.string().email().required().messages({
    'string.empty': 'Email é obrigatório',
    'any.required': 'Email é obrigatório',
    'string.email': 'Email deve ter um formato válido',
  }),
  phone: Joi.string().pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$|^\d{10,11}$/).optional().messages({
    'string.pattern.base': 'Telefone deve estar no formato (00) 00000-0000 ou 00000000000',
  }),
  address: addressSchema.optional(),
});

export const updateClientSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional().messages({
    'string.min': 'Nome deve ter pelo menos 2 caracteres',
    'string.max': 'Nome deve ter no máximo 100 caracteres',
  }),
  email: Joi.string().email().optional().messages({
    'string.email': 'Email deve ter um formato válido',
  }),
  phone: Joi.string().pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$|^\d{10,11}$/).optional().allow('').messages({
    'string.pattern.base': 'Telefone deve estar no formato (00) 00000-0000 ou 00000000000',
  }),
  address: addressSchema.optional(),
});

export const validateCreateClient = (data: any) => {
  return createClientSchema.validate(data, { abortEarly: false });
};

export const validateUpdateClient = (data: any) => {
  return updateClientSchema.validate(data, { abortEarly: false });
};
