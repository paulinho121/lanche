# Documentação da API tRPC - Lanche App

## Visão Geral

A API é construída com tRPC e fornece endpoints para gerenciar produtos, pedidos e pagamentos.

## Autenticação

- **Públicos**: Podem ser acessados sem autenticação
- **Protegidos**: Requerem login (preparador/admin)

## Endpoints

### Produtos

#### `produtos.listar`
Lista todos os produtos ativos do cardápio.

**Tipo**: Público (Query)

**Resposta**:
```typescript
{
  id: number;
  nome: string;
  descricao?: string;
  preco: number; // em centavos
  imagem?: string;
  ativo: boolean;
  createdAt: Date;
  updatedAt: Date;
}[]
```

**Exemplo**:
```typescript
const { data: produtos } = trpc.produtos.listar.useQuery();
```

---

#### `produtos.obter`
Obtém um produto específico pelo ID.

**Tipo**: Público (Query)

**Parâmetros**:
```typescript
{
  id: number;
}
```

**Resposta**:
```typescript
{
  id: number;
  nome: string;
  descricao?: string;
  preco: number;
  imagem?: string;
  ativo: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

**Exemplo**:
```typescript
const { data: produto } = trpc.produtos.obter.useQuery({ id: 1 });
```

---

#### `produtos.criar`
Cria um novo produto (apenas admin).

**Tipo**: Protegido (Mutation)

**Parâmetros**:
```typescript
{
  nome: string;
  descricao?: string;
  preco: number; // em reais
  imagem?: string;
}
```

**Resposta**:
```typescript
{
  insertId: number;
}
```

**Exemplo**:
```typescript
const criar = trpc.produtos.criar.useMutation();
await criar.mutateAsync({
  nome: "Novo Lanche",
  preco: 15.00,
  descricao: "Descrição do lanche"
});
```

---

### Pedidos

#### `pedidos.criar`
Cria um novo pedido com itens.

**Tipo**: Público (Mutation)

**Parâmetros**:
```typescript
{
  clienteId: string;
  itens: {
    produtoId: number;
    quantidade: number;
  }[];
  metadoPagamento?: string;
}
```

**Resposta**:
```typescript
{
  pedidoId: number;
  numeroPedido: number;
  totalCentavos: number;
}
```

**Exemplo**:
```typescript
const criar = trpc.pedidos.criar.useMutation();
const resultado = await criar.mutateAsync({
  clienteId: "cliente-123",
  itens: [
    { produtoId: 1, quantidade: 2 },
    { produtoId: 3, quantidade: 1 }
  ]
});
```

---

#### `pedidos.obter`
Obtém detalhes completos de um pedido.

**Tipo**: Público (Query)

**Parâmetros**:
```typescript
{
  id: number;
}
```

**Resposta**:
```typescript
{
  id: number;
  numeroPedido: number;
  clienteId: string;
  status: "pendente" | "preparando" | "pronto" | "entregue" | "cancelado";
  totalCentavos: number;
  metadoPagamento: string;
  statusPagamento: "pendente" | "pago" | "cancelado";
  createdAt: Date;
  updatedAt: Date;
  prontoEm?: Date;
  itens: {
    id: number;
    pedidoId: number;
    produtoId: number;
    quantidade: number;
    precoUnitarioCentavos: number;
    subtotalCentavos: number;
    produto?: {
      nome: string;
      descricao?: string;
      preco: number;
    };
  }[];
}
```

**Exemplo**:
```typescript
const { data: pedido } = trpc.pedidos.obter.useQuery({ id: 1 });
```

---

#### `pedidos.obterPorCliente`
Lista todos os pedidos de um cliente.

**Tipo**: Público (Query)

**Parâmetros**:
```typescript
{
  clienteId: string;
}
```

**Resposta**: Array de pedidos

**Exemplo**:
```typescript
const { data: pedidos } = trpc.pedidos.obterPorCliente.useQuery({
  clienteId: "cliente-123"
});
```

---

#### `pedidos.listarAtivos`
Lista pedidos pagos e pendentes de preparo.

**Tipo**: Público (Query)

**Resposta**: Array de pedidos com itens

**Exemplo**:
```typescript
const { data: pedidos } = trpc.pedidos.listarAtivos.useQuery();
```

---

#### `pedidos.listarEmPreparo`
Lista pedidos em preparo.

**Tipo**: Público (Query)

**Resposta**: Array de pedidos com itens

**Exemplo**:
```typescript
const { data: pedidos } = trpc.pedidos.listarEmPreparo.useQuery();
```

---

#### `pedidos.listarProntos`
Lista pedidos prontos para retirada.

**Tipo**: Público (Query)

**Resposta**: Array de pedidos com itens

**Exemplo**:
```typescript
const { data: pedidos } = trpc.pedidos.listarProntos.useQuery();
```

---

#### `pedidos.atualizarStatus`
Atualiza o status de um pedido (preparador/admin).

**Tipo**: Protegido (Mutation)

**Parâmetros**:
```typescript
{
  pedidoId: number;
  status: "pendente" | "preparando" | "pronto" | "entregue" | "cancelado";
}
```

**Resposta**:
```typescript
{
  success: boolean;
}
```

**Exemplo**:
```typescript
const atualizar = trpc.pedidos.atualizarStatus.useMutation();
await atualizar.mutateAsync({
  pedidoId: 1,
  status: "preparando"
});
```

---

#### `pedidos.atualizarStatusPagamento`
Atualiza o status de pagamento de um pedido.

**Tipo**: Público (Mutation)

**Parâmetros**:
```typescript
{
  pedidoId: number;
  statusPagamento: "pendente" | "pago" | "cancelado";
}
```

**Resposta**:
```typescript
{
  success: boolean;
}
```

**Exemplo**:
```typescript
const atualizar = trpc.pedidos.atualizarStatusPagamento.useMutation();
await atualizar.mutateAsync({
  pedidoId: 1,
  statusPagamento: "pago"
});
```

---

### Autenticação

#### `auth.me`
Obtém informações do usuário autenticado.

**Tipo**: Público (Query)

**Resposta**:
```typescript
{
  id: number;
  openId: string;
  name?: string;
  email?: string;
  role: "user" | "admin" | "preparador";
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
} | null
```

**Exemplo**:
```typescript
const { data: user } = trpc.auth.me.useQuery();
```

---

#### `auth.logout`
Faz logout do usuário.

**Tipo**: Público (Mutation)

**Resposta**:
```typescript
{
  success: boolean;
}
```

**Exemplo**:
```typescript
const logout = trpc.auth.logout.useMutation();
await logout.mutateAsync();
```

---

## Padrões de Uso

### Refetch Automático

```typescript
const { data, refetch } = trpc.pedidos.listarAtivos.useQuery(
  undefined,
  { refetchInterval: 3000 } // Atualizar a cada 3 segundos
);
```

### Mutations com Callbacks

```typescript
const mutation = trpc.pedidos.criar.useMutation({
  onSuccess: (data) => {
    console.log("Pedido criado:", data);
    // Redirecionar ou atualizar UI
  },
  onError: (error) => {
    console.error("Erro:", error);
    // Mostrar mensagem de erro
  },
});
```

### Invalidação de Cache

```typescript
const utils = trpc.useUtils();
const mutation = trpc.pedidos.atualizarStatus.useMutation({
  onSuccess: () => {
    // Invalidar e refetch
    utils.pedidos.listarAtivos.invalidate();
    utils.pedidos.listarEmPreparo.invalidate();
  },
});
```

---

## Códigos de Erro

| Código | Descrição |
|--------|-----------|
| 400 | Validação falhou |
| 401 | Não autenticado |
| 403 | Sem permissão |
| 404 | Recurso não encontrado |
| 500 | Erro interno do servidor |

---

## Exemplos Completos

### Criar Pedido

```typescript
const criarPedido = async () => {
  const mutation = trpc.pedidos.criar.useMutation();
  
  try {
    const resultado = await mutation.mutateAsync({
      clienteId: "cliente-123",
      itens: [
        { produtoId: 1, quantidade: 2 },
        { produtoId: 2, quantidade: 1 }
      ]
    });
    
    console.log("Pedido criado:", resultado.numeroPedido);
  } catch (error) {
    console.error("Erro:", error);
  }
};
```

### Atualizar Status

```typescript
const atualizarStatus = async (pedidoId: number) => {
  const mutation = trpc.pedidos.atualizarStatus.useMutation();
  
  try {
    await mutation.mutateAsync({
      pedidoId,
      status: "preparando"
    });
    
    console.log("Status atualizado");
  } catch (error) {
    console.error("Erro:", error);
  }
};
```

### Listar Pedidos com Auto-refresh

```typescript
const { data: pedidos, isLoading } = trpc.pedidos.listarAtivos.useQuery(
  undefined,
  { 
    refetchInterval: 3000,
    staleTime: 2000
  }
);

if (isLoading) return <div>Carregando...</div>;

return (
  <div>
    {pedidos?.map(pedido => (
      <div key={pedido.id}>
        Pedido #{pedido.numeroPedido}
      </div>
    ))}
  </div>
);
```

---

## Rate Limiting

Não há rate limiting implementado. Para produção, considere adicionar:
- Limite de requisições por IP
- Limite de requisições por usuário
- Throttling de mutations

---

## Versionamento

A API não possui versionamento explícito. Mudanças breaking serão comunicadas via changelog.

---

## Suporte

Para dúvidas sobre a API:
- Consulte a [documentação do tRPC](https://trpc.io/)
- Verifique o código em `server/routers.ts`
- Abra uma issue no repositório
