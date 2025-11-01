# Guia de Instalação - Lanche App

## Requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **pnpm** ([Documentação](https://pnpm.io/installation))
- **Git** ([Download](https://git-scm.com/))
- **Conta no Supabase** ([Criar conta](https://supabase.com))

## Passo 1: Clonar o Repositório

```bash
git clone <seu-repositorio>
cd lanche_app
```

## Passo 2: Configurar Variáveis de Ambiente

1. Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

2. Preencha as variáveis necessárias:

```bash
# Banco de dados Supabase
DATABASE_URL=postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres

# OAuth (fornecido pelo Manus)
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
JWT_SECRET=seu_jwt_secret

# Aplicação
VITE_APP_TITLE=Lanche App
VITE_APP_LOGO=https://seu-logo.png
```

### Obtendo Credenciais do Supabase

1. Acesse [https://app.supabase.com](https://app.supabase.com)
2. Crie um novo projeto
3. Vá para **Settings** → **Database**
4. Copie a **Connection String** (URI)
5. Cole em `DATABASE_URL`

## Passo 3: Instalar Dependências

```bash
pnpm install
```

## Passo 4: Executar Migrações do Banco

```bash
pnpm db:push
```

Isso criará todas as tabelas necessárias no Supabase.

## Passo 5: Popular com Dados de Exemplo (Opcional)

```bash
pnpm seed
```

Isso criará 10 produtos de exemplo no cardápio.

## Passo 6: Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
```

O servidor iniciará em `http://localhost:3000`

## Estrutura do Projeto

```
lanche_app/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários e configurações
│   │   └── App.tsx        # Roteamento principal
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers.ts         # Endpoints da API
│   ├── db.ts              # Helpers de banco de dados
│   └── _core/             # Configurações internas
├── drizzle/               # Migrações e schema
│   ├── schema.ts          # Definição das tabelas
│   └── migrations/        # Histórico de migrações
├── shared/                # Código compartilhado
└── package.json           # Dependências do projeto
```

## Fluxo da Aplicação

### Para Clientes

1. **Acesso ao Cardápio**
   - Escaneie o QR code ou acesse `/cardapio`
   - Visualize todos os produtos disponíveis

2. **Fazer Pedido**
   - Adicione itens ao carrinho
   - Clique em "Confirmar Pedido"

3. **Confirmação**
   - Revise seu pedido
   - Confirme o total

4. **Pagamento**
   - Escolha o método (PIX, Cartão ou Dinheiro)
   - Confirme o pagamento

5. **Acompanhamento**
   - Acompanhe o status em tempo real
   - Receba notificação quando estiver pronto

### Para Preparadores

1. **Login**
   - Faça login com suas credenciais
   - Acesse `/preparador`

2. **Dashboard**
   - Visualize pedidos pendentes
   - Clique em "Iniciar Preparo"

3. **Gerenciamento**
   - Atualize o status conforme prepara
   - Marque como "Pronto" quando terminar

4. **Notificação**
   - Cliente recebe notificação automática
   - Pedido sai da fila

## Rotas Disponíveis

| Rota | Descrição | Acesso |
|------|-----------|--------|
| `/` | Página inicial | Público |
| `/cardapio` | Cardápio de produtos | Público |
| `/confirmacao` | Confirmação do pedido | Público |
| `/pagamento` | Tela de pagamento | Público |
| `/status` | Status do pedido | Público |
| `/preparador` | Dashboard do preparador | Autenticado (preparador) |
| `/qrcode` | Gerar QR code | Autenticado (admin) |

## Troubleshooting

### Erro: "DATABASE_URL não definida"

Certifique-se de que:
1. O arquivo `.env` existe na raiz do projeto
2. A variável `DATABASE_URL` está preenchida corretamente
3. O servidor Supabase está ativo

### Erro: "Tabelas não encontradas"

Execute:
```bash
pnpm db:push
```

### Porta 3000 já em uso

Altere a porta:
```bash
PORT=3001 pnpm dev
```

### Problemas de CORS

Se receber erros de CORS:
1. Verifique se o servidor está rodando
2. Limpe o cache do navegador
3. Tente em modo incógnito

## Desenvolvimento

### Adicionar Novo Produto

1. Edite `seed.mjs` e adicione o produto
2. Execute `pnpm seed`

### Criar Nova Página

1. Crie arquivo em `client/src/pages/NomePagina.tsx`
2. Adicione a rota em `client/src/App.tsx`

### Modificar Schema do Banco

1. Edite `drizzle/schema.ts`
2. Execute `pnpm db:push`

## Deploy

Para fazer deploy da aplicação:

1. Faça push para um repositório Git
2. Conecte ao serviço de hosting (Vercel, Railway, etc.)
3. Configure as variáveis de ambiente
4. Deploy automático será iniciado

## Suporte

Para dúvidas ou problemas:

1. Consulte a documentação do [Supabase](https://supabase.com/docs)
2. Verifique a documentação do [tRPC](https://trpc.io/)
3. Abra uma issue no repositório

## Licença

Este projeto é fornecido como está para fins educacionais.
