import { drizzle } from "drizzle-orm/mysql2";
import { produtos } from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

const produtosExemplo = [
  {
    nome: "Hambúrguer Clássico",
    descricao: "Pão, hambúrguer, alface, tomate e molho especial",
    preco: 1500, // R$ 15,00
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
  {
    nome: "Hambúrguer Duplo",
    descricao: "Dois hambúrgueres, queijo, bacon e molho barbecue",
    preco: 2500, // R$ 25,00
    imagem: "https://images.unsplash.com/photo-1550547990-25967503a36d?w=400",
  },
  {
    nome: "Sanduíche de Frango",
    descricao: "Peito de frango grelhado, alface, tomate e maionese",
    preco: 1800, // R$ 18,00
    imagem: "https://images.unsplash.com/photo-1562547256-c8a9e3e8d5e5?w=400",
  },
  {
    nome: "Cachorro Quente",
    descricao: "Pão, salsicha, cebola, batata palha e molhos",
    preco: 1000, // R$ 10,00
    imagem: "https://images.unsplash.com/photo-1555939594-58d7cb561404?w=400",
  },
  {
    nome: "Batata Frita",
    descricao: "Batata crocante com sal e tempero",
    preco: 800, // R$ 8,00
    imagem: "https://images.unsplash.com/photo-1585238341710-4b4e6a7dd188?w=400",
  },
  {
    nome: "Refrigerante 350ml",
    descricao: "Coca-Cola, Guaraná ou Fanta",
    preco: 600, // R$ 6,00
    imagem: "https://images.unsplash.com/photo-1554866585-c4db4d2e50b2?w=400",
  },
  {
    nome: "Suco Natural",
    descricao: "Suco de laranja, melancia ou abacaxi",
    preco: 700, // R$ 7,00
    imagem: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
  },
  {
    nome: "Milkshake",
    descricao: "Chocolate, morango ou baunilha",
    preco: 1200, // R$ 12,00
    imagem: "https://images.unsplash.com/photo-1553530666-ba2a8e36cd12?w=400",
  },
  {
    nome: "Sorvete",
    descricao: "Várias sabores disponíveis",
    preco: 900, // R$ 9,00
    imagem: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
  },
  {
    nome: "Pastel",
    descricao: "Pastel crocante com queijo ou carne",
    preco: 700, // R$ 7,00
    imagem: "https://images.unsplash.com/photo-1585238341710-4b4e6a7dd188?w=400",
  },
];

async function seed() {
  try {
    console.log("🌱 Iniciando seed do banco de dados...");

    // Limpar produtos existentes
    // await db.delete(produtos);

    // Inserir produtos
    for (const produto of produtosExemplo) {
      await db.insert(produtos).values({
        ...produto,
        ativo: true,
      });
      console.log(`✅ Produto criado: ${produto.nome}`);
    }

    console.log("✨ Seed concluído com sucesso!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro ao fazer seed:", error);
    process.exit(1);
  }
}

seed();
