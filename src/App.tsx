import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { persistUtmsFromUrl, persistAllParamsFromUrl } from "@/lib/checkout";

/**
 * Cada pagina num pedaco proprio.
 *
 * Antes era um pacote so com as dezoito paginas: quem abria a /black1
 * baixava e processava tambem a /mae, o quiz, as LP1 a LP7 e a /trial —
 * 901 KB de JavaScript para usar uma fracao disso. Num celular em 4G, e
 * esse processamento que segura a primeira pintura.
 *
 * Com lazy() o navegador baixa so a rota pedida. O preco e um pedido a
 * mais por rota, que e barato perto do que se deixa de baixar.
 */
const Index = lazy(() => import("./pages/Index"));
const LP1 = lazy(() => import("./pages/LP1"));
const FAQ = lazy(() => import("./pages/FAQ"));
const LP2 = lazy(() => import("./pages/LP2"));
const LP3 = lazy(() => import("./pages/LP3"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Tiktok = lazy(() => import("./pages/Tiktok"));
const LP4 = lazy(() => import("./pages/LP4"));
const LP5 = lazy(() => import("./pages/LP5"));
const LP6 = lazy(() => import("./pages/LP6"));
const LP7 = lazy(() => import("./pages/LP7"));
const Mae = lazy(() => import("./pages/Mae"));
const Trial = lazy(() => import("./pages/Trial"));
const Black = lazy(() => import("./pages/Black"));
const Black1 = lazy(() => import("./pages/Black1"));
const Apresentacao = lazy(() => import("./pages/Apresentacao"));
const Obrigado = lazy(() => import("./pages/Obrigado"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    persistUtmsFromUrl();
    persistAllParamsFromUrl();
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/*
          Sem tela de carregando: o fallback aparece por um instante entre o
          pacote principal e o da rota, e piscar um spinner nesse intervalo
          chama mais atencao para a espera do que o proprio branco.
        */}
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/lp1" element={<LP1 />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/lp2" element={<LP2 />} />
          <Route path="/lp3" element={<LP3 />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/tiktok" element={<Tiktok />} />
          <Route path="/lp4" element={<LP4 />} />
          <Route path="/lp5" element={<LP5 />} />
          <Route path="/lp6" element={<LP6 />} />
          <Route path="/lp7" element={<LP7 />} />
          <Route path="/mae" element={<Mae />} />
          <Route path="/trial" element={<Trial />} />
          <Route path="/black" element={<Black />} />
          <Route path="/black1" element={<Black1 />} />
          <Route path="/apresentacao" element={<Apresentacao />} />
          <Route path="/obrigado" element={<Obrigado />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
