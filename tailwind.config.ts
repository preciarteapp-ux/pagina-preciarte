import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        lp5: ['Outfit', 'system-ui', 'sans-serif'],
        lp6: ['Outfit', 'system-ui', 'sans-serif'],
        lp6body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        lp7: ['Poppins', 'system-ui', 'sans-serif'],
        bf: ['Sora', 'system-ui', 'sans-serif'],
        bfbody: ['"DM Sans"', 'system-ui', 'sans-serif'],
        ap: ['Poppins', 'system-ui', 'sans-serif'],
        nt: ['Sora', 'system-ui', 'sans-serif'],
        ntbody: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'lp5-container': '1200px',
        'lp5-narrow': '1080px',
        'lp5-tight': '1000px',
        'lp5-table': '960px',
        'lp5-prose': '780px',
        'lp5-cta': '800px',
        'lp6-container': '1240px',
        'lp6-narrow': '1080px',
        'lp6-tight': '1000px',
        'lp6-prose': '800px',
        'lp7-container': '1200px',
        'lp7-narrow': '1020px',
        'lp7-prose': '760px',
        'bf-container': '1200px',
        'bf-narrow': '1020px',
        'bf-prose': '760px',
        'ap-container': '1180px',
        'ap-narrow': '1000px',
        'ap-prose': '720px',
        'nt-container': '1200px',
        'nt-narrow': '1020px',
        'nt-prose': '760px',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // ── LP5 — escada derivada da logo PreciArte (#F66A93 no degrau 400)
        // Namespaced para não colidir com os tokens das LPs anteriores.
        lp5: {
          900: "#4F0D21", 800: "#6F1530", 700: "#972142", 600: "#CE2252",
          500: "#EA3E72", 400: "#F66A93", 300: "#FB98B6", 200: "#FCC5D7",
          100: "#FDE3EC", 50: "#FDF1F6", 25: "#FEF9FB",
          "plum-deep": "#270611",
        },
        lp5n: {
          900: "#211F1C", 800: "#393632", 700: "#56524E", 600: "#78736D",
          500: "#9A948D", 400: "#BDB8B2", 300: "#DDD9D5", 200: "#EDEBE8",
          100: "#F6F5F3", 50: "#FAF9F7",
        },
        lp5s: {
          success: "#2E7D5B", "success-bg": "#E6F4EE",
          warning: "#CE691C", "warning-bg": "#FCF1E3",
          danger: "#C0392B", "danger-bg": "#FBEAE8",
        },
        // ── LP6 — ângulo "Seu preço não é seu"
        // Namespaced para não colidir com LP5. Escuro é quase-preto QUENTE
        // (#180810), não o carvão frio: o ICP é ateliê, não fintech.
        lp6: {
          700: "#A81352", 600: "#C2185B", 500: "#D56D98",
          300: "#F0A9C4", 100: "#FCE7EF", 50: "#FDF2F6",
          ink: "#180810", "ink-deep": "#0E0409",
          text: "#17161A", muted: "#6B6470", line: "#EFE7EA",
          "hero-from": "#C2185B", "hero-to": "#8E0F43",
        },
        // ── LP7 — sistema visual escuro/creme, referencia meuassessor.com
        // Estrutura e ritmo extraidos; cores, copy e conteudo sao nossos.
        lp7: {
          ink: "#0A070D",        // fundo escuro principal
          black: "#000000",      // faixa de prova
          surface: "#120E16",    // card sobre o escuro
          line: "#221C29",       // borda no escuro
          cream: "#F5F0EB",      // secao clara
          chip: "#FAF7F5",       // chip sobre o creme
          text: "#14121A",       // texto no claro
          muted: "#5A5560",      // texto secundario no claro
          violet: "#C383EC",     // acento — inicio do gradiente
          pink: "#DB7DC3",       // acento — fim do gradiente
        },
        // Esquenta Black Friday (/black e /black1). O prefixo e "bf" e nao
        // "black" de proposito: declarar colors.black substituiria o preto
        // padrao do Tailwind e quebraria o bg-black/80 que os overlays do
        // shadcn usam em dialog, sheet, drawer e alert-dialog.
        bf: {
          ink: "#0B0A08",        // fundo escuro, preto levemente quente
          black: "#000000",      // faixa de prova
          surface: "#151109",    // card sobre o escuro
          elevated: "#1E1810",   // card de preco
          line: "#2A2216",       // borda no escuro
          bone: "#F6F1E6",       // secao clara
          chip: "#FFFDF7",       // chip sobre o bone
          text: "#141109",       // texto no claro — 16,7:1
          muted: "#5C5340",      // secundario no claro — 6,7:1
          bronze: "#7A5E14",     // dourado legivel no claro — 5,4:1
          gold: "#D4AF37",       // dourado principal — 9,4:1 sobre ink
          goldlight: "#E8C06A",  // fim do gradiente — 11,5:1
          goldhi: "#F2D98B",     // realce
        },
        /**
         * NT — /black1 em tema de Natal. Verde-pinheiro no fundo, dourado
         * quente e vermelho de Natal.
         *
         * Duas armadilhas, as mesmas de sempre:
         * · `ouro` tem 1,7:1 sobre o `neve` e REPROVA no claro — ali o
         *   dourado legivel e o `bronze` (5,4:1).
         * · `vermelho` nao aceita rotulo branco (4,4:1). Quem aceita e o
         *   `rubi` (7,6:1), e e so ele que vai em botao vermelho.
         * Botao dourado leva rotulo `tinta`, nunca branco.
         */
        nt: {
          pinho: "#07160F",      // fundo — branco por cima da 18,6:1
          musgo: "#0E2419",      // card sobre o escuro
          abeto: "#143024",      // card de preco
          linha: "#1E4232",      // borda no escuro
          neve: "#F4F1E9",       // secao clara
          chip: "#FFFEF9",       // chip sobre o neve
          tinta: "#11190F",      // texto no claro — 15,9:1
          suave: "#4E5A4E",      // secundario no claro — 6,4:1
          bronze: "#7A5E14",     // dourado legivel no CLARO — 5,4:1
          ouro: "#E3B341",       // dourado no escuro — 9,5:1
          ourolight: "#F0CE74",  // fim do gradiente — 12,2:1
          ourohi: "#F7E4AC",     // realce
          vermelho: "#E05757",   // vermelho legivel no escuro — 5,0:1
          rubi: "#9B2B2B",       // o unico vermelho com rotulo branco — 7,6:1
          pinheiro: "#1F5E3C",   // verde com rotulo branco — 7,7:1
        },
        /**
         * AP — /apresentacao. Clara, com o rosa REAL do app (#D46A92), para a
         * pagina e o produto parecerem a mesma coisa.
         *
         * `rosa` nunca recebe rotulo branco: da 3,35:1 e reprova. O unico rosa
         * que aceita texto branco e `rosaforte` (5,78:1), e e so ele que vai em
         * botao. Mesma armadilha do dourado da Black.
         */
        ap: {
          tinta: "#241B20",      // texto — 16,8:1 no branco
          suave: "#6B6168",      // texto secundario — 5,9:1
          linha: "#EFE7EB",      // bordas
          creme: "#FDF8FA",      // fundo de secao alternada
          nuvem: "#F7F2F5",      // fundo mais marcado
          rosa: "#D46A92",       // o rosa do app — acento, nunca sob texto branco
          rosaforte: "#A8416B",  // o unico que aceita rotulo branco
          rosaclaro: "#F9E6EF",  // token real do app
          rosabg: "#FDEEF4",     // pilula / chip
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "tooltip-fade": {
          "0%, 100%": {
            opacity: "0",
            transform: "translateX(10px)",
          },
          "20%, 80%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-once": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "tooltip-fade": "tooltip-fade 3s ease-in-out infinite",
        "fade-in": "fade-in 0.4s ease-out",
        "pulse-once": "pulse-once 0.6s ease-in-out 1",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
