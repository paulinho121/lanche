import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ClienteCardapio from "./pages/ClienteCardapio";
import ConfirmacaoPedido from "./pages/ConfirmacaoPedido";
import Pagamento from "./pages/Pagamento";
import StatusPedido from "./pages/StatusPedido";
import PreparadorDashboard from "./pages/PreparadorDashboard";
import QRCodePage from "./pages/QRCodePage";
import AdminProdutos from "./pages/AdminProdutos";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cardapio" component={ClienteCardapio} />
      <Route path="/confirmacao" component={ConfirmacaoPedido} />
      <Route path="/pagamento" component={Pagamento} />
      <Route path="/status" component={StatusPedido} />
      <Route path="/preparador" component={PreparadorDashboard} />
      <Route path="/qrcode" component={QRCodePage} />
      <Route path="/admin/produtos" component={AdminProdutos} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
