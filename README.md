# GoalFy FullStack Test

Teste para vaga de Desenvolvedor Full Stack - Goalfy

## Descrição do Projeto

Este projeto implementa um sistema de CRUD de clientes com frontend em React/TypeScript e backend em Node.js, seguindo os princípios de DDD (Domain-Driven Design).

## Tecnologias Utilizadas

### Frontend
- React 18
- TypeScript
- Styled-components
- Context API
- React Hooks

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM (conecta com Neon)
- Neon Database (PostgreSQL na nuvem)

## Estrutura do Projeto

```
goalfy-fullstack-test/
├── frontend/          # Aplicação React
├── backend/           # API Node.js
├── package.json       # Scripts principais
└── README.md         # Este arquivo
```

## Instalação e Execução

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn
- Conta no Neon Database

### 1. Instalar dependências

```bash
npm run install:all
```

### 2. Configurar variáveis de ambiente

#### Backend
Copie o arquivo `backend/env.example` para `backend/.env` e configure as variáveis:

```bash
cp backend/env.example backend/.env
```

Edite o arquivo `backend/.env` com sua string de conexão do Neon:

```env
DATABASE_URL="postgresql://username:password@hostname:port/database?sslmode=require"
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

#### Frontend
Copie o arquivo `frontend/env.example` para `frontend/.env`:

```bash
cp frontend/env.example frontend/.env
```

### 3. Configurar Banco de Dados

1. Acesse [Neon Database](https://neon.tech/)
2. Crie uma nova conta ou faça login
3. Crie um novo projeto
4. Copie a string de conexão
5. Cole no arquivo `backend/.env` substituindo o valor de `DATABASE_URL`
6. Execute as migrações:

```bash
cd backend
npx prisma db push
```

### 4. Executar o projeto

#### Desenvolvimento (duas abas do terminal):

```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

#### Produção:

```bash
# Build do frontend
npm run build:frontend

# Iniciar backend
npm run start:backend
```

## API Endpoints

### Clientes

- `GET /api/clients` - Listar todos os clientes
- `GET /api/clients/:id` - Buscar cliente por ID
- `POST /api/clients` - Criar novo cliente
- `PUT /api/clients/:id` - Atualizar cliente
- `DELETE /api/clients/:id` - Deletar cliente

### Exemplo de requisição para criar cliente:

```bash
curl -X POST http://localhost:3001/api/clients \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "phone": "(11) 99999-9999",
    "address": {
      "street": "Rua das Flores",
      "number": "123",
      "neighborhood": "Centro",
      "city": "São Paulo",
      "state": "SP",
      "zipCode": "01234-567"
    }
  }'
```

## Funcionalidades Implementadas

- ✅ CRUD completo de clientes
- ✅ Validação de campos obrigatórios
- ✅ Validação de e-mail
- ✅ Integração com API de CEP (ViaCEP)
- ✅ Preenchimento automático de endereço
- ✅ Interface responsiva seguindo o design do Figma
- ✅ Modal para cadastro de clientes
- ✅ Listagem com paginação
- ✅ Arquitetura DDD no backend

## Decisões Técnicas

- **Frontend**: Escolhido React com TypeScript para type safety e styled-components para estilização
- **Backend**: Node.js com Express para simplicidade e performance
- **Banco**: Neon (PostgreSQL na nuvem) para facilidade de setup e escalabilidade
- **ORM**: Prisma para type safety, facilidade de uso e conexão com Neon
- **Validação**: Joi para validação de dados no backend
- **CEP API**: ViaCEP por ser gratuita e confiável

## Dúvidas e Escolhas

1. **Validação de CEP**: Implementada validação básica de formato brasileiro
2. **Campos obrigatórios**: Nome, e-mail e CEP são obrigatórios
3. **Formato de telefone**: Aceita formatos com e sem máscara
4. **Endereço**: Estrutura aninhada para melhor organização dos dados

## Desenvolvido por

Gabriel - Candidato à vaga de Desenvolvedor Full Stack
