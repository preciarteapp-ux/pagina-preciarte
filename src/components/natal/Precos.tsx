import { Icon } from '@iconify/react';
import { buildCheckoutUrl, buildAssinarUrl } from '@/lib/checkout';
import { T, Reveal, Badge, CTAButton, Glow, Neve } from './ui';
import {
  PRECO_VISTA, PRECO_PARCELA, PARCELAS, PRECO_MENSAL,
  ECONOMIA, DESCONTO, CHECKOUT_MENSAL, PRAZO, destinoCta, ehCheckout,
} from './oferta';

/**
 * Preço — dois planos, com o anual em destaque.
 *
 * Não repito a âncora riscada dentro do card anual: com o mensal ao
 * lado, a comparação já está na tela. Riscar um preço que está sendo
 * vendido na coluna vizinha confunde.
 *
 * O desconto aparece só aqui. Repetir no hero, na barra e no rodapé é
 * o que faz página de oferta parecer infoproduto.
 */
const ANUAL = [
  'As treze áreas do sistema, sem função bloqueada',
  'Catálogo público, pedidos, financeiro e estoque',
  // Nao cita Edicao IA nem IA Assistente: as duas sairam do ar em 02/12/2026
  // (commit 2743e2e do app, rotas redirecionando). Vender funcao que a pessoa
  // nao vai achar quando entrar e pior do que ter um item a menos na lista.
  'Proposta em PDF com a sua logo e a sua chave PIX',
  'Suporte prioritário por WhatsApp',
  'Doze meses garantidos no preço de Natal',
];

const MENSAL = [
  'As treze áreas do sistema',
  'Catálogo público, pedidos e financeiro',
  'Suporte por WhatsApp',
  'Sem fidelidade, cancele quando quiser',
];

const Precos = () => (
  <section id="planos" className="relative overflow-hidden bg-nt-pinho pt-[72px] lg:pt-[120px] pb-[72px] lg:pb-[120px]">
    <Neve />
    <Glow x="50%" y="30%" size={900} opacity={0.24} />

    <div className="relative max-w-nt-narrow mx-auto px-5 lg:px-8">
      <Reveal className="text-center">
        <Badge icon="solar:gift-bold">Promoção de Natal</Badge>
        <h2 className={`${T.h2} text-white mt-6 max-w-[17ch] mx-auto`}>
          Uma encomenda de Natal paga o ano inteiro.
        </h2>
        <p className={`${T.small} text-nt-ourolight mt-4`}>
          Esta oferta vale até {PRAZO}.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-5 mt-12 items-start">
        {/* ANUAL primeiro no mobile: em coluna única ele é o que importa */}
        <Reveal delay={90} className="order-1 md:order-2">
          <div className="relative rounded-[28px] bg-nt-abeto border border-nt-ouro/30 p-7 lg:p-9 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 w-[320px] h-[320px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(212,175,55,.22) 0%, transparent 70%)' }}
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 h-[30px] px-4 rounded-full bg-gradient-to-r from-nt-ouro to-nt-ourolight text-nt-pinho">
                <Icon icon="solar:gift-bold" width={13} />
                <span className={T.cap}>{DESCONTO} de desconto</span>
              </span>

              <h3 className={`${T.h3} text-white mt-5`}>Plano Anual</h3>

              <p className="font-nt font-extrabold text-[52px] lg:text-[64px] tracking-[-0.04em] text-nt-ourolight mt-3 leading-none">
                {PRECO_PARCELA}
                <span className="font-nt font-bold text-[24px] lg:text-[28px] text-white/70">/mês</span>
              </p>
              <p className={`${T.small} text-white/65 mt-3`}>
                em {PARCELAS}x · ou <strong className="font-bold text-white/85">{PRECO_VISTA} à vista</strong>
              </p>

              <p className={`${T.body} text-nt-ourolight mt-5`}>
                Você economiza <strong className="font-bold">{ECONOMIA}</strong> no ano.
              </p>

              <ul className="mt-7 space-y-3">
                {ANUAL.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <Icon icon="solar:check-circle-bold" width={19} className="text-nt-ouro shrink-0 mt-[3px]" />
                    <span className={`${T.small} text-white/80`}>{it}</span>
                  </li>
                ))}
              </ul>

              <CTAButton
                href={ehCheckout() ? buildCheckoutUrl(destinoCta()) : '#planos'}
                tone="dark" size="lg" external={ehCheckout()}
                trackId="black1-precos" className="w-full mt-8"
              >
                Pegar a oferta de Natal
              </CTAButton>
            </div>
          </div>
        </Reveal>

        {/* MENSAL — preço de tabela, sem desconto de campanha */}
        <Reveal delay={150} className="order-2 md:order-1">
          <div className="rounded-[28px] bg-nt-musgo border border-nt-linha p-7 lg:p-9">
            <h3 className={`${T.h3} text-white`}>Plano Mensal</h3>
            <p className={`${T.small} text-white/60 mt-1`}>Sem compromisso de prazo</p>

            <p className="font-nt font-extrabold text-[44px] lg:text-[52px] tracking-[-0.03em] text-white mt-5 leading-none">
              {PRECO_MENSAL}
              <span className="font-nt font-bold text-[22px] lg:text-[26px] text-white/60">/mês</span>
            </p>
            <p className={`${T.small} text-white/60 mt-3`}>
              Preço de tabela — a campanha não mexe no mensal
            </p>

            <ul className="mt-7 space-y-3">
              {MENSAL.map((it) => (
                <li key={it} className="flex items-start gap-3">
                  <Icon icon="solar:check-circle-outline" width={19} className="text-white/45 shrink-0 mt-[3px]" />
                  <span className={`${T.small} text-white/70`}>{it}</span>
                </li>
              ))}
            </ul>

            <CTAButton
              href={buildAssinarUrl(CHECKOUT_MENSAL)}
              size="lg"
              trackId="black1-precos-mensal"
              className="w-full mt-8 !bg-transparent !text-white border border-white/25 hover:!bg-white/[0.06]"
            >
              Assinar mensal
            </CTAButton>
          </div>
        </Reveal>
      </div>

      <Reveal delay={200}>
        <p className={`${T.small} text-white/60 text-center mt-8`}>
          Acesso liberado na hora, com o e-mail que você usar no pagamento.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Precos;
