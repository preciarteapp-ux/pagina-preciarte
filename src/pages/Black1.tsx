import Hero from '@/components/natal/Hero';
import Beneficios from '@/components/natal/Beneficios';
import Sistema from '@/components/natal/Sistema';
import Precos from '@/components/natal/Precos';
import Depoimentos from '@/components/natal/Depoimentos';
import Faq from '@/components/natal/Faq';
import CtaFaixa from '@/components/natal/CtaFaixa';
import Footer from '@/components/natal/Footer';
import BotaoWhats from '@/components/natal/BotaoWhats';
import BarraFixa from '@/components/natal/BarraFixa';
import { Fita } from '@/components/natal/ui';

/**
 * /black1 — promoção de Natal.
 *
 * A rota continua /black1 de propósito: é o endereço que já está em anúncio,
 * em link de vendedora e no histórico do pixel. Trocar o caminho para /natal
 * quebraria tudo isso para ganhar um nome mais bonito.
 *
 * O que mudou em 07/12/2026 foi a roupa: a página saiu do Esquenta Black
 * Friday e virou Natal. A estrutura é a mesma, e os componentes vieram para
 * `components/natal/` como cópia — `components/black/secoes1/` continua
 * servindo a /black, que segue em Black Friday, e editar lá mudaria as duas.
 *
 * Como na /black, sem SEOHead, e o WhatsApp é o BotaoWhats próprio — os
 * motivos estão documentados em src/pages/Black.tsx.
 */
const Black1 = () => (
  <div className="min-h-screen font-ntbody bg-nt-pinho text-white">
    {/* Fita de bengala doce fechando o topo e o pé da página. */}
    <Fita />
    <main>
      <Hero />
      <Beneficios />
      {/* As telas reais vêm depois do "o que muda": primeiro o problema que
          ela reconhece, só então a prova de que o sistema resolve. */}
      <Sistema />
      <Precos />
      <Depoimentos />
      <Faq />
      <CtaFaixa />
    </main>
    <Footer />
    <Fita />
    <BotaoWhats trackId="black1-whatsapp" />
    <BarraFixa />
  </div>
);

export default Black1;
