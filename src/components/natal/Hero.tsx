import { useEffect, useRef } from 'react';
import { T, Reveal, G, Badge, CTAButton, Glow, Luzes, Neve } from './ui';
import { PRECO_PARCELA, PRAZO } from './oferta';

/**
 * Hero da promoção de Natal.
 *
 * O ângulo é a sazonalidade real de quem produz sob encomenda: dezembro é o
 * mês de maior volume do ano — lembrancinha de amigo secreto, caixa de
 * panetone, caneca, topo de bolo de ceia. E é exatamente no mês de maior
 * volume que o preço no chute cobra mais caro, porque o erro vai multiplicado
 * por todos os pedidos.
 *
 * Isso vende melhor do que "promoção de Natal porque é Natal": fala de uma
 * coisa que está acontecendo com ela nesta semana, não de uma data no
 * calendário.
 *
 * A VSL é o mesmo player das outras páginas, inclusive repassando a query
 * string — é assim que o ConverteAI recebe as UTMs.
 */
const Hero = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const src = 'https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js';
    if (!document.querySelector(`script[src="${src}"]`)) {
      const s = document.createElement('script');
      s.src = src; s.async = true;
      document.head.appendChild(s);
    }
    if (iframeRef.current) {
      iframeRef.current.src =
        `https://scripts.converteai.net/f04f0c1f-d8c5-4ccf-aa51-6f81483a882e/players/696bebcc521058214ca6e141/v4/embed.html${window.location.search || '?'}&vl=${encodeURIComponent(window.location.href)}`;
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-nt-pinho">
      <Neve />
      <Glow x="76%" y="18%" size={900} opacity={0.22} />
      <Glow x="12%" y="66%" size={640} opacity={0.12} />
      {/* O pisca-pisca fica pendurado na borda de cima; o pt-[70px] abaixo é
          o que impede a navegação de subir por baixo do fio. */}
      <Luzes />

      <div className="relative max-w-nt-container mx-auto px-5 lg:px-8 pt-[70px] pb-16 lg:pb-24">
        <nav className="flex items-center justify-between h-[62px] rounded-full border border-nt-ouro/20 bg-nt-ouro/[0.04] backdrop-blur-md px-5 lg:px-6">
          <span className="font-nt font-extrabold text-[18px] text-white">PreciArte</span>
          <CTAButton href="#planos" tone="dark" external={false} trackId="black1-nav" className="!h-[40px] !px-5 !text-[13px]">
            Ver a oferta
          </CTAButton>
        </nav>

        <div className="text-center max-w-[760px] mx-auto mt-11 lg:mt-20">
          <Reveal>
            <Badge icon="solar:gift-bold">Promoção de Natal</Badge>
          </Reveal>

          <Reveal delay={90}>
            <h1 className={`${T.h1} text-white mt-6`}>
              Dezembro é o mês que você mais vende.{' '}
              <G>E o que você menos sabe quanto sobrou.</G>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className={`${T.body} text-white/70 mt-6 max-w-[56ch] mx-auto`}>
              Lembrancinha de amigo secreto, caixa de panetone, caneca, topo de bolo da ceia.
              É o mês de maior volume do ano — e é justamente nele que o preço chutado cobra
              mais caro, porque o erro vai multiplicado por todos os pedidos.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-8">
              <CTAButton
                href="#planos"
                tone="dark" size="lg" external={false}
                trackId="black1-hero" className="w-full sm:w-auto"
              >
                Quero começar o ano certo
              </CTAButton>
              <p className={`${T.small} text-nt-ourolight mt-4`}>
                {PRECO_PARCELA} por mês · promoção até {PRAZO}
              </p>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <div className="relative mt-9 rounded-[20px] overflow-hidden border border-nt-linha bg-nt-musgo aspect-video">
              <iframe
                ref={iframeRef}
                title="PreciArte"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
