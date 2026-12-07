import { T, Reveal, G, CTAButton, Glow } from './ui';

const CtaFaixa = () => (
  <section className="bg-nt-neve pb-[72px] lg:pb-[120px]">
    <div className="max-w-nt-narrow mx-auto px-5 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-nt-pinho px-7 py-12 lg:px-16 lg:py-20 text-center">
          <Glow x="50%" y="40%" size={760} opacity={0.28} />
          <div className="relative">
            <h2 className={`${T.h2} text-white max-w-[18ch] mx-auto`}>
              O ano que vem começa em três semanas. <G>Ele pode começar com o preço certo.</G>
            </h2>
            <p className={`${T.body} text-white/65 mt-5 max-w-[48ch] mx-auto`}>
              Entre uma encomenda e outra, uma tarde para cadastrar os seus principais
              produtos. Depois disso cada orçamento sai em dois minutos, e nenhum preço
              novo nasce errado pelos próximos doze meses.
            </p>
            <div className="mt-8">
              <CTAButton
                href="#planos"
                tone="dark" size="lg" external={false}
                trackId="black1-cta-final" className="w-full sm:w-auto"
              >
                Quero começar o ano com o preço certo
              </CTAButton>
            </div>
            <p className={`${T.small} text-white/55 mt-5`}>
              Anual ou mensal. Sem fidelidade no mensal.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CtaFaixa;
