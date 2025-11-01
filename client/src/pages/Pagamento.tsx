import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Check } from "lucide-react";
import { useLocation } from "wouter";

export default function Pagamento() {
  const [, navigate] = useLocation();
  const [pedidoId, setPedidoId] = useState<number | null>(null);
  const [numeroPedido, setNumeroPedido] = useState<number | null>(null);
  const [metadoPagamento, setMetadoPagamento] = useState("pix");
  const [processando, setProcessando] = useState(false);
  const [pagamentoConfirmado, setPagamentoConfirmado] = useState(false);

  const { data: pedido } = trpc.pedidos.obter.useQuery(
    { id: pedidoId || 0 },
    { enabled: !!pedidoId }
  );

  const atualizarStatusPagamentoMutation = trpc.pedidos.atualizarStatusPagamento.useMutation();

  useEffect(() => {
    // Recuperar parâmetros da URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get("pedidoId");
    const numero = params.get("numeroPedido");

    if (id) setPedidoId(parseInt(id));
    if (numero) setNumeroPedido(parseInt(numero));
  }, []);

  const processarPagamento = async () => {
    if (!pedidoId) return;

    setProcessando(true);

    try {
      // Simular processamento de pagamento
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Atualizar status do pagamento
      await atualizarStatusPagamentoMutation.mutateAsync({
        pedidoId,
        statusPagamento: "pago",
      });

      setPagamentoConfirmado(true);

      // Redirecionar para status do pedido após 3 segundos
      setTimeout(() => {
        navigate(`/status?pedidoId=${pedidoId}&numeroPedido=${numeroPedido}`);
      }, 3000);
    } catch (error) {
      alert("Erro ao processar pagamento: " + (error as any).message);
      setProcessando(false);
    }
  };

  if (pagamentoConfirmado) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-500 rounded-full p-4">
              <Check className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Pagamento Confirmado!
          </h2>
          <p className="text-gray-600 mb-4">
            Seu pagamento foi processado com sucesso.
          </p>
          <p className="text-sm text-gray-500">
            Redirecionando para status do pedido...
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-blue-500 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Button
            onClick={() => navigate("/cardapio")}
            variant="ghost"
            className="text-white hover:bg-blue-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">Pagamento</h1>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-2xl mx-auto p-4">
        {pedido && (
          <>
            {/* Resumo do Pedido */}
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800">
                Pedido #{numeroPedido}
              </h2>

              <div className="space-y-3 mb-6">
                {pedido.itens?.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {item.produto?.nome}
                      </p>
                      <p className="text-sm text-gray-600">
                        Quantidade: {item.quantidade}
                      </p>
                    </div>
                    <span className="font-bold text-blue-500">
                      R$ {(item.subtotalCentavos / 100).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-blue-500">
                    R$ {(pedido.totalCentavos / 100).toFixed(2)}
                  </span>
                </div>
              </div>
            </Card>

            {/* Métodos de Pagamento */}
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-bold mb-4 text-gray-800">
                Escolha o método de pagamento
              </h3>

              <div className="space-y-3">
                {/* PIX */}
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                  style={{
                    borderColor: metadoPagamento === "pix" ? "#3b82f6" : "#e5e7eb",
                  }}
                >
                  <input
                    type="radio"
                    name="pagamento"
                    value="pix"
                    checked={metadoPagamento === "pix"}
                    onChange={(e) => setMetadoPagamento(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-800">PIX</p>
                    <p className="text-sm text-gray-600">
                      Transferência instantânea
                    </p>
                  </div>
                </label>

                {/* Cartão */}
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                  style={{
                    borderColor: metadoPagamento === "cartao" ? "#3b82f6" : "#e5e7eb",
                  }}
                >
                  <input
                    type="radio"
                    name="pagamento"
                    value="cartao"
                    checked={metadoPagamento === "cartao"}
                    onChange={(e) => setMetadoPagamento(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-800">Cartão de Crédito</p>
                    <p className="text-sm text-gray-600">
                      Visa, Mastercard ou Elo
                    </p>
                  </div>
                </label>

                {/* Dinheiro */}
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                  style={{
                    borderColor: metadoPagamento === "dinheiro" ? "#3b82f6" : "#e5e7eb",
                  }}
                >
                  <input
                    type="radio"
                    name="pagamento"
                    value="dinheiro"
                    checked={metadoPagamento === "dinheiro"}
                    onChange={(e) => setMetadoPagamento(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-800">Dinheiro</p>
                    <p className="text-sm text-gray-600">
                      Pagar na retirada
                    </p>
                  </div>
                </label>
              </div>
            </Card>

            {/* Botões de Ação */}
            <div className="space-y-3">
              <Button
                onClick={processarPagamento}
                disabled={processando}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white text-lg py-6"
              >
                {processando ? "Processando..." : "Confirmar Pagamento"}
              </Button>
              <Button
                onClick={() => navigate("/cardapio")}
                variant="outline"
                className="w-full"
              >
                Cancelar
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
