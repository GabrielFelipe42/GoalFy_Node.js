# Backend - GoalFy API

## Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na pasta `backend` com o seguinte conteúdo:

```env
# Database - Substitua pela sua string de conexão do Neon
DATABASE_URL="postgresql://username:password@hostname:port/database?sslmode=require"

# Server
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000
```

### 2. Configurar Banco de Dados

1. Acesse [Neon Database](https://neon.tech/)
2. Crie uma nova conta ou faça login
3. Crie um novo projeto
4. Copie a string de conexão
5. Cole no arquivo `.env` substituindo o valor de `DATABASE_URL`

### 3. Executar Migrações

```bash
npx prisma db push
```

### 4. Executar o Servidor

```bash
# Desenvolvimento
npm run dev

# Produção
npm run build
npm start
```

## Estrutura DDD

```
src/
├── domain/           # Entidades e regras de negócio
│   ├── entities/     # Entidades do domínio
│   ├── repositories/ # Interfaces dos repositórios
│   └── services/     # Interfaces dos serviços
├── application/      # Casos de uso e serviços de aplicação
│   ├── services/     # Implementação dos serviços
│   └── validators/   # Validações de dados
├── infrastructure/   # Implementações técnicas
│   ├── database/     # Configuração do banco
│   └── repositories/ # Implementação dos repositórios
└── presentation/     # Controllers e rotas
    ├── controllers/  # Controllers HTTP
    └── routes/       # Definição das rotas
```

## API Endpoints

- `GET /health` - Health check
- `GET /api/clients` - Listar clientes
- `GET /api/clients/:id` - Buscar cliente por ID
- `POST /api/clients` - Criar cliente
- `PUT /api/clients/:id` - Atualizar cliente
- `DELETE /api/clients/:id` - Deletar cliente
