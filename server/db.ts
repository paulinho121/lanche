import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, produtos, pedidos, itemsPedido, historicoStatusPedido, Pedido, Produto, ItemPedido } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============ USUÁRIOS ============

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ PRODUTOS ============

export async function getProdutos() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(produtos).where(eq(produtos.ativo, true)).orderBy(produtos.nome);
}

export async function getProdutoById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(produtos).where(eq(produtos.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function criarProduto(data: {
  nome: string;
  descricao?: string;
  preco: number;
  imagem?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(produtos).values({
    nome: data.nome,
    descricao: data.descricao,
    preco: data.preco,
    imagem: data.imagem,
    ativo: true,
  });

  return result;
}

// ============ PEDIDOS ============

export async function getProximoNumeroPedido() {
  const db = await getDb();
  if (!db) return 1;

  const allPedidos = await db.select().from(pedidos).orderBy(desc(pedidos.numeroPedido)).limit(1);
  const maxNum = allPedidos.length > 0 ? allPedidos[0].numeroPedido : 0;
  return (maxNum || 0) + 1;
}

export async function criarPedido(data: {
  clienteId: string;
  totalCentavos: number;
  metadoPagamento?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const numeroPedido = await getProximoNumeroPedido();

  const result = await db.insert(pedidos).values({
    numeroPedido,
    clienteId: data.clienteId,
    totalCentavos: data.totalCentavos,
    metadoPagamento: data.metadoPagamento || "pendente",
    status: "pendente",
    statusPagamento: "pendente",
  });

  return { numeroPedido };
}

export async function adicionarItemPedido(data: {
  pedidoId: number;
  produtoId: number;
  quantidade: number;
  precoUnitarioCentavos: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const subtotalCentavos = data.quantidade * data.precoUnitarioCentavos;

  await db.insert(itemsPedido).values({
    pedidoId: data.pedidoId,
    produtoId: data.produtoId,
    quantidade: data.quantidade,
    precoUnitarioCentavos: data.precoUnitarioCentavos,
    subtotalCentavos,
  });
}

export async function getPedidoById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(pedidos).where(eq(pedidos.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getItensPedido(pedidoId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(itemsPedido).where(eq(itemsPedido.pedidoId, pedidoId));
}

export async function getPedidosAtivos() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(pedidos)
    .where(
      and(
        eq(pedidos.statusPagamento, "pago"),
        eq(pedidos.status, "pendente")
      )
    )
    .orderBy(pedidos.createdAt);
}

export async function getPedidosEmPreparo() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.status, "preparando"))
    .orderBy(pedidos.createdAt);
}

export async function getPedidosProntos() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.status, "pronto"))
    .orderBy(desc(pedidos.prontoEm));
}

export async function atualizarStatusPedido(pedidoId: number, novoStatus: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const pedidoAtual = await getPedidoById(pedidoId);
  if (!pedidoAtual) throw new Error("Pedido não encontrado");

  const statusAnterior = pedidoAtual.status;

  // Atualizar status
  await db.update(pedidos)
    .set({
      status: novoStatus as any,
      prontoEm: novoStatus === "pronto" ? new Date() : undefined,
      updatedAt: new Date(),
    })
    .where(eq(pedidos.id, pedidoId));

  // Registrar no histórico
  await db.insert(historicoStatusPedido).values({
    pedidoId,
    statusAnterior,
    statusNovo: novoStatus,
  });
}

export async function atualizarStatusPagamento(pedidoId: number, statusPagamento: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(pedidos)
    .set({
      statusPagamento: statusPagamento as any,
      updatedAt: new Date(),
    })
    .where(eq(pedidos.id, pedidoId));
}

export async function getPedidosPorCliente(clienteId: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(pedidos)
    .where(eq(pedidos.clienteId, clienteId))
    .orderBy(desc(pedidos.createdAt));
}
