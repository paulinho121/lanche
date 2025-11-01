# Configuração do Supabase para Lanche App

## Visão Geral

Este aplicativo usa Supabase como backend para armazenar dados de produtos, pedidos e usuários. O Supabase fornece um banco de dados PostgreSQL gerenciado com autenticação integrada.

## Pré-requisitos

- Conta no [Supabase](https://supabase.com)
- Node.js 18+ instalado
- pnpm instalado

## Passos de Configuração

### 1. Criar um Projeto no Supabase

1. Acesse [https://app.supabase.com](https://app.supabase.com)
2. Clique em "New Project"
3. Preencha os detalhes:
   - **Project name**: `lanche-app` (ou seu nome preferido)
   - **Database Password**: Crie uma senha forte
   - **Region**: Selecione a região mais próxima
4. Clique em "Create new project" e aguarde a inicialização

### 2. Obter as Credenciais

1. Após a criação, vá para **Settings** → **Database**
2. Copie a **Connection String** (URI de conexão)
3. Ela terá o formato: `postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres`

### 3. Configurar Variáveis de Ambiente

1. Abra o arquivo `.env` na raiz do projeto
2. Adicione a variável de banco de dados:

```bash
DATABASE_URL=postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres
```

Substitua `[PASSWORD]`, `[HOST]` e `[PORT]` pelos valores reais do seu projeto Supabase.

### 4. Executar Migrações

Com a variável de ambiente configurada, execute:

```bash
pnpm db:push
```

Isso criará todas as tabelas necessárias no banco de dados.

## Estrutura de Tabelas

O aplicativo cria as seguintes tabelas:

| Tabela | Descrição |
|--------|-----------|
| `users` | Usuários do sistema (clientes e preparadores) |
| `produtos` | Cardápio de lanches disponíveis |
| `pedidos` | Pedidos realizados pelos clientes |
| `itemsPedido` | Itens individuais dentro de cada pedido |
| `historicoStatusPedido` | Histórico de mudanças de status dos pedidos |

## Dados de Exemplo

Para popular o banco com dados de teste, execute:

```bash
pnpm seed
```

Isso criará produtos de exemplo no cardápio.

## Variáveis de Ambiente Necessárias

```bash
# Banco de dados
DATABASE_URL=postgresql://...

# OAuth (fornecido pelo Manus)
VITE_APP_ID=...
OAUTH_SERVER_URL=...
VITE_OAUTH_PORTAL_URL=...
JWT_SECRET=...

# Aplicação
VITE_APP_TITLE=Lanche App
VITE_APP_LOGO=...
```

## Troubleshooting

### Erro de Conexão

Se receber erro de conexão ao executar `pnpm db:push`:

1. Verifique se a `DATABASE_URL` está correta
2. Certifique-se de que o projeto Supabase está ativo
3. Verifique se o IP está na whitelist (se aplicável)

### Tabelas Não Criadas

Se as tabelas não forem criadas:

1. Verifique se a migração foi executada sem erros
2. Acesse o Supabase Dashboard → SQL Editor
3. Execute manualmente o arquivo de migração em `drizzle/migrations/`

## Próximos Passos

1. Popule o banco com produtos de teste
2. Inicie o servidor de desenvolvimento: `pnpm dev`
3. Acesse `http://localhost:3000` no navegador
4. Teste o fluxo completo de pedidos

## Documentação Adicional

- [Documentação Supabase](https://supabase.com/docs)
- [Drizzle ORM](https://orm.drizzle.team/)
- [tRPC](https://trpc.io/)
