import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { CheckCircle, Clock, ChefHat, Package } from "lucide-react";

export default function StatusPedido() {
  const [pedidoId, setPedidoId] = useState<number | null>(null);
  const [numeroPedido, setNumeroPedido] = useState<number | null>(null);

  const { data: pedido, isLoading } = trpc.pedidos.obter.useQuery(
    { id: pedidoId || 0 },
    { enabled: !!pedidoId, refetchInterval: 2000 } // Atualizar a cada 2 segundos
  );

  useEffect(() => {
    // Recuperar parâmetros da URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get("pedidoId");
    const numero = params.get("numeroPedido");

    if (id) setPedidoId(parseInt(id));
    if (numero) setNumeroPedido(parseInt(numero));
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pendente":
        return <Clock className="w-6 h-6 text-yellow-500" />;
      case "preparando":
        return <ChefHat className="w-6 h-6 text-blue-500" />;
      case "pronto":
        return <Package className="w-6 h-6 text-green-500" />;
      case "entregue":
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      default:
        return <Clock className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pendente":
        return "Aguardando Preparo";
      case "preparando":
        return "Preparando seu pedido";
      case "pronto":
        return "Pronto para Retirada!";
      case "entregue":
        return "Pedido Entregue";
      case "cancelado":
        return "Pedido Cancelado";
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pendente":
        return "bg-yellow-50 border-yellow-200";
      case "preparando":
        return "bg-blue-50 border-blue-200";
      case "pronto":
        return "bg-green-50 border-green-200";
      case "entregue":
        return "bg-green-100 border-green-300";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Carregando status do pedido...</p>
      </div>
    );
  }

  if (!pedido) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-red-500">Pedido não encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Pedido #{numeroPedido}
          </h1>
          <p className="text-gray-600">
            Acompanhe o status do seu pedido em tempo real
          </p>
        </div>

        {/* Status Principal */}
        <Card className={`p-8 mb-6 border-2 ${getStatusColor(pedido.status)}`}>
          <div className="flex items-center justify-center gap-4 mb-4">
            {getStatusIcon(pedido.status)}
            <h2 className="text-2xl font-bold text-gray-800">
              {getStatusText(pedido.status)}
            </h2>
          </div>

          {pedido.status === "pronto" && (
            <div className="text-center bg-green-100 border border-green-300 rounded-lg p-4 mt-4">
              <p className="text-green-800 font-semibold">
                ✓ Seu pedido está pronto para retirada!
              </p>
              <p className="text-green-700 text-sm mt-1">
                Dirija-se ao balcão para retirar seu pedido
              </p>
            </div>
          )}

          {pedido.status === "preparando" && (
            <div className="text-center bg-blue-100 border border-blue-300 rounded-lg p-4 mt-4">
              <p className="text-blue-800 font-semibold">
                👨‍🍳 Seu pedido está sendo preparado
              </p>
              <p className="text-blue-700 text-sm mt-1">
                Você receberá uma notificação quando estiver pronto
              </p>
            </div>
          )}

          {pedido.status === "pendente" && (
            <div className="text-center bg-yellow-100 border border-yellow-300 rounded-lg p-4 mt-4">
              <p className="text-yellow-800 font-semibold">
                ⏳ Aguardando para começar o preparo
              </p>
              <p className="text-yellow-700 text-sm mt-1">
                Seu pedido será iniciado em breve
              </p>
            </div>
          )}
        </Card>

        {/* Itens do Pedido */}
        <Card className="p-6 mb-6">
          <h3 className="text-lg font-bold mb-4 text-gray-800">
            Itens do Pedido
          </h3>

          <div className="space-y-3">
            {pedido.itens?.map((item: any) => (
              <div
                key={item.id}
                className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {item.produto?.nome}
                  </p>
                  <p className="text-sm text-gray-600">
                    Quantidade: {item.quantidade}
                  </p>
                </div>
                <span className="font-bold text-purple-500">
                  R$ {(item.subtotalCentavos / 100).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t mt-4 pt-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="text-purple-500">
                R$ {(pedido.totalCentavos / 100).toFixed(2)}
              </span>
            </div>
          </div>
        </Card>

        {/* Timeline de Status */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4 text-gray-800">
            Progresso do Pedido
          </h3>

          <div className="space-y-4">
            {/* Pendente */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    ["pendente", "preparando", "pronto", "entregue"].includes(
                      pedido.status
                    )
                      ? "bg-yellow-500 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  1
                </div>
                <div className="w-0.5 h-12 bg-gray-300 mt-2"></div>
              </div>
              <div className="pt-1">
                <p className="font-semibold text-gray-800">Pedido Confirmado</p>
                <p className="text-sm text-gray-600">
                  {new Date(pedido.createdAt).toLocaleTimeString("pt-BR")}
                </p>
              </div>
            </div>

            {/* Preparando */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    ["preparando", "pronto", "entregue"].includes(pedido.status)
                      ? "bg-blue-500 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  2
                </div>
                <div className="w-0.5 h-12 bg-gray-300 mt-2"></div>
              </div>
              <div className="pt-1">
                <p className="font-semibold text-gray-800">Em Preparo</p>
                <p className="text-sm text-gray-600">
                  {pedido.status === "preparando"
                    ? "Iniciado agora"
                    : pedido.status === "pronto" || pedido.status === "entregue"
                    ? "Concluído"
                    : "Aguardando"}
                </p>
              </div>
            </div>

            {/* Pronto */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    ["pronto", "entregue"].includes(pedido.status)
                      ? "bg-green-500 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  3
                </div>
              </div>
              <div className="pt-1">
                <p className="font-semibold text-gray-800">Pronto para Retirada</p>
                <p className="text-sm text-gray-600">
                  {["pronto", "entregue"].includes(pedido.status)
                    ? pedido.prontoEm
                      ? new Date(pedido.prontoEm).toLocaleTimeString("pt-BR")
                      : "Concluído"
                    : "Aguardando"}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Informações Adicionais */}
        <Card className="p-6 mt-6 bg-blue-50 border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>💡 Dica:</strong> Esta página atualiza automaticamente a cada 2 segundos.
            Você também receberá uma notificação quando seu pedido estiver pronto!
          </p>
        </Card>
      </div>
    </div>
  );
}
