import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Edit2, Trash2, ArrowLeft } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";

interface FormData {
  nome: string;
  descricao: string;
  preco: string;
  imagem: string;
}

export default function AdminProdutos() {
  const [, navigate] = useLocation();
  const { user, isAuthenticated, loading } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    descricao: "",
    preco: "",
    imagem: "",
  });

  const { data: produtos, refetch } = trpc.produtos.listar.useQuery();
  const criarMutation = trpc.produtos.criar.useMutation({
    onSuccess: () => {
      refetch();
      resetForm();
    },
  });
  const editarMutation = trpc.produtos.editar.useMutation({
    onSuccess: () => {
      refetch();
      resetForm();
    },
  });
  const deletarMutation = trpc.produtos.deletar.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const resetForm = () => {
    setFormData({ nome: "", descricao: "", preco: "", imagem: "" });
    setShowForm(false);
    setEditandoId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome || !formData.preco) {
      alert("Nome e preço são obrigatórios");
      return;
    }

    try {
      if (editandoId) {
        await editarMutation.mutateAsync({
          id: editandoId,
          nome: formData.nome,
          descricao: formData.descricao || undefined,
          preco: parseFloat(formData.preco),
          imagem: formData.imagem || undefined,
        });
        alert("Produto atualizado com sucesso!");
      } else {
        await criarMutation.mutateAsync({
          nome: formData.nome,
          descricao: formData.descricao || undefined,
          preco: parseFloat(formData.preco),
          imagem: formData.imagem || undefined,
        });
        alert("Produto criado com sucesso!");
      }
    } catch (error) {
      alert("Erro: " + (error as any).message);
    }
  };

  const handleEditar = (produto: any) => {
    setFormData({
      nome: produto.nome,
      descricao: produto.descricao || "",
      preco: (produto.preco / 100).toString(),
      imagem: produto.imagem || "",
    });
    setEditandoId(produto.id);
    setShowForm(true);
  };

  const handleDeletar = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este produto?")) {
      try {
        await deletarMutation.mutateAsync({ id });
        alert("Produto deletado com sucesso!");
      } catch (error) {
        alert("Erro: " + (error as any).message);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Carregando...</p>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Acesso Restrito</h2>
          <p className="text-gray-600">
            Apenas administradores podem acessar esta página.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/")}
              variant="ghost"
              className="text-white hover:bg-green-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-3xl font-bold">🛒 Gerenciar Produtos</h1>
          </div>
          <Button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="bg-white text-green-600 hover:bg-gray-100"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Produto
          </Button>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto p-4">
        {/* Formulário */}
        {showForm && (
          <Card className="p-6 mb-6 bg-green-50 border-green-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              {editandoId ? "Editar Produto" : "Novo Produto"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nome do Produto *
                </label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) =>
                    setFormData({ ...formData, nome: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ex: Hambúrguer Clássico"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) =>
                    setFormData({ ...formData, descricao: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Ex: Pão, hambúrguer, alface, tomate..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preço (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.preco}
                    onChange={(e) =>
                      setFormData({ ...formData, preco: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="15.00"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    URL da Imagem
                  </label>
                  <input
                    type="url"
                    value={formData.imagem}
                    onChange={(e) =>
                      setFormData({ ...formData, imagem: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  disabled={criarMutation.isPending || editarMutation.isPending}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  {criarMutation.isPending || editarMutation.isPending
                    ? "Salvando..."
                    : editandoId
                    ? "Atualizar Produto"
                    : "Criar Produto"}
                </Button>
                <Button
                  type="button"
                  onClick={resetForm}
                  variant="outline"
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Lista de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                <h3 className="font-bold text-lg text-gray-800 mb-2">
                  {produto.nome}
                </h3>
                {produto.descricao && (
                  <p className="text-sm text-gray-600 mb-3">
                    {produto.descricao}
                  </p>
                )}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    R$ {(produto.preco / 100).toFixed(2)}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      produto.ativo
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {produto.ativo ? "Ativo" : "Inativo"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleEditar(produto)}
                    disabled={editarMutation.isPending}
                    size="sm"
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    <Edit2 className="w-4 h-4 mr-1" />
                    Editar
                  </Button>
                  <Button
                    onClick={() => handleDeletar(produto.id)}
                    disabled={deletarMutation.isPending}
                    size="sm"
                    variant="destructive"
                    className="flex-1"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Deletar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {produtos?.length === 0 && (
          <Card className="p-8 text-center bg-gray-50">
            <p className="text-gray-600 text-lg mb-4">
              Nenhum produto cadastrado
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeiro Produto
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
