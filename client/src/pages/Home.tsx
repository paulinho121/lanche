import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Users, QrCode, LogOut, Plus } from "lucide-react";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">🍔 Lanche App</h1>
          {isAuthenticated && (
            <div className="flex items-center gap-4">
              <span className="text-sm">Olá, {user?.name || "Usuário"}</span>
              <Button
                onClick={() => logout()}
                variant="ghost"
                className="text-white hover:bg-orange-600"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-7xl mx-auto p-4">
        {/* Seção Hero */}
        <div className="text-center py-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Sistema de Pedidos de Lanches
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Gerencie seu negócio de lanches com facilidade
          </p>
        </div>

        {/* Cards de Funcionalidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Cliente */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-orange-100 rounded-full p-4">
                <ShoppingCart className="w-8 h-8 text-orange-500" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 text-center mb-3">
              Cliente
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Acesse o cardápio, faça seu pedido e acompanhe em tempo real
            </p>
            <Link href="/cardapio">
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                Ir para Cardápio
              </Button>
            </Link>
          </Card>

          {/* Preparador */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-red-100 rounded-full p-4">
                <Users className="w-8 h-8 text-red-500" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 text-center mb-3">
              Preparador
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Gerencie os pedidos e atualize o status de preparo
            </p>
            {isAuthenticated && user?.role === "preparador" ? (
              <Link href="/preparador">
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Ir para Dashboard
                </Button>
              </Link>
            ) : (
              <Button
                onClick={() => window.location.href = getLoginUrl()}
                className="w-full bg-red-500 hover:bg-red-600 text-white"
              >
                Fazer Login
              </Button>
            )}
          </Card>

          {/* QR Code */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 rounded-full p-4">
                <QrCode className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 text-center mb-3">
              QR Code
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Gere e baixe o QR code para compartilhar com clientes
            </p>
            {isAuthenticated && user?.role === "admin" ? (
              <Link href="/qrcode">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  Gerar QR Code
                </Button>
              </Link>
            ) : (
              <Button
                onClick={() => window.location.href = getLoginUrl()}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              >
                Fazer Login
              </Button>
            )}
          </Card>

          {/* Gerenciar Produtos */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-purple-100 rounded-full p-4">
                <Plus className="w-8 h-8 text-purple-500" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 text-center mb-3">
              Produtos
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Adicione, edite ou remova produtos do cardápio
            </p>
            {isAuthenticated && user?.role === "admin" ? (
              <Link href="/admin/produtos">
                <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                  Gerenciar Produtos
                </Button>
              </Link>
            ) : (
              <Button
                onClick={() => window.location.href = getLoginUrl()}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white"
              >
                Fazer Login
              </Button>
            )}
          </Card>
        </div>

        {/* Seção de Informações */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="p-8 bg-blue-50 border-blue-200">
            <h3 className="text-xl font-bold text-blue-900 mb-4">
              ✨ Para Clientes
            </h3>
            <ul className="space-y-3 text-blue-800">
              <li className="flex items-start gap-3">
                <span className="text-lg">📱</span>
                <span>Escaneie o QR code ou acesse o cardápio</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">🛒</span>
                <span>Escolha seus lanches favoritos</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">💳</span>
                <span>Escolha o método de pagamento</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">📍</span>
                <span>Acompanhe seu pedido em tempo real</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 bg-green-50 border-green-200">
            <h3 className="text-xl font-bold text-green-900 mb-4">
              👨‍🍳 Para Preparadores
            </h3>
            <ul className="space-y-3 text-green-800">
              <li className="flex items-start gap-3">
                <span className="text-lg">📋</span>
                <span>Receba pedidos em tempo real</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">⏱️</span>
                <span>Organize por prioridade</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✅</span>
                <span>Marque como pronto quando terminar</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">🔔</span>
                <span>Cliente recebe notificação automática</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-600">
            Lanche App © 2024 - Sistema de Gerenciamento de Pedidos
          </p>
        </div>
      </div>
    </div>
  );
}
