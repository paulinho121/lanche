import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { useLocation } from "wouter";

interface ItemCarrinho {
  produtoId: number;
  quantidade: number;
  nome: string;
  preco: number;
}

export default function ClienteCardapio() {
  const [, navigate] = useLocation();
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [clienteId] = useState(() => `cliente-${Date.now()}-${Math.random()}`);

  const { data: produtos, isLoading } = trpc.produtos.listar.useQuery();

  const adicionarAoCarrinho = (produto: any) => {
    setCarrinho((prev) => {
      const existente = prev.find((item) => item.produtoId === produto.id);
      if (existente) {
        return prev.map((item) =>
          item.produtoId === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          produtoId: produto.id,
          quantidade: 1,
          nome: produto.nome,
          preco: produto.preco,
        },
      ];
    });
  };

  const removerDoCarrinho = (produtoId: number) => {
    setCarrinho((prev) =>
      prev
        .map((item) =>
          item.produtoId === produtoId
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const total = carrinho.reduce((sum, item) => sum + item.preco * item.quantidade, 0);

  const irParaConfirmacao = () => {
    if (carrinho.length === 0) {
      alert("Adicione itens ao carrinho");
      return;
    }
    navigate(`/confirmacao?clienteId=${clienteId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Carregando cardápio...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="bg-orange-500 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold">🍔 Lanche App</h1>
          <p className="text-orange-100">Escolha seus lanches favoritos</p>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cardápio */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Cardápio</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {produtos?.map((produto) => (
                <Card
                  key={produto.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {produto.imagem && (
                    <img
                      src={produto.imagem}
                      alt={produto.nome}
                      className="w-full h-40 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800">
                      {produto.nome}
                    </h3>
                    {produto.descricao && (
                      <p className="text-sm text-gray-600 mb-3">
                        {produto.descricao}
                      </p>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-orange-500">
                        R$ {(produto.preco / 100).toFixed(2)}
                      </span>
                      <Button
                        onClick={() => adicionarAoCarrinho(produto)}
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Carrinho */}
          <div className="md:col-span-1">
            <Card className="sticky top-24 p-6 bg-white shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart className="w-6 h-6 text-orange-500" />
                <h3 className="text-xl font-bold">Carrinho</h3>
              </div>

              {carrinho.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  Nenhum item no carrinho
                </p>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                    {carrinho.map((item) => (
                      <div
                        key={item.produtoId}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{item.nome}</p>
                          <p className="text-xs text-gray-600">
                            R$ {(item.preco / 100).toFixed(2)} x {item.quantidade}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => removerDoCarrinho(item.produtoId)}
                            size="sm"
                            variant="outline"
                            className="h-6 w-6 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-6 text-center text-sm font-semibold">
                            {item.quantidade}
                          </span>
                          <Button
                            onClick={() =>
                              adicionarAoCarrinho({
                                id: item.produtoId,
                                nome: item.nome,
                                preco: item.preco,
                              })
                            }
                            size="sm"
                            variant="outline"
                            className="h-6 w-6 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-orange-500">
                        R$ {(total / 100).toFixed(2)}
                      </span>
                    </div>
                    <Button
                      onClick={irParaConfirmacao}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      Confirmar Pedido
                    </Button>
                  </div>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
