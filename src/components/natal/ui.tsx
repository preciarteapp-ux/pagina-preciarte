import { useEffect, useRef, useState, ReactNode } from 'react';
import { Icon } from '@iconify/react';

/* ────────────────────────────────────────────────────────────
   NT — componentes da promoção de Natal (/black1)

   Mesma arquitetura da Black Friday — o ritmo escuro → claro →
   escuro já estava medido e aprovado, e trocar a estrutura junto
   com a roupa misturaria duas mudanças num teste só. O que muda
   é a paleta (verde-pinheiro, dourado quente, vermelho) e a
   decoração: pisca-pisca, neve e fita.

   Cópia própria da pasta black/ de propósito: as duas páginas
   vão divergir, e editar a de lá mudaria a /black junto.

   Tipografia: Sora + DM Sans  ·  Ícones: Iconify solar

   DUAS ARMADILHAS DE COR, as mesmas de sempre
   · `nt-ouro` reprova sobre `nt-neve` (1,7:1). No claro o dourado
     legível é o `nt-bronze`.
   · `nt-vermelho` não aceita rótulo branco (4,4:1). Quem aceita é
     o `nt-rubi` (7,6:1). Botão dourado leva rótulo `nt-pinho`.
   ──────────────────────────────────────────────────────────── */

export const T = {
  // Sora nos titulos (700/800, que e o que esta carregado) e DM Sans no
  // corpo. Sora nao tem 400 na tag do index.html, entao nada de font-light.
  h1: 'font-nt font-extrabold text-[38px] lg:text-[62px] tracking-[-0.03em] leading-[1.06]',
  h2: 'font-nt font-bold text-[29px] lg:text-[46px] tracking-[-0.025em] leading-[1.12]',
  h3: 'font-nt font-bold text-[20px] lg:text-[26px] tracking-[-0.015em] leading-[1.25]',
  body: 'font-ntbody font-normal text-[16px] lg:text-[18px] leading-[1.65]',
  small: 'font-ntbody font-normal text-[14px] lg:text-[15px] leading-[1.6]',
  chip: 'font-ntbody font-medium text-[13px] lg:text-[14px]',
  // 12px e nao 11: em caixa alta e com tracking, 11px no celular ja e
  // leitura forcada, e estes rotulos carregam o desconto e a secao.
  cap: 'font-nt font-bold text-[12px] tracking-[0.14em] uppercase',
};

/* ── Reveal com stagger ───────────────────────────────────── */
export function Reveal({
  children, delay = 0, className = '', as: Tag = 'div',
}: { children: ReactNode; delay?: number; className?: string; as?: any }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setOn(true), delay); io.unobserve(el); }
    }, { threshold: 0.12, rootMargin: '0px 0px -70px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag
      ref={ref as any}
      className={`transition-[opacity,transform] duration-[700ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
        on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ── Texto com o gradiente da marca ───────────────────────── */
export function G({ children }: { children: ReactNode }) {
  return <span className="nt-grad-text">{children}</span>;
}

/* ── Badge de seção (pílula com ponto ou ícone) ───────────── */
export function Badge({
  children, icon, tone = 'dark', className = '',
}: { children: ReactNode; icon?: string; tone?: 'dark' | 'light' | 'grad'; className?: string }) {
  const skin = {
    dark: 'border-nt-ouro/30 bg-nt-ouro/[0.10] text-nt-ourolight',
    light: 'border-nt-tinta/10 bg-white text-nt-tinta',
    grad: 'border-transparent bg-gradient-to-r from-nt-ouro to-nt-ourolight text-nt-pinho',
  }[tone];
  return (
    <span className={`inline-flex items-center gap-2 min-h-[34px] py-[7px] px-[16px] rounded-full border text-center ${skin} ${T.cap} ${className}`}>
      {icon ? <Icon icon={icon} width={14} /> : <span className="w-[6px] h-[6px] rounded-full bg-nt-ouro" />}
      {children}
    </span>
  );
}

/* ── Chip de checagem, usado nas listas da seção creme ────── */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-[10px] py-[9px] pl-[9px] pr-[16px] rounded-full bg-nt-chip border border-nt-tinta/[0.07] text-nt-tinta ${T.chip}`}>
      <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-gradient-to-br from-nt-ouro to-nt-ourolight text-nt-pinho shrink-0">
        <Icon icon="solar:check-circle-bold" width={14} />
      </span>
      {children}
    </span>
  );
}

