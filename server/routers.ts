import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import {
  getProdutos,
  getProdutoById,
  criarProduto,
  criarPedido,
  adicionarItemPedido,
  getPedidoById,
  getItensPedido,
  getPedidosAtivos,
  getPedidosEmPreparo,
  getPedidosProntos,
  atualizarStatusPedido,
  atualizarStatusPagamento,
  getPedidosPorCliente,
  getDb,
} from "./db";
import { eq } from "drizzle-orm";
import { produtos } from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ PRODUTOS ============
  produtos: router({
    listar: publicProcedure.query(async () => {
      return await getProdutos();
    }),

    obter: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await getProdutoById(input.id);
      }),

    criar: protectedProcedure
      .input(z.object({
        nome: z.string().min(1),
        descricao: z.string().optional(),
        preco: z.number().positive(),
        imagem: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Apenas administradores podem criar produtos");
        }
        return await criarProduto({
          nome: input.nome,
          descricao: input.descricao,
          preco: Math.round(input.preco * 100),
          imagem: input.imagem,
        });
      }),

    editar: protectedProcedure
      .input(z.object({
        id: z.number(),
        nome: z.string().min(1),
        descricao: z.string().optional(),
        preco: z.number().positive(),
        imagem: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Apenas administradores podem editar produtos");
        }
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        await db.update(produtos)
          .set({
            nome: input.nome,
            descricao: input.descricao,
            preco: Math.round(input.preco * 100),
            imagem: input.imagem,
            updatedAt: new Date(),
          })
          .where(eq(produtos.id, input.id));
        
        return { success: true };
      }),

    deletar: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Apenas administradores podem deletar produtos");
        }
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        await db.update(produtos)
          .set({ ativo: false, updatedAt: new Date() })
          .where(eq(produtos.id, input.id));
        
        return { success: true };
      }),
  }),

  // ============ PEDIDOS ============
  pedidos: router({
    criar: publicProcedure
      .input(z.object({
        clienteId: z.string(),
        itens: z.array(z.object({
          produtoId: z.number(),
          quantidade: z.number().positive(),
        })),
        metadoPagamento: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        let totalCentavos = 0;
        const itensComPreco = [];

        for (const item of input.itens) {
          const produto = await getProdutoById(item.produtoId);
          if (!produto) {
            throw new Error(`Produto ${item.produtoId} não encontrado`);
          }
          const subtotal = produto.preco * item.quantidade;
          totalCentavos += subtotal;
          itensComPreco.push({
            ...item,
            precoUnitario: produto.preco,
          });
        }

        const { numeroPedido } = await criarPedido({
          clienteId: input.clienteId,
          totalCentavos,
          metadoPagamento: input.metadoPagamento,
        });

        const allPedidos = await getPedidosPorCliente(input.clienteId);
        const pedidoCriado = allPedidos[0];

        if (!pedidoCriado) {
          throw new Error("Erro ao criar pedido");
        }

        for (const item of itensComPreco) {
          await adicionarItemPedido({
            pedidoId: pedidoCriado.id,
            produtoId: item.produtoId,
            quantidade: item.quantidade,
            precoUnitarioCentavos: item.precoUnitario,
          });
        }

        return {
          pedidoId: pedidoCriado.id,
          numeroPedido,
          totalCentavos,
        };
      }),

    obter: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const pedido = await getPedidoById(input.id);
        if (!pedido) return null;

        const itens = await getItensPedido(input.id);
        const itensComProduto = await Promise.all(
          itens.map(async (item) => {
            const produto = await getProdutoById(item.produtoId);
            return {
              ...item,
              produto,
            };
          })
        );

        return {
          ...pedido,
          itens: itensComProduto,
        };
      }),

    obterPorCliente: publicProcedure
      .input(z.object({ clienteId: z.string() }))
      .query(async ({ input }) => {
        return await getPedidosPorCliente(input.clienteId);
      }),

    listarAtivos: publicProcedure.query(async () => {
      const pedidosAtivos = await getPedidosAtivos();
      const pedidosComItens = await Promise.all(
        pedidosAtivos.map(async (pedido) => {
          const itens = await getItensPedido(pedido.id);
          const itensComProduto = await Promise.all(
            itens.map(async (item) => {
              const produto = await getProdutoById(item.produtoId);
              return { ...item, produto };
            })
          );
          return { ...pedido, itens: itensComProduto };
        })
      );
      return pedidosComItens;
    }),

    listarEmPreparo: publicProcedure.query(async () => {
      const pedidos = await getPedidosEmPreparo();
      const pedidosComItens = await Promise.all(
        pedidos.map(async (pedido) => {
          const itens = await getItensPedido(pedido.id);
          const itensComProduto = await Promise.all(
            itens.map(async (item) => {
              const produto = await getProdutoById(item.produtoId);
              return { ...item, produto };
            })
          );
          return { ...pedido, itens: itensComProduto };
        })
      );
      return pedidosComItens;
    }),

    listarProntos: publicProcedure.query(async () => {
      const pedidos = await getPedidosProntos();
      const pedidosComItens = await Promise.all(
        pedidos.map(async (pedido) => {
          const itens = await getItensPedido(pedido.id);
          const itensComProduto = await Promise.all(
            itens.map(async (item) => {
              const produto = await getProdutoById(item.produtoId);
              return { ...item, produto };
            })
          );
          return { ...pedido, itens: itensComProduto };
        })
      );
      return pedidosComItens;
    }),

    atualizarStatus: protectedProcedure
      .input(z.object({
        pedidoId: z.number(),
        status: z.enum(["pendente", "preparando", "pronto", "entregue", "cancelado"]),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "preparador" && ctx.user?.role !== "admin") {
          throw new Error("Apenas preparadores podem atualizar status");
        }
        await atualizarStatusPedido(input.pedidoId, input.status);
        return { success: true };
      }),

    atualizarStatusPagamento: publicProcedure
      .input(z.object({
        pedidoId: z.number(),
        statusPagamento: z.enum(["pendente", "pago", "cancelado"]),
      }))
      .mutation(async ({ input }) => {
        await atualizarStatusPagamento(input.pedidoId, input.statusPagamento);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
