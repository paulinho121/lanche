import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Clock, ChefHat, AlertCircle } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

export default function PreparadorDashboard() {
  const { user, isAuthenticated, loading } = useAuth();
  const [filtroStatus, setFiltroStatus] = useState<"pendente" | "preparando" | "pronto">("pendente");

  const { data: pedidosPendentes, refetch: refetchPendentes } = trpc.pedidos.listarAtivos.useQuery(
    undefined,
    { refetchInterval: 3000 } // Atualizar a cada 3 segundos
  );

  const { data: pedidosEmPreparo, refetch: refetchEmPreparo } = trpc.pedidos.listarEmPreparo.useQuery(
    undefined,
    { refetchInterval: 3000 }
  );

  const { data: pedidosProntos, refetch: refetchProntos } = trpc.pedidos.listarProntos.useQuery(
    undefined,
    { refetchInterval: 5000 }
  );

  const atualizarStatusMutation = trpc.pedidos.atualizarStatus.useMutation({
    onSuccess: () => {
      refetchPendentes();
      refetchEmPreparo();
      refetchProntos();
    },
  });

  const iniciarPreparo = async (pedidoId: number) => {
    try {
      await atualizarStatusMutation.mutateAsync({
        pedidoId,
        status: "preparando",
      });
    } catch (error) {
      alert("Erro ao iniciar preparo: " + (error as any).message);
    }
  };

  const marcarPronto = async (pedidoId: number) => {
    try {
      await atualizarStatusMutation.mutateAsync({
        pedidoId,
        status: "pronto",
      });
    } catch (error) {
      alert("Erro ao marcar como pronto: " + (error as any).message);
    }
  };

  const marcarEntregue = async (pedidoId: number) => {
    try {
      await atualizarStatusMutation.mutateAsync({
        pedidoId,
        status: "entregue",
      });
    } catch (error) {
      alert("Erro ao marcar como entregue: " + (error as any).message);
    }
  };

  // Verificar autenticação
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Carregando...</p>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "preparador") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Acesso Restrito</h2>
          <p className="text-gray-600">
            Apenas preparadores podem acessar este painel.
          </p>
        </Card>
      </div>
    );
  }

  const pedidosAtivos = filtroStatus === "pendente" ? pedidosPendentes : 
                        filtroStatus === "preparando" ? pedidosEmPreparo : 
                        pedidosProntos;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      {/* Header */}
      <div className="bg-red-600 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">👨‍🍳 Painel do Preparador</h1>
          <p className="text-red-100">Gerenciamento de pedidos</p>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto p-4">
        {/* Abas de Status */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <Button
            onClick={() => setFiltroStatus("pendente")}
            className={`${
              filtroStatus === "pendente"
                ? "bg-yellow-500 hover:bg-yellow-600 text-white"
                : "bg-gray-200 hover:bg-gray-300 text-gray-800"
            }`}
          >
            <Clock className="w-4 h-4 mr-2" />
            Pendentes ({pedidosPendentes?.length || 0})
          </Button>
          <Button
            onClick={() => setFiltroStatus("preparando")}
            className={`${
              filtroStatus === "preparando"
                ? "bg-blue-500 hover:bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300 text-gray-800"
            }`}
          >
            <ChefHat className="w-4 h-4 mr-2" />
            Em Preparo ({pedidosEmPreparo?.length || 0})
          </Button>
          <Button
            onClick={() => setFiltroStatus("pronto")}
            className={`${
              filtroStatus === "pronto"
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-gray-200 hover:bg-gray-300 text-gray-800"
            }`}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Prontos ({pedidosProntos?.length || 0})
          </Button>
        </div>

        {/* Lista de Pedidos */}
        {pedidosAtivos && pedidosAtivos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pedidosAtivos.map((pedido: any) => (
              <Card
                key={pedido.id}
                className={`p-6 border-l-4 ${
                  filtroStatus === "pendente"
                    ? "border-l-yellow-500 bg-yellow-50"
                    : filtroStatus === "preparando"
                    ? "border-l-blue-500 bg-blue-50"
                    : "border-l-green-500 bg-green-50"
                }`}
              >
                {/* Número do Pedido */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800">
                      #{pedido.numeroPedido}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      {new Date(pedido.createdAt).toLocaleTimeString("pt-BR")}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      filtroStatus === "pendente"
                        ? "bg-yellow-200 text-yellow-800"
                        : filtroStatus === "preparando"
                        ? "bg-blue-200 text-blue-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    {filtroStatus === "pendente"
                      ? "Pendente"
                      : filtroStatus === "preparando"
                      ? "Preparando"
                      : "Pronto"}
                  </div>
                </div>

                {/* Itens do Pedido */}
                <div className="mb-4 pb-4 border-b border-gray-300">
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    Itens:
                  </p>
                  <div className="space-y-2">
                    {pedido.itens?.map((item: any) => (
                      <div
                        key={item.id}
                        className="flex justify-between text-sm bg-white p-2 rounded"
                      >
                        <span className="font-semibold">
                          {item.produto?.nome}
                        </span>
                        <span className="text-gray-600">
                          x{item.quantidade}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="mb-4 pb-4 border-b border-gray-300">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-700">Total:</span>
                    <span className="font-bold text-lg text-gray-800">
                      R$ {(pedido.totalCentavos / 100).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="space-y-2">
                  {filtroStatus === "pendente" && (
                    <Button
                      onClick={() => iniciarPreparo(pedido.id)}
                      disabled={atualizarStatusMutation.isPending}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      {atualizarStatusMutation.isPending
                        ? "Processando..."
                        : "Iniciar Preparo"}
                    </Button>
                  )}

                  {filtroStatus === "preparando" && (
                    <Button
                      onClick={() => marcarPronto(pedido.id)}
                      disabled={atualizarStatusMutation.isPending}
                      className="w-full bg-green-500 hover:bg-green-600 text-white"
                    >
                      {atualizarStatusMutation.isPending
                        ? "Processando..."
                        : "Marcar como Pronto"}
                    </Button>
                  )}

                  {filtroStatus === "pronto" && (
                    <Button
                      onClick={() => marcarEntregue(pedido.id)}
                      disabled={atualizarStatusMutation.isPending}
                      className="w-full bg-gray-500 hover:bg-gray-600 text-white"
                    >
                      {atualizarStatusMutation.isPending
                        ? "Processando..."
                        : "Marcar como Entregue"}
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center bg-gray-50">
            <p className="text-gray-600 text-lg">
              {filtroStatus === "pendente"
                ? "Nenhum pedido pendente"
                : filtroStatus === "preparando"
                ? "Nenhum pedido em preparo"
                : "Nenhum pedido pronto"}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