/* ── CTA ──────────────────────────────────────────────────── */
type BtnProps = {
  children: ReactNode; href: string; tone?: 'light' | 'dark';
  className?: string; trackId?: string; external?: boolean; size?: 'md' | 'lg';
};

export function CTAButton({
  children, href, tone = 'light', className = '', trackId, external = true, size = 'md',
}: BtnProps) {
  // o rotulo do botao dourado e SEMPRE escuro: branco sobre #D4AF37 da
  // 2,1:1 e reprova; com o ink da 9,4:1.
  const skin = tone === 'dark'
    ? 'bg-nt-ouro text-nt-pinho hover:bg-nt-ourolight'
    : 'bg-nt-tinta text-white hover:bg-nt-tinta/90';
  const sizes = size === 'lg'
    ? 'h-[56px] lg:h-[60px] px-[30px] lg:px-[38px] text-[15px] lg:text-[16px]'
    : 'h-[50px] lg:h-[54px] px-[26px] lg:px-[32px] text-[14px] lg:text-[15px]';
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      data-track-id={trackId}
      data-track-type={trackId ? 'checkout' : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-nt font-bold
        transition-all duration-[260ms] active:scale-[0.98] hover:-translate-y-[2px]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-nt-ouro
        ${skin} ${sizes} ${className}`}
    >
      {children}
      <Icon icon="solar:arrow-right-linear" width={17} />
    </a>
  );
}

/* ── Brilho radial de fundo das seções escuras ────────────── */
export function Glow({
  x = '50%', y = '30%', size = 900, opacity = 0.5,
}: { x?: string; y?: string; size?: number; opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute nt-brilho"
      style={{
        left: x, top: y, width: size, height: size, transform: 'translate(-50%, -50%)',
        background: `radial-gradient(circle, rgba(227,179,65,${opacity}) 0%, rgba(240,206,116,${opacity * 0.5}) 35%, transparent 68%)`,
        filter: 'blur(40px)',
      }}
    />
  );
}

/* ── Enfeites de Natal ─────────────────────────────────────────
   Tudo aqui é `aria-hidden`: é decoração, e leitor de tela que
   anunciasse "lâmpada lâmpada lâmpada" antes do título só
   atrapalharia quem usa.
   ──────────────────────────────────────────────────────────── */

/**
 * Pisca-pisca pendurado no topo da seção.
 *
 * O fio é um SVG que desenha uma curva caindo, e as lâmpadas ficam
 * penduradas nela. Cada uma recebe um `animationDelay` negativo
 * diferente, que é o que faz o conjunto piscar fora de compasso em vez
 * de todo mundo junto — com delay positivo, a primeira volta só
 * depois de um ciclo inteiro e o começo fica parado.
 *
 * As cores se alternam entre as três da paleta, para o fio não virar
 * uma fileira monocromática.
 */
export function Luzes({ quantas = 21, className = '' }: { quantas?: number; className?: string }) {
  const cores = ['#E3B341', '#E05757', '#5FBF84'];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[54px] overflow-hidden ${className}`}>
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 54">
        <path d="M0 6 Q 25 26 50 14 T 100 8" fill="none" stroke="#1E4232" strokeWidth="0.7" />
      </svg>
      {Array.from({ length: quantas }).map((_, i) => {
        const x = (i + 0.5) / quantas;
        // acompanha a mesma curva do fio, em altura aproximada
        const y = 10 + Math.sin(x * Math.PI * 1.8) * 9;
        const cor = cores[i % cores.length];
        return (
          <span
            key={i}
            className={`nt-luz absolute w-[7px] h-[10px] rounded-b-full rounded-t-[2px] ${
              // Metade das lampadas some abaixo de lg: no desktop o fio tem
              // 1200px e 21 lampadas ficam bem espacadas; no celular, com
              // 390px, as mesmas 21 viram uma fileira apertada.
              i % 2 === 1 ? 'hidden lg:block' : ''
            }`}
            style={{
              left: `${x * 100}%`,
              top: y,
              background: cor,
              boxShadow: `0 0 10px 2px ${cor}99`,
              animationDelay: `${-(i * 0.42) % 2.6}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Camada de neve lenta. Só CSS — nenhum elemento por floco. */
export function Neve({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`nt-neve pointer-events-none absolute inset-0 ${className}`} />;
}

/** Fita listrada de bengala doce, usada como divisor entre seções. */
export function Fita({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`nt-fita h-[6px] w-full ${className}`} />;
}
