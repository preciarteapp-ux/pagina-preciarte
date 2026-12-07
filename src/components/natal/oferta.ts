import { CHECKOUT_MENSAL_PROPRIO } from '@/lib/checkout';

/**
 * Os números da promoção de Natal (/black1).
 *
 * Cópia própria, separada de `components/black/oferta.ts`, de propósito: a
 * /black continua sendo Black Friday e as duas páginas vão mudar de preço em
 * épocas diferentes. Uma constante compartilhada faria a troca de uma arrastar
 * a outra sem ninguém perceber.
 *
 * O preço NÃO mudou na virada para o Natal: é o mesmo R$ 117,90 que a campanha
 * anterior vendia — decisão do Douglas em 07/12/2026. Muda a roupa e o prazo.
 *
 * ATENÇÃO AO 12x
 * O R$ 12,56 veio da oferta da OnProfit (off=ewuHKU), não do checkout próprio.
 * Na tabela `planos` o `plano-anual-black-friday` está hoje com 3% ao mês, o
 * que daria R$ 11,84 — os dois números não batem. Enquanto o botão do anual
 * apontar para a OnProfit, quem manda é o painel dela; se um dia o anual vier
 * para o checkout próprio, este arquivo precisa ser refeito junto.
 */

export const CHECKOUT = 'https://pay.onprofit.com.br/CUTCm7GF?off=ewuHKU';

/** O número que lidera a página. */
export const PRECO_PARCELA = 'R$ 12,56';
export const PARCELAS = 12;

/** Secundário: sai mais barato ainda, mas assusta mais no primeiro olhar. */
export const PRECO_VISTA = 'R$ 117,90';

/** Âncora mês a mês — é o que a pessoa paga hoje no plano mensal. */
export const PRECO_ANCORA_MES = 'R$ 39,90';
export const PRECO_ANCORA_ANO = 'R$ 478,80';

/** 12 × 39,90 = 478,80 contra 12 × 12,56 = 150,72. */
export const ECONOMIA = 'R$ 328,08';
export const DESCONTO = '69%';

/**
 * Até quando a promoção vale.
 *
 * Data real, dada pelo Douglas — não é contador inventado nem "últimas vagas".
 * Quando o dia 25 passar, esta página passa a prometer o que não cumpre: ou
 * troca a data, ou tira a linha de prazo.
 */
export const PRAZO = '25 de dezembro';

/* ── Plano mensal ────────────────────────────────────────────────
   Mesmo checkout próprio que todas as outras landings usam. A campanha
   de Natal tem oferta só para o anual; o mensal segue no preço de tabela. */
export const CHECKOUT_MENSAL = CHECKOUT_MENSAL_PROPRIO;
export const PRECO_MENSAL = 'R$ 39,90';

export const destinoCta = (): string => CHECKOUT || '#planos';
export const ehCheckout = (): boolean => Boolean(CHECKOUT);
