import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Download } from "lucide-react";

export default function QRCodePage() {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [cardapioUrl, setCardapioUrl] = useState("");

  useEffect(() => {
    // Construir URL do cardápio
    const baseUrl = window.location.origin;
    const url = `${baseUrl}/cardapio`;
    setCardapioUrl(url);

    // Gerar QR code usando API pública
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
    setQrCodeUrl(qrApiUrl);
  }, []);

  const copiarUrl = () => {
    navigator.clipboard.writeText(cardapioUrl);
    alert("URL copiada para a área de transferência!");
  };

  const baixarQRCode = () => {
    const link = document.createElement("a");
    link.href = qrCodeUrl;
    link.download = "qr-code-cardapio.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            QR Code do Cardápio
          </h1>
          <p className="text-gray-600">
            Compartilhe este QR code com seus clientes para acessar o cardápio
          </p>
        </div>

        {/* QR Code Card */}
        <Card className="p-8 mb-6 text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Escaneie para acessar o cardápio
          </h2>

          {qrCodeUrl && (
            <div className="flex justify-center mb-6">
              <img
                src={qrCodeUrl}
                alt="QR Code do Cardápio"
                className="border-4 border-indigo-500 rounded-lg shadow-lg"
              />
            </div>
          )}

          <div className="space-y-3">
            <Button
              onClick={baixarQRCode}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar QR Code
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">ou</span>
              </div>
            </div>

            <Button
              onClick={copiarUrl}
              variant="outline"
              className="w-full"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copiar Link do Cardápio
            </Button>
          </div>
        </Card>

        {/* URL Display */}
        <Card className="p-6 bg-gray-50">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Link do Cardápio:
          </h3>
          <div className="bg-white p-3 rounded border border-gray-300 break-all text-sm text-gray-600 font-mono">
            {cardapioUrl}
          </div>
        </Card>

        {/* Instruções */}
        <Card className="p-6 mt-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3">
            💡 Como usar:
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
            <li>Imprima o QR code e coloque em um local visível</li>
            <li>Clientes escaneiam o QR code com o celular</li>
            <li>Acessam o cardápio e fazem o pedido</li>
            <li>Você recebe o pedido no painel do preparador</li>
            <li>Após pronto, o cliente recebe notificação</li>
          </ol>
        </Card>

        {/* Dicas de Impressão */}
        <Card className="p-6 mt-4 bg-green-50 border-green-200">
          <h3 className="font-semibold text-green-900 mb-3">
            🖨️ Dicas de Impressão:
          </h3>
          <ul className="list-disc list-inside space-y-2 text-sm text-green-800">
            <li>Use papel de boa qualidade para melhor leitura</li>
            <li>Tamanho recomendado: 10cm x 10cm ou maior</li>
            <li>Certifique-se de que o código está bem legível</li>
            <li>Coloque em local de fácil acesso para clientes</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
