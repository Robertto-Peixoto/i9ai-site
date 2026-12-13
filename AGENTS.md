# i9AI · site institucional (i9ai.org) · regras para agentes de código

> Mesmo conteúdo do CLAUDE.md. Se os dois divergirem, vale o CLAUDE.md.

Leia este arquivo antes de qualquer mudança. Ele substitui as regras do site antigo (roxo/ciano, Space Grotesk, partículas, digitação): nada disso vale mais.

## O que é
Página única, estática, em HTML + CSS + JavaScript puro. Sem framework, sem build, sem dependências de JS externas. Nada é carregado de fora: as fontes Lora e Poppins ficam em `assets/fontes/` (css/fontes.css). Não voltar a usar Google Fonts, CDNs ou scripts de terceiros.

```
index.html                 a página inteira
css/fontes.css             @font-face das fontes da marca (arquivos em assets/fontes/)
css/i9ai.css               tokens da marca 2.1 + layout + animações
js/aviso.js                aviso de cookies (Aceitar / Rejeitar), canto inferior direito
privacidade.html           Política de Privacidade (LGPD)
js/site.js                 tema, menu do celular, botão fixo, scrollspy, revelação, trilho do Método, luz da lanterna
assets/marca/              logos (fundo claro e escuro), favicons, og-image
assets/mascote/            mascote em SVG (apresentando, escudo; cristal e padrão estão inline no HTML)
```

## Marca 2.1 (não inventar cores ou fontes)
- Noite #17161A · Terracota #B5451B (acento no claro) · Âmbar #F0A04B (acento no escuro) · Cobre #E2823A · Argila #CB6129 · Café #241C17 · Grafite #5D554A · Névoa #A9A294 · Creme #F6F1E7 · Papel #FFFDF8.
- Lora para títulos e textos. Poppins para interface, rótulos e botões. Inter e Space Grotesk saíram.
- Use sempre as variáveis de `css/i9ai.css` (`--fundo`, `--texto`, `--acento`...). Nunca cor solta no HTML.
- Frases oficiais: "Formamos pessoas. Implantamos IA com governança." e "AI First, humano no comando."
- Método i9AI, nesta ordem: Diagnosticar, Formar, Pilotar, Governar, Escalar.

## Tema
- O site abre SEMPRE no tema claro (`<html data-tema="claro">`).
- O botão de lua/sol troca para o escuro e guarda a escolha só durante a visita (`sessionStorage`, chave `i9ai-tema`). Não trocar para `localStorage` nem seguir `prefers-color-scheme`.

## Seções (nesta ordem)
1. Topo (`#hero`): frase oficial, explicação curta, botão "Entrar em contato".
2. O que fazemos (`#o-que-fazemos`): formação, implantação, governança.
3. Como funciona (`#como-funciona`): as 5 etapas do Método, com o trilho que acende ao rolar.
4. Para quem (`#para-quem`): pessoas, empresas, governo.
5. Humano no comando: o compromisso de controle humano.
6. Dúvidas (`#duvidas`): perguntas com `<details>`.
7. Contato (`#contato`): última seção. Mascote acenando + botão.
8. Rodapé: CNPJ 40.641.253/0001-69, Natal/RN, WhatsApp.

## Regras de conteúdo
- Um único tipo de botão de ação: "Entrar em contato", que abre o WhatsApp
  `https://wa.me/5584987012471?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20i9AI%20e%20quero%20conversar%20sobre%20IA.`
  Não criar formulário, diagnóstico, chat, pop-up ou segundo botão.
- Nada de números, porcentagens, clientes, logos de clientes ou depoimentos que não sejam reais e autorizados pelo Roberto. O site antigo dizia "reduzir custos em até 70%": não volta.
- Textos curtos e diretos, em português do Brasil.
- Mascote: no máximo 4 aparições na página. A pose com picareta NÃO é usada (lembra o mascote de outra empresa).

## Animações aprovadas (discretas e com função)
Todas ficam paradas quando o sistema pede "reduzir movimento".
- Cabeçalho ganha sombra depois do topo; o link da seção atual fica destacado (scrollspy).
- Blocos marcados com `.surge` aparecem suavemente ao entrar na tela.
- Trilho do Método: a linha enche conforme a leitura; etapas lidas ficam marcadas, a atual em destaque.
- Mascote do topo: lanterna e cristal brilham (SVG inline, classe `vivo`). No contato, ele acena e pisca quando a seção aparece.
- No computador, a luz do topo segue o cursor.
- No celular: menu hambúrguer (fecha ao tocar num link ou no Esc) e botão fixo "Entrar em contato" que aparece depois do topo e some na seção de contato.
Não adicionar: partículas, efeito de digitação, parallax pesado, carrossel, cursor customizado, bibliotecas de animação.

## Mobile
- Testar sempre em 390 px de largura: sem rolagem horizontal, botões com pelo menos 44 px de altura, texto do corpo com no mínimo 16 px.
- O botão fixo respeita `env(safe-area-inset-bottom)` (iPhone).

## Antes de publicar
- `main` publica o site (GitHub → Cloudflare). Trabalhe em branch e peça confirmação ao Roberto antes de mesclar ou enviar para `main`.
- Conferir: tema claro ao abrir, troca para escuro, menu do celular, botão fixo, link do WhatsApp, console sem erros.
- Não mexer em `.gitignore` nem em `sample_csv_accounts.csv`.
- Só vai ao ar o que está liberado em `.assetsignore`. Página nova na raiz precisa entrar lá, senão dá 404.

## Privacidade e cookies (LGPD)
- Aviso no canto inferior direito (`js/aviso.js`), frase "Usamos cookies para garantir que você tenha a melhor experiência de navegação em nosso site.", botões Aceitar e Rejeitar. A escolha fica em `localStorage` (`i9ai-cookies`, com versão e data).
- Hoje o site não usa cookies de rastreamento, analytics, pixels nem publicidade. Guarda só `i9ai-tema` (sessionStorage) e `i9ai-cookies`. Qualquer item novo tem de entrar na `privacidade.html`.
- Se um dia entrar analytics, pixel, chat de terceiros ou formulário: só carregar depois de `window.i9aiConsentimento()==='aceito'` (ou do evento `i9ai:consentimento`), listar a ferramenta em `privacidade.html` (data no topo e seções 3, 4, 5 e 7) e mudar `VERSAO` em `js/aviso.js` para o aviso reaparecer. "Rejeitar" tem de funcionar de verdade.
- Encarregado (DPO): Roberto Sergio Barbosa Peixoto · roberto.sbpeixoto@gmail.com · +55 84 98128-9184. Não trocar sem pedido do Roberto.
