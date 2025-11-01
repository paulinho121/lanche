import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "preparador"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Produtos do cardápio
 */
export const produtos = mysqlTable("produtos", {
  id: int("id").autoincrement().primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  descricao: text("descricao"),
  preco: int("preco").notNull(), // Preço em centavos para evitar problemas com decimais
  imagem: varchar("imagem", { length: 512 }),
  ativo: boolean("ativo").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Produto = typeof produtos.$inferSelect;
export type InsertProduto = typeof produtos.$inferInsert;

/**
 * Pedidos dos clientes
 */
export const pedidos = mysqlTable("pedidos", {
  id: int("id").autoincrement().primaryKey(),
  numeroPedido: int("numeroPedido").notNull().unique(), // Número sequencial para exibição
  clienteId: varchar("clienteId", { length: 64 }).notNull(), // ID do cliente (pode ser anônimo)
  status: mysqlEnum("status", ["pendente", "preparando", "pronto", "entregue", "cancelado"]).default("pendente").notNull(),
  totalCentavos: int("totalCentavos").notNull(), // Total em centavos
  metadoPagamento: varchar("metadoPagamento", { length: 64 }).default("pendente").notNull(), // pendente, pix, cartao, dinheiro
  statusPagamento: mysqlEnum("statusPagamento", ["pendente", "pago", "cancelado"]).default("pendente").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  prontoEm: timestamp("prontoEm"), // Quando o pedido foi marcado como pronto
});

export type Pedido = typeof pedidos.$inferSelect;
export type InsertPedido = typeof pedidos.$inferInsert;

/**
 * Itens dentro de cada pedido
 */
export const itemsPedido = mysqlTable("itemsPedido", {
  id: int("id").autoincrement().primaryKey(),
  pedidoId: int("pedidoId").notNull(),
  produtoId: int("produtoId").notNull(),
  quantidade: int("quantidade").notNull(),
  precoUnitarioCentavos: int("precoUnitarioCentavos").notNull(),
  subtotalCentavos: int("subtotalCentavos").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ItemPedido = typeof itemsPedido.$inferSelect;
export type InsertItemPedido = typeof itemsPedido.$inferInsert;

/**
 * Histórico de mudanças de status dos pedidos
 */
export const historicoStatusPedido = mysqlTable("historicoStatusPedido", {
  id: int("id").autoincrement().primaryKey(),
  pedidoId: int("pedidoId").notNull(),
  statusAnterior: varchar("statusAnterior", { length: 64 }),
  statusNovo: varchar("statusNovo", { length: 64 }).notNull(),
  mudadoEm: timestamp("mudadoEm").defaultNow().notNull(),
});

export type HistoricoStatusPedido = typeof historicoStatusPedido.$inferSelect;
export type InsertHistoricoStatusPedido = typeof historicoStatusPedido.$inferInsert;
