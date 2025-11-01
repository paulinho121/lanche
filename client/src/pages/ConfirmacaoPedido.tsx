import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Check } from "lucide-react";
import { useLocation } from "wouter";

interface ItemCarrinho {
  produtoId: number;
  quantidade: number;
  nome: string;
  preco: number;
}

export default function ConfirmacaoPedido() {
  const [, navigate] = useLocation();
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [clienteId, setClienteId] = useState("");
  const [pedidoCriado, setPedidoCriado] = useState<any>(null);

  useEffect(() => {
    // Recuperar dados do localStorage
    const carrinhoSalvo = localStorage.getItem("carrinho");
    const clienteIdSalvo = localStorage.getItem("clienteId");

    if (carrinhoSalvo) {
      setCarrinho(JSON.parse(carrinhoSalvo));
    }
    if (clienteIdSalvo) {
      setClienteId(clienteIdSalvo);
    }
  }, []);

  const criarPedidoMutation = trpc.pedidos.criar.useMutation();

  const total = carrinho.reduce((sum, item) => sum + item.preco * item.quantidade, 0);

  const confirmarPedido = async () => {
    try {
      const resultado = await criarPedidoMutation.mutateAsync({
        clienteId,
        itens: carrinho.map((item) => ({
          produtoId: item.produtoId,
          quantidade: item.quantidade,
        })),
        metadoPagamento: "pendente",
      });

      setPedidoCriado(resultado);
      localStorage.removeItem("carrinho");
      localStorage.removeItem("clienteId");

      // Redirecionar para pagamento após 2 segundos
      setTimeout(() => {
        navigate(`/pagamento?pedidoId=${resultado.pedidoId}&numeroPedido=${resultado.numeroPedido}`);
      }, 2000);
    } catch (error) {
      alert("Erro ao criar pedido: " + (error as any).message);
    }
  };

  if (pedidoCriado) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-500 rounded-full p-4">
              <Check className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Pedido Criado!
          </h2>
          <p className="text-gray-600 mb-4">
            Seu pedido número <span className="font-bold text-lg">{pedidoCriado.numeroPedido}</span> foi criado com sucesso.
          </p>
          <p className="text-2xl font-bold text-green-500 mb-6">
            R$ {(pedidoCriado.totalCentavos / 100).toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">
            Redirecionando para pagamento...
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="bg-orange-500 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Button
            onClick={() => navigate("/cardapio")}
            variant="ghost"
            className="text-white hover:bg-orange-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">Confirmação do Pedido</h1>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-4xl mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Itens do Pedido */}
          <div className="md:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800">
                Resumo do Pedido
              </h2>

              {carrinho.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  Nenhum item no pedido
                </p>
              ) : (
                <div className="space-y-3">
                  {carrinho.map((item) => (
                    <div
                      key={item.produtoId}
                      className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.nome}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantidade: {item.quantidade}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-orange-500">
                          R$ {((item.preco * item.quantidade) / 100).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          R$ {(item.preco / 100).toFixed(2)} un.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Resumo e Confirmação */}
          <div className="md:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-4 text-gray-800">
                Resumo
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span>R$ {(total / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxa de entrega:</span>
                  <span>Grátis</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-orange-500">
                    R$ {(total / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                onClick={confirmarPedido}
                disabled={criarPedidoMutation.isPending || carrinho.length === 0}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              >
                {criarPedidoMutation.isPending
                  ? "Criando pedido..."
                  : "Confirmar e Pagar"}
              </Button>

              <Button
                onClick={() => navigate("/cardapio")}
                variant="outline"
                className="w-full mt-2"
              >
                Voltar ao Cardápio
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
