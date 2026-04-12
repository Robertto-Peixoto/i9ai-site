# CLAUDE.md — Projeto i9ai

Documentação do que foi construído e aprovado neste projeto.

---

## Sobre o projeto

Site institucional da **i9ai** — consultoria all-in-one de Inteligência Artificial para pessoas, empresas e governos.  
Arquivo único: `index.html` (todo CSS e JS inline).  
WhatsApp Business: **+55 84 98701-2471**

---

## Stack

- HTML5 semântico
- CSS3 com custom properties, sem frameworks
- JavaScript vanilla
- Google Fonts: Space Grotesk + Inter
- Lucide Icons via CDN (apenas elementos funcionais/navegacionais)

---

## Identidade visual aprovada

### Paleta
```
--color-bg-primary:     #050508
--color-bg-secondary:   #0a0a14
--color-bg-card:        rgba(255,255,255,0.03)
--color-accent-primary: #6C63FF   roxo elétrico
--color-accent-secondary:#00D4FF  ciano neon
--color-accent-hot:     #FF3CAC   apenas badge NOVO
--color-accent-green:   #00FF88   apenas WhatsApp
```

### Tipografia
- Headings: Space Grotesk 800
- Body: Inter 400/500
- H1: clamp(3rem, 8vw, 7rem)
- H2: clamp(2rem, 5vw, 3.5rem)

### Logo
- Arquivo: `logo.svg` — eneágono com triângulo central
- Renderização no site: SVG inline adaptado para tema dark
  - Triângulo e vértices: `#6C63FF`
  - Eneágono: `rgba(255,255,255,0.35)`
  - Diagonais: `rgba(255,255,255,0.2)`
- Wordmark: **i9AI** — "i9" branco + "AI" em gradiente roxo→ciano, mesma baseline, sem sobrescrito

---

## Estrutura de seções aprovada

| # | ID | Título |
|---|---|---|
| 1 | `#navbar` | Navbar sticky com glassmorphism ao scroll |
| 2 | `#hero` | Hero com canvas de partículas + typewriter |
| 3 | `#all-in-one` | Tudo que você precisa em IA, num só lugar |
| 4 | `#oportunidades` | A IA está reformulando tudo |
| 5 | `#como-trabalhamos` | Como a i9ai transforma sua dor em resultado |
| 6 | `#cta` | Qual é a sua dor? (CTA WhatsApp) |
| 7 | `#footer` | Footer |

---

## Navbar

- Logo: SVG + wordmark **i9AI**
- Links: **Sobre · Soluções · Metodologia**
- CTA: botão "Fale conosco" (verde, WhatsApp)
- Hamburger animado no mobile

---

## Hero

- Canvas de partículas (rede neural reativa ao mouse)
- Orbs flutuantes com blur (roxo, ciano, magenta)
- Grade animada de fundo
- Título: "Transformando realidades com IA sob medida para..."
- Typewriter alterna: **você → empresas → governos**
- Pills sem emoji: Pessoas · Empresas · Governos
- Badge: "IA de última geração — Resultados reais — Todo o Brasil"
- CTA: "Conte sua dor no WhatsApp"

---

## All-in-One (seção Sobre)

Layout em 3 rows:
- Row 1 (3 colunas): 01 Automação Inteligente · 02 Análise de Dados com IA · 03 Agentes e Assistentes IA
- Row 2 (centralizado): card destaque **i9ai All-in-One** (badge NOVO, borda gradiente estática)
- Row 3 (2 colunas): 04 IA para Governos · 05 Desenvolvimento Sob Medida

Cards com glassmorphism, numeração tipográfica 01–05, sem ícones Lucide.

---

## Oportunidades (seção Soluções)

Tabs interativas — sem emojis, texto puro:
- **Pessoas**: Aprenda IA, Aumente sua renda, Crie negócio, Potencialize carreira
- **Empresas**: Reduza custos 70%, Acelere vendas, Decisões por dados, Escale sem equipe
- **Governos**: Atendimento 24/7, Combate à corrupção, Saúde preditiva, Educação personalizada

Tags coloridas: Economia (verde) · Escala (ciano) · Inovação (roxo) · Impacto (magenta)

---

## Como Trabalhamos (Metodologia)

Timeline horizontal (4 etapas), sem ícones:

| Etapa | Título | Destaque |
|---|---|---|
| 01 | Escuta Ativa | Conversa pelo WhatsApp |
| 02 | Diagnóstico IA | Mapeamento de oportunidades |
| 03 | Reunião de Alinhamento | **Google Meet** — apresentação do diagnóstico + solução |
| 04 | Entrega e Evolução | Melhoria contínua |

Citação abaixo: *"A barreira entre ideia e produto acabou. Não há limites para a qualidade que entregamos." — Filosofia i9ai*

---

## CTA Final

- Título: "Qual é a sua dor?"
- Botão único: "Iniciar conversa" (branco, ícone WhatsApp verde)
- Link: `https://wa.me/5584987012471?text=Olá!%20Quero%20conhecer%20as%20soluções%20da%20i9ai.%20Minha%20dor%20é...`

---

## Footer

- Logo i9AI (SVG + wordmark)
- Tagline: "Inteligência Artificial sob medida para pessoas, empresas e governos."
- Navegação: **Sobre · Soluções · Metodologia** (espelha navbar)
- Contato: WhatsApp Business apenas
- Copyright: "© 2026 i9ai. Todos os direitos reservados."

---

## Decisões de design aprovadas

- **Sem ícones Lucide** nas seções de conteúdo (card-icon, opp-icon, timeline-dot, diferencial-icon removidos)
- **Sem section-badges** nas seções
- **Sem emojis** em pills e tabs
- **Sem animações contínuas** em texto gradiente, botão WhatsApp, borda do card ou CTA background
- **Gradiente apenas roxo→ciano** — hot pink reservado ao badge NOVO
- **Seção "Por que i9ai?"** removida a pedido do cliente
- **Ícones sociais do footer** removidos a pedido do cliente
- **Padding de seções:** 140px desktop
- **Cursor personalizado** roxo com lag suave (desktop only)
- **Sem referências** a tecnologias específicas de IA (Claude Code, GPT-4o, Gemini etc.)

---

## Animações mantidas

| Funcionalidade | Status |
|---|---|
| Canvas de partículas (rede neural) | ✓ ativo |
| Cursor personalizado | ✓ ativo |
| Typewriter hero | ✓ ativo |
| Tabs interativas (Oportunidades) | ✓ ativo |
| Fade-up no scroll (IntersectionObserver) | ✓ ativo |
| Navbar glassmorphism ao scroll | ✓ ativo |
| Hamburger menu mobile | ✓ ativo |
| Smooth scroll | ✓ ativo |
| Timeline line-visible | ✓ ativo |

---

## Arquivos do projeto

```
i9ai/
├── index.html   # site completo (HTML + CSS + JS inline)
├── logo.svg     # logo original (referência)
└── CLAUDE.md    # este arquivo
```
