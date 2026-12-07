import { useEffect, useRef, useState, ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { T, Reveal, G, Badge } from './ui';

import calculadora1 from '@/assets/sistema/calculadora-1.webp';
import calculadora2 from '@/assets/sistema/calculadora-2.webp';
import margem1 from '@/assets/sistema/margem-1.webp';
import margem2 from '@/assets/sistema/margem-2.webp';
import pedidos1 from '@/assets/sistema/pedidos-1.webp';
import pedidos2 from '@/assets/sistema/pedidos-2.webp';
import financeiro1 from '@/assets/sistema/financeiro-1.webp';
import financeiro2 from '@/assets/sistema/financeiro-2.webp';

import calculadora1Mob from '@/assets/sistema/calculadora-1-mob.webp';
import calculadora2Mob from '@/assets/sistema/calculadora-2-mob.webp';
import margem2Mob from '@/assets/sistema/margem-2-mob.webp';
import pedidos1Mob from '@/assets/sistema/pedidos-1-mob.webp';
import pedidos2Mob from '@/assets/sistema/pedidos-2-mob.webp';
import financeiro1Mob from '@/assets/sistema/financeiro-1-mob.webp';
import financeiro2Mob from '@/assets/sistema/financeiro-2-mob.webp';

/**
 * O sistema funcionando — telas REAIS, não mockup.
 *
 * As imagens saíram das gravações das aulas do PreciFlix
 * (/Volumes/SSD/PreciArte-Videos/preciflix/aulas/*​/telas). São capturas do
 * app rodando, com os dados do ateliê de demonstração: os números que
 * aparecem são os que o sistema calculou, não números escolhidos para a
 * peça.
 *
 * A LATERAL FOI RECORTADA
 * Toda captura é de antes de 02/12/2026, quando "Edição IA" e "IA Assistente"
 * saíram do ar. Os dois viviam no menu da esquerda, então o corte em x=256
 * tira da cena um menu que a pessoa não vai encontrar quando entrar. A barra
 * do topo ficou: não tem nada vencido nela, e cortá-la decepava a janela dos
 * modais no meio.
 *
 * POR QUE NÃO É GIF DE VERDADE
 * Duas capturas alternando dão a mesma leitura de "está acontecendo" e custam
 * 70 KB por par, contra alguns megabytes de um GIF — num público que é quase
 * todo celular, e boa parte em rede de operadora, isso é a diferença entre a
 * pessoa ver a seção e desistir antes de carregar. E `prefers-reduced-motion`
 * consegue parar uma troca de imagem; não consegue parar um GIF.
 */

type Bloco = {
  icone: string;
  rotulo: string;
  titulo: ReactNode;
  texto: string;
  itens: string[];
  /** Capturas no desktop e as mesmas telas no celular. */
  imagens: [string, string];
  imagensMob: [string, string];
  /** Descreve o que a tela mostra — a imagem carrega informação, não é enfeite. */
  alt: string;
};

const BLOCOS: Bloco[] = [
  {
    icone: 'solar:calculator-bold',
    rotulo: 'A conta que falta',
    titulo: <>Quanto <G>a sua hora</G> precisa valer.</>,
    texto:
      'Você diz quantas horas trabalha, quanto quer ganhar e quais são as contas fixas do mês. O sistema devolve o valor real da sua hora, com os custos fixos dentro — não só o material.',
    itens: [
      'Canva, internet, luz, DAS: tudo entra na conta',
      'Valor básico e valor real, lado a lado',
      'Cadastra uma vez, vale para todo produto',
    ],
    imagens: [calculadora1, calculadora2],
    imagensMob: [calculadora1Mob, calculadora2Mob],
    alt: 'Tela da Calculadora do PreciArte com horas por dia, dias por semana, ganho desejado e a lista de custos fixos mensais, calculando o valor real da hora.',
  },
  {
    icone: 'solar:chart-2-bold',
    rotulo: 'Antes de mandar o orçamento',
    titulo: <>A margem aparece <G>enquanto você digita o preço</G>.</>,
    texto:
      'Os materiais do produto somam sozinhos, a sua hora entra como mão de obra, e a margem é recalculada a cada centavo que você mexe. Dá para ver o lucro antes de mandar a proposta.',
    itens: [
      'Custo de impressão, mão de obra e materiais separados',
      'Preço sugerido ao lado do seu preço',
      'Preço por canal para Shopee, Elo7 e afins',
    ],
    imagens: [margem1, margem2],
    // A mesma imagem nos dois estados, de proposito. No celular o recorte
    // que prova o argumento e o do bloco de custos + margem, e edit1 e edit2
    // sao identicos ali — a diferenca entre as duas capturas esta noutra
    // parte da tela. Forcar uma troca aqui seria animacao sem conteudo, e o
    // navegador serve o mesmo arquivo duas vezes sem baixar de novo.
    imagensMob: [margem2Mob, margem2Mob],
    alt: 'Tela de item de venda do PreciArte com a lista de materiais, o custo total, a margem atual em porcentagem e os campos de preço sugerido e meu preço.',
  },
  {
    icone: 'solar:clipboard-list-bold',
    rotulo: 'Depois que a venda fecha',
    titulo: <>Do orçamento <G>até a entrega</G>, sem planilha.</>,
    texto:
      'Cada pedido tem etapa e data. O quadro mostra o que está em produção, o que já foi entregue e o que está atrasado — e o que falta receber de cada um.',
    itens: [
      'Orçamento, aprovado, em produção, pronto, entregue',
      'Quem pagou, quem pagou metade, quem não pagou',
      'Aviso de atraso no próprio cartão',
    ],
    imagens: [pedidos1, pedidos2],
    imagensMob: [pedidos1Mob, pedidos2Mob],
    alt: 'Quadro de orçamentos do PreciArte em colunas por etapa, com valor, data de entrega e situação de pagamento em cada cartão.',
  },
  {
    icone: 'solar:wallet-money-bold',
    rotulo: 'No fim do mês',
    titulo: <>O que entrou <G>e o que ainda falta entrar</G>.</>,
    texto:
      'Venda parcelada não vira receita no dia da venda: fica em contas a receber, com vencimento, e só entra no caixa quando você confirma. É a diferença entre quanto vendeu e quanto tem.',
    itens: [
      'A receber e a pagar em listas separadas',
      'Composição do custo de cada produto',
      'O mês fecha sozinho, sem você somar nada',
    ],
    imagens: [financeiro1, financeiro2],
    imagensMob: [financeiro1Mob, financeiro2Mob],
    alt: 'Tela do Financeiro do PreciArte com a visão do mês, contas a receber e a pagar e a composição de custo.',
  },
];

/**
 * Duas capturas se alternando dentro de uma moldura de janela.
 *
 * Só troca quando o bloco está na tela: fora dela, uma página com quatro
 * destes ficaria com quatro temporizadores girando à toa. Em
 * `prefers-reduced-motion` fica parada na segunda imagem, que é o estado
 * final — a pessoa vê o resultado, que é o que interessa.
 */
function Janela({
  imagens, imagensMob, alt,
}: { imagens: [string, string]; imagensMob: [string, string]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [emCena, setEmCena] = useState(false);
  const [segunda, setSegunda] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setEmCena(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!emCena) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSegunda(true);
      return;
    }
    // 2,6 s em cada uma: tempo de ler o que mudou sem a troca virar piscada.
    const t = setInterval(() => setSegunda((v) => !v), 2600);
    return () => clearInterval(t);
  }, [emCena]);

  return (
    <div ref={ref} className="relative rounded-[14px] lg:rounded-[18px] overflow-hidden border border-nt-linha bg-nt-musgo shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]">
      {/* Barra de janela: três pontos, como o navegador que ela usa. */}
      <div className="hidden lg:flex items-center gap-[6px] h-[30px] px-3 bg-nt-pinho border-b border-nt-linha">
        {['#E05757', '#E3B341', '#5FBF84'].map((c) => (
          <span key={c} className="w-[8px] h-[8px] rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-2 font-ntbody text-[10px] lg:text-[11px] text-white/35 truncate">
          preciarte.com.br
        </span>
      </div>

      {/*
        Duas capturas da MESMA tela: a do desktop e a do celular, feitas
        renderizando o snapshot do app num viewport de 390px.

        Nao e a captura de desktop encolhida. Numa tela de 390px, os 1184px
        da captura grande viram escala 0,30 e o texto do sistema cai para
        ~4px — ilegivel, justamente no aparelho de quase todo o trafego.
        Com a captura propria do celular, a pessoa LE os numeros.

        <picture> com `media` faz o navegador baixar so a que vai usar.
        A proporcao do quadro muda junto, senao a versao retrato apareceria
        esmagada dentro de um quadro deitado.
      */}
      <div className="relative aspect-[390/790] lg:aspect-[1184/900] bg-white">
        {imagens.map((src, i) => (
          <picture
            key={src}
            className={`absolute inset-0 transition-opacity duration-[600ms] ${
              (i === 1) === segunda ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source media="(min-width: 1024px)" srcSet={src} />
            <img
              src={imagensMob[i]}
              alt={i === 0 ? alt : ''}
              aria-hidden={i === 1 ? true : undefined}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </picture>
        ))}
      </div>
    </div>
  );
}

const Sistema = () => (
  <section id="por-dentro" className="relative overflow-hidden bg-nt-pinho pt-[72px] lg:pt-[110px] pb-[72px] lg:pb-[110px]">
    <div className="relative max-w-nt-container mx-auto px-5 lg:px-8">
      <Reveal className="text-center max-w-nt-prose mx-auto">
        <Badge icon="solar:monitor-smartphone-bold">Por dentro do sistema</Badge>
        <h2 className={`${T.h2} text-white mt-6`}>
          Não é imagem de propaganda. <G>É o sistema rodando.</G>
        </h2>
        <p className={`${T.body} text-white/65 mt-5`}>
          As telas abaixo foram capturadas do PreciArte funcionando, com os números que
          ele mesmo calculou.
        </p>
      </Reveal>

      <div className="space-y-12 lg:space-y-20 mt-12 lg:mt-20">
        {BLOCOS.map((b, i) => (
          <Reveal key={b.rotulo} delay={60}>
            {/*
              No celular o texto vem sempre primeiro e a tela depois: inverter
              em tela estreita largaria a pessoa olhando uma captura sem saber
              do que se trata. A alternância é só do lg para cima.
            */}
            <div
              className={`grid lg:grid-cols-2 gap-7 lg:gap-12 items-center ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div>
                <Badge icon={b.icone}>{b.rotulo}</Badge>
                <h3 className={`${T.h2} !text-[25px] lg:!text-[34px] text-white mt-5 max-w-[20ch]`}>
                  {b.titulo}
                </h3>
                <p className={`${T.body} text-white/65 mt-4 max-w-[46ch]`}>{b.texto}</p>
                <ul className="flex flex-col gap-[11px] mt-6">
                  {b.itens.map((t) => (
                    <li key={t} className="flex items-start gap-[10px]">
                      <Icon icon="solar:check-circle-bold" width={18} className="text-nt-ouro shrink-0 mt-[2px]" />
                      <span className={`${T.small} text-white/75`}>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Janela imagens={b.imagens} imagensMob={b.imagensMob} alt={b.alt} />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Sistema;
