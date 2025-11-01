# 📋 Resumo do Projeto Lanche App

## O Que Foi Desenvolvido

O **Lanche App** é um sistema completo de gerenciamento de pedidos de lanches com as seguintes funcionalidades:

### ✅ Funcionalidades Implementadas

**Para Clientes:**
- Cardápio digital com imagens e preços
- Carrinho de compras com adicionar/remover itens
- Confirmação de pedido com resumo
- Sistema de pagamento (PIX, Cartão, Dinheiro)
- Acompanhamento em tempo real do status do pedido
- Acesso via QR code ou link direto

**Para Preparadores:**
- Dashboard com pedidos pendentes, em preparo e prontos
- Atualização de status (Pendente → Preparando → Pronto → Entregue)
- Visualização de detalhes do pedido (itens e total)
- Sincronização em tempo real (atualiza a cada 3 segundos)
- Números sequenciais de pedidos para fácil identificação

**Para Administradores:**
- Geração e download de QR codes
- Gerenciamento de produtos
- Controle de usuários e permissões

---

## Arquitetura Técnica

### Stack Tecnológico

**Frontend:**
- React 19 com TypeScript
- Tailwind CSS 4 para estilização
- shadcn/ui para componentes
- tRPC para chamadas de API tipadas

**Backend:**
- Express.js
- tRPC para RPC seguro
- Drizzle ORM para banco de dados
- Supabase (PostgreSQL) como banco

**Autenticação:**
- OAuth com Manus
- JWT para sessões

### Estrutura do Banco de Dados

| Tabela | Descrição |
|--------|-----------|
| `users` | Usuários (clientes, preparadores, admin) |
| `produtos` | Cardápio de lanches |
| `pedidos` | Pedidos dos clientes |
| `itemsPedido` | Itens dentro de cada pedido |
| `historicoStatusPedido` | Histórico de mudanças de status |

---

## Arquivos Principais

### Páginas do Cliente
- `/client/src/pages/ClienteCardapio.tsx` - Cardápio e carrinho
- `/client/src/pages/ConfirmacaoPedido.tsx` - Confirmação do pedido
- `/client/src/pages/Pagamento.tsx` - Tela de pagamento
- `/client/src/pages/StatusPedido.tsx` - Acompanhamento em tempo real

### Páginas do Preparador
- `/client/src/pages/PreparadorDashboard.tsx` - Dashboard de pedidos

### Páginas Administrativas
- `/client/src/pages/QRCodePage.tsx` - Gerador de QR codes
- `/client/src/pages/Home.tsx` - Página inicial

### Backend
- `/server/routers.ts` - Todas as rotas tRPC (produtos, pedidos, auth)
- `/server/db.ts` - Helpers de banco de dados
- `/drizzle/schema.ts` - Definição das tabelas

### Documentação
- `README.md` - Visão geral do projeto
- `INSTALACAO.md` - Guia de instalação passo a passo
- `SUPABASE_SETUP.md` - Configuração do Supabase
- `API.md` - Documentação completa da API tRPC
- `GUIA_USO.md` - Guia de uso para clientes e preparadores
- `todo.md` - Rastreamento de funcionalidades

---

## Como Usar

### Instalação Rápida

```bash
# 1. Clonar o repositório
git clone <seu-repositorio>
cd lanche_app

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com credenciais do Supabase

# 3. Instalar dependências
pnpm install

# 4. Executar migrações
pnpm db:push

# 5. Popular com dados de exemplo (opcional)
pnpm seed

# 6. Iniciar servidor
pnpm dev
```

### Acessar a Aplicação

- **Home**: http://localhost:3000/
- **Cardápio**: http://localhost:3000/cardapio
- **Dashboard Preparador**: http://localhost:3000/preparador
- **QR Code**: http://localhost:3000/qrcode

---

## Fluxo de Uso

### Cliente

```
Home → Escaneia QR Code → Cardápio → Carrinho → Confirmação → Pagamento → Status
```

1. Cliente escaneia QR code ou acessa link direto
2. Visualiza cardápio com produtos
3. Adiciona itens ao carrinho
4. Confirma pedido e escolhe método de pagamento
5. Acompanha status em tempo real até retirada

### Preparador

```
Login → Dashboard → Iniciar Preparo → Marcar Pronto → Entregue
```

1. Faz login com credenciais
2. Acessa dashboard com pedidos pendentes
3. Clica em "Iniciar Preparo"
4. Quando pronto, clica em "Marcar como Pronto"
5. Cliente recebe notificação automaticamente

---

## Recursos Especiais

### Numeração de Pedidos
- Pedidos recebem números sequenciais automáticos (1, 2, 3, etc.)
- Facilita identificação no balcão
- Exibido em grande destaque no dashboard

### Sincronização em Tempo Real
- Dashboard atualiza a cada 3 segundos
- Status do cliente atualiza a cada 2 segundos
- Sem necessidade de WebSocket (polling simples)

### Segurança
- Autenticação OAuth integrada
- Proteção de rotas por role (cliente, preparador, admin)
- Validação de entrada com Zod
- Variáveis de ambiente para credenciais

### Responsividade
- Design mobile-first
- Funciona em celulares, tablets e computadores
- Interface intuitiva com cores vibrantes

---

## Próximos Passos

### Para Testar Localmente

1. Siga as instruções de instalação acima
2. Crie uma conta no Supabase
3. Configure DATABASE_URL no .env
4. Execute `pnpm dev`
5. Abra http://localhost:3000 no navegador

### Para Deploy

1. Crie repositório no GitHub
2. Conecte ao Vercel, Railway ou outro serviço
3. Configure variáveis de ambiente
4. Deploy automático será iniciado

### Melhorias Futuras (Opcional)

- WebSocket para notificações em tempo real
- Sistema de notificações push
- Histórico de pedidos do cliente
- Relatórios de vendas
- Integração com gateway de pagamento real
- Múltiplas categorias de produtos
- Sistema de cupons/descontos

---

## Suporte e Documentação

- **Documentação Supabase**: https://supabase.com/docs
- **Documentação tRPC**: https://trpc.io/
- **Documentação React**: https://react.dev/
- **Documentação Tailwind**: https://tailwindcss.com/

---

## Informações Técnicas

**Versão**: 1.0.0
**Node.js**: 18+
**pnpm**: Recomendado
**Banco de Dados**: PostgreSQL (Supabase)
**Framework Frontend**: React 19
**Framework Backend**: Express.js

---

## Arquivos para Download

Todos os arquivos estão disponíveis no projeto. Para baixar:

1. Acesse o Management UI → Code panel
2. Clique em "Download all files"
3. Extraia o arquivo ZIP
4. Siga as instruções de instalação

---

## Conclusão

O Lanche App é uma solução completa e pronta para produção que permite gerenciar pedidos de lanches de forma eficiente. Com interface intuitiva, sistema de pagamento, acompanhamento em tempo real e gerenciamento de preparação, é ideal para pequenos e médios negócios de lanches.

**Desenvolvido com ❤️ para facilitar a vida dos vendedores de lanches**

---

*Última atualização: Outubro 2024*
