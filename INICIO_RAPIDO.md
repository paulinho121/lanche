# 🚀 Guia Rápido - Teste Local do Lanche App

## Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js 18+** - [Download](https://nodejs.org/)
- **pnpm** - [Instalação](https://pnpm.io/installation)
- **Conta no Supabase** - [Criar conta grátis](https://supabase.com)

## Passo 1: Extrair o Arquivo

```bash
unzip lanche_app_completo.zip
cd lanche_app
```

## Passo 2: Criar Projeto no Supabase

1. Acesse [https://app.supabase.com](https://app.supabase.com)
2. Clique em **"New Project"**
3. Preencha:
   - **Project name**: `lanche-app`
   - **Database Password**: Crie uma senha forte
   - **Region**: Escolha a mais próxima
4. Clique em **"Create new project"** e aguarde

## Passo 3: Obter Credenciais do Supabase

1. Após criação, vá para **Settings** → **Database**
2. Copie a **Connection String** (URI de conexão)
3. Ela terá este formato:
   ```
   postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres
   ```

## Passo 4: Configurar Variáveis de Ambiente

1. Crie um arquivo `.env` na raiz do projeto:

```bash
# Banco de dados
DATABASE_URL=postgresql://postgres:SUA_SENHA@HOST:5432/postgres

# OAuth (use valores padrão para teste local)
VITE_APP_ID=test_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
JWT_SECRET=seu_jwt_secret_aleatorio_aqui

# Aplicação
VITE_APP_TITLE=Lanche App
VITE_APP_LOGO=https://via.placeholder.com/200
```

**Importante**: Substitua os valores de `DATABASE_URL` pelas credenciais do seu Supabase!

## Passo 5: Instalar Dependências

```bash
pnpm install
```

## Passo 6: Executar Migrações

```bash
pnpm db:push
```

Isso criará todas as tabelas no banco de dados.

## Passo 7: Popular com Dados de Exemplo (Opcional)

```bash
pnpm seed
```

Isso criará 10 produtos de exemplo no cardápio.

## Passo 8: Iniciar o Servidor

```bash
pnpm dev
```

Você verá uma mensagem como:
```
Server running on http://localhost:3000/
```

## Passo 9: Acessar a Aplicação

Abra seu navegador e acesse:

- **Home**: http://localhost:3000/
- **Cardápio**: http://localhost:3000/cardapio
- **Gerenciar Produtos**: http://localhost:3000/admin/produtos
- **Dashboard Preparador**: http://localhost:3000/preparador
- **QR Code**: http://localhost:3000/qrcode

## Testando a Aplicação

### Cliente

1. Acesse http://localhost:3000/cardapio
2. Adicione produtos ao carrinho
3. Confirme o pedido
4. Escolha método de pagamento
5. Acompanhe o status em tempo real

### Preparador

1. Na página inicial, clique em "Fazer Login"
2. Acesse http://localhost:3000/preparador
3. Veja os pedidos pendentes
4. Clique em "Iniciar Preparo"
5. Quando pronto, clique em "Marcar como Pronto"

### Administrador

1. Faça login como admin
2. Clique em "Gerenciar Produtos"
3. Crie, edite ou delete produtos
4. Clique em "Gerar QR Code" para compartilhar

## Troubleshooting

### Erro: "DATABASE_URL não definida"

Certifique-se de que:
1. O arquivo `.env` existe na raiz do projeto
2. A variável `DATABASE_URL` está preenchida corretamente
3. O servidor Supabase está ativo

### Erro: "Tabelas não encontradas"

Execute novamente:
```bash
pnpm db:push
```

### Porta 3000 já em uso

Use outra porta:
```bash
PORT=3001 pnpm dev
```

### Problema de conexão com Supabase

1. Verifique a `DATABASE_URL`
2. Teste a conexão no Supabase Dashboard
3. Certifique-se que o IP está na whitelist (se aplicável)

## Estrutura de Pastas

```
lanche_app/
├── client/              # Frontend React
│   └── src/
│       ├── pages/       # Todas as páginas
│       └── components/  # Componentes reutilizáveis
├── server/              # Backend Express + tRPC
│   ├── routers.ts       # Endpoints da API
│   └── db.ts            # Helpers de banco
├── drizzle/             # Schema e migrações
├── seed.mjs             # Script de dados de exemplo
└── README.md            # Documentação completa
```

## Próximos Passos

1. **Explore o código** em `client/src/pages/`
2. **Modifique o cardápio** em `/admin/produtos`
3. **Teste todos os fluxos** (cliente, preparador, admin)
4. **Leia a documentação completa** em `README.md`

## Documentação Completa

Para mais detalhes, consulte:

- **README.md** - Visão geral do projeto
- **INSTALACAO.md** - Guia detalhado de instalação
- **API.md** - Documentação da API tRPC
- **GUIA_USO.md** - Guia de uso para usuários
- **SUPABASE_SETUP.md** - Configuração do Supabase

## Suporte

Se tiver problemas:

1. Verifique se Node.js 18+ está instalado: `node --version`
2. Verifique se pnpm está instalado: `pnpm --version`
3. Limpe cache e reinstale: `pnpm install --force`
4. Recarregue o navegador: `Ctrl+Shift+Del` (limpar cache)

## Sucesso! 🎉

Seu Lanche App está pronto para teste local!

**Desenvolvido com ❤️ para facilitar a vida dos vendedores de lanches**
