# 🍔 Lanche App - Sistema de Pedidos de Lanches

Um aplicativo web completo para gerenciar pedidos de lanches com QR code, cardápio digital, sistema de pagamento e gerenciamento em tempo real.

## ✨ Funcionalidades

### Para Clientes
- 📱 **Acesso via QR Code** - Escaneie para acessar o cardápio
- 🛒 **Cardápio Digital** - Visualize todos os produtos com imagens e preços
- 🛍️ **Carrinho de Compras** - Adicione/remova itens facilmente
- 💳 **Múltiplos Métodos de Pagamento** - PIX, Cartão ou Dinheiro
- 📍 **Acompanhamento em Tempo Real** - Veja o status do seu pedido
- 🔔 **Notificações** - Receba alertas quando seu pedido estiver pronto

### Para Preparadores
- 📋 **Dashboard de Pedidos** - Visualize todos os pedidos em tempo real
- ⏱️ **Gerenciamento de Status** - Pendente → Preparando → Pronto
- 🔄 **Atualização Automática** - Dados sincronizados em tempo real
- 👥 **Múltiplos Preparadores** - Suporte para vários usuários

### Para Administradores
- 🎯 **Geração de QR Code** - Crie e baixe QR codes para compartilhar
- 📊 **Gerenciamento de Produtos** - Adicione/edite cardápio
- 👤 **Controle de Usuários** - Gerencie preparadores e clientes

## 🚀 Tecnologias

**Frontend:**
- React 19 com TypeScript
- Tailwind CSS 4
- shadcn/ui para componentes
- tRPC para chamadas de API

**Backend:**
- Express.js
- tRPC
- Drizzle ORM
- Supabase (PostgreSQL)

**Autenticação:**
- OAuth com Manus
- JWT para sessões

## 📦 Instalação Rápida

### Pré-requisitos
- Node.js 18+
- pnpm
- Conta no Supabase

### Passos

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd lanche_app
```

2. **Configure variáveis de ambiente**
```bash
cp .env.example .env
# Edite .env com suas credenciais do Supabase
```

3. **Instale dependências**
```bash
pnpm install
```

4. **Execute migrações**
```bash
pnpm db:push
```

5. **Popular com dados de exemplo (opcional)**
```bash
pnpm seed
```

6. **Inicie o servidor**
```bash
pnpm dev
```

Acesse `http://localhost:3000` no navegador.

## 📖 Documentação

- **[INSTALACAO.md](./INSTALACAO.md)** - Guia completo de instalação e setup
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Configuração do Supabase
- **[API.md](./API.md)** - Documentação das rotas tRPC

## 🎯 Fluxo de Uso

### Cliente
```
Home → Cardápio → Carrinho → Confirmação → Pagamento → Status do Pedido
```

### Preparador
```
Login → Dashboard → Iniciar Preparo → Marcar Pronto → Entregue
```

### QR Code
```
Admin → Gerar QR Code → Imprimir → Cliente escaneia → Cardápio
```

## 📱 Rotas Principais

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/cardapio` | Cardápio de produtos |
| `/confirmacao` | Confirmação do pedido |
| `/pagamento` | Tela de pagamento |
| `/status?pedidoId=X` | Status do pedido |
| `/preparador` | Dashboard do preparador |
| `/qrcode` | Gerador de QR code |

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais

**usuarios**
- id, openId, name, email, role, createdAt, updatedAt

**produtos**
- id, nome, descricao, preco, imagem, ativo, createdAt, updatedAt

**pedidos**
- id, numeroPedido, clienteId, status, totalCentavos, statusPagamento, createdAt, updatedAt, prontoEm

**itemsPedido**
- id, pedidoId, produtoId, quantidade, precoUnitarioCentavos, subtotalCentavos, createdAt

**historicoStatusPedido**
- id, pedidoId, statusAnterior, statusNovo, mudadoEm

## 🔐 Segurança

- ✅ Autenticação OAuth integrada
- ✅ Proteção de rotas por role (cliente, preparador, admin)
- ✅ Variáveis de ambiente para credenciais
- ✅ Validação de entrada com Zod
- ✅ Proteção CSRF

## 📊 Números de Pedidos

Os pedidos recebem números sequenciais automáticos (1, 2, 3, etc.) para fácil identificação no balcão.

## 🔄 Sincronização em Tempo Real

- Dashboard do preparador atualiza a cada 3 segundos
- Status do cliente atualiza a cada 2 segundos
- Sem necessidade de WebSocket (polling simples)

## 🎨 Design

- Interface intuitiva e responsiva
- Cores vibrantes (laranja, vermelho, azul)
- Ícones do Lucide React
- Totalmente mobile-friendly

## 📝 Scripts Disponíveis

```bash
pnpm dev          # Inicia servidor de desenvolvimento
pnpm build        # Build para produção
pnpm db:push      # Executa migrações
pnpm seed         # Popula banco com dados de exemplo
pnpm lint         # Verifica código
```

## 🐛 Troubleshooting

**Erro de conexão com banco:**
- Verifique `DATABASE_URL` no `.env`
- Certifique-se que o projeto Supabase está ativo

**Porta 3000 em uso:**
```bash
PORT=3001 pnpm dev
```

**Tabelas não criadas:**
```bash
pnpm db:push
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é fornecido como está para fins educacionais.

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte a [documentação do Supabase](https://supabase.com/docs)
- Verifique a [documentação do tRPC](https://trpc.io/)
- Abra uma issue no repositório

---

**Desenvolvido com ❤️ para facilitar a vida dos vendedores de lanches**
