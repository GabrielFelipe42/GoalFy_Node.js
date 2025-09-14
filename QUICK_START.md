# 🚀 Quick Start - GoalFy FullStack Test

## ⚡ Início Rápido

### 1. Instalar dependências
```bash
npm run install:all
```

### 2. Configurar banco de dados
1. Acesse [Neon Database](https://neon.tech/) e crie um projeto
2. Copie a string de conexão
3. Crie o arquivo `backend/.env`:
```bash
cp backend/env.example backend/.env
```
4. Edite `backend/.env` com sua string de conexão do Neon
5. Execute as migrações:
```bash
cd backend
npx prisma db push
```

### 3. Executar aplicação
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend  
npm run dev:frontend
```

### 4. Acessar aplicação
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Health Check: http://localhost:3001/health

## 🎯 Funcionalidades Implementadas

✅ **Backend (Node.js + DDD)**
- API REST completa com CRUD de clientes
- Validação de dados com Joi
- Banco de dados PostgreSQL (Neon)
- Arquitetura DDD (Domain-Driven Design)
- Tratamento de erros robusto

✅ **Frontend (React + TypeScript)**
- Interface moderna e responsiva
- CRUD completo de clientes
- Modal para cadastro/edição
- Validação de formulários
- Integração com API de CEP (ViaCEP)
- Context API para gerenciamento de estado
- Styled-components para estilização

✅ **Validações**
- Campos obrigatórios (nome, email, CEP)
- Validação de formato de email
- Validação de formato de telefone
- Validação de formato de CEP
- Preenchimento automático de endereço via CEP

## 🔧 Tecnologias Utilizadas

**Backend:**
- Node.js + Express
- TypeScript
- Prisma ORM
- Neon Database (PostgreSQL)
- Joi (validação)
- CORS + Helmet (segurança)

**Frontend:**
- React 18 + TypeScript
- Styled-components
- React Hook Form + Yup
- Context API + Hooks
- Axios (HTTP client)

## 📱 Design

A interface segue um design moderno e limpo com:
- Cores consistentes e acessíveis
- Componentes reutilizáveis
- Layout responsivo
- Feedback visual para ações
- Estados de loading e erro

## 🚨 Próximos Passos

1. Configure sua string de conexão do Neon no arquivo `backend/.env`
2. Execute `npx prisma db push` no diretório backend
3. Inicie os servidores de desenvolvimento
4. Acesse http://localhost:3000 e teste a aplicação!

## 📞 Suporte

Em caso de dúvidas, consulte o README.md principal ou verifique os logs do console.
