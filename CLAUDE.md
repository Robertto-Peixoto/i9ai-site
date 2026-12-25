# i9AI · site institucional (i9ai.org)

Leia este arquivo antes de qualquer mudança. Ele substitui as regras do site antigo (roxo/ciano, Space Grotesk, partículas, digitação): nada disso vale mais.

## O que é
Página única, estática, em HTML + CSS + JavaScript puro. Sem framework e sem build. A única biblioteca é a three.js, servida pelo próprio site. Nada é carregado de fora: as fontes Lora e Poppins ficam em `assets/fontes/` (css/fontes.css). Não voltar a usar Google Fonts, CDNs ou scripts de terceiros.

```
index.html                 a página inicial
css/inicio.css             visual da página inicial (cores da marca em variáveis no topo)
js/personagens.js          personagens 3D: formas, rostos, molas, luz (three.js)
js/pagina.js               lanterna, correções do rascunho, trilha do Método, turma, menu, botão fixo
js/vendor/                 three.js 0.160.0 servido daqui (licença MIT ao lado)
assets/personagens/        imagens que aparecem enquanto o 3D carrega ou se o aparelho não tiver WebGL
privacidade.html           Política de Privacidade (LGPD), usa css/i9ai.css
css/fontes.css             @font-face das fontes da marca (arquivos em assets/fontes/)
js/aviso.js                aviso de cookies (Aceitar / Rejeitar), canto inferior direito
assets/marca/              logos, favicons, og-image
wrangler.jsonc             configuração do Cloudflare: publica a raiz, filtrada pelo .assetsignore
```

## Marca 2.1 (não inventar cores ou fontes)
- Noite #17161A · Terracota #B5451B (acento no claro) · Âmbar #F0A04B (acento no escuro) · Cobre #E2823A · Argila #CB6129 · Café #241C17 · Grafite #5D554A · Névoa #A9A294 · Creme #F6F1E7 · Papel #FFFDF8.
- Página inicial toda em Poppins (títulos em 700). Lora fica na Política de Privacidade. Inter e Space Grotesk saíram.
- Use as variáveis no topo de `css/inicio.css`. Nunca cor solta no HTML.
- Frases oficiais: "Formamos pessoas. Implantamos IA com governança." e "AI First, humano no comando."
- Método i9AI, nesta ordem: Diagnosticar, Formar, Pilotar, Governar, Escalar.

## Tema
- A página inicial tem um visual só, sem botão de tema (topo escuro, faixas em âmbar, cobre e terracota).
- A Política de Privacidade mantém o botão de lua/sol (`sessionStorage`, chave `i9ai-tema`).

## Seções (nesta ordem)
1. Topo (`#topo`): título, botão e o rascunho com três erros que a lanterna do mascote revela. Os dados são fictícios e a página diz isso.
2. O que fazemos (`#o-que-fazemos`): formação (livro), implantação (engrenagem), governança (carimbo).
3. Como funciona (`#como-funciona`): as 5 etapas, com o mascote pulando de uma para outra.
4. Para quem (`#para-quem`): pessoas, empresas, governo.
5. Dúvidas (`#duvidas`): perguntas com `<details>`.
6. Contato (`#contato`): botão e a turma de personagens.
7. Rodapé: CNPJ, Natal/RN, frase oficial, Política de Privacidade.

## Regras de conteúdo
- Um único tipo de botão de ação: "Entrar em contato", que abre o WhatsApp
  `https://wa.me/5584987012471?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20i9AI%20e%20quero%20conversar%20sobre%20IA.`
  Não criar formulário, diagnóstico, chat, pop-up ou segundo botão.
- Nada de números, porcentagens, clientes, logos de clientes ou depoimentos que não sejam reais e autorizados pelo Roberto. O site antigo dizia "reduzir custos em até 70%": não volta.
- Textos curtos e diretos, em português do Brasil.
- Mascote: no máximo 4 aparições na página. A pose com picareta NÃO é usada (lembra o mascote de outra empresa).

## Animações
- Personagens seguem o mouse (ou o toque) com física de mola, piscam e pulam no clique.
- Com "reduzir movimento" ligado no sistema, tudo fica parado e a folha do topo aparece toda acesa.
- Só é desenhado o que está na tela.
- Personagem que pula fica numa caixa `.palco`; o canvas passa do topo dela (`FOLGA_DO_PULO` em `js/personagens.js`) para a cabeça não ser cortada. Não pôr o personagem direto num `<canvas>` justo.
- Cabeçalho sempre fixo no topo, no celular e no computador; ao rolar, ganha fundo escuro e fica com 64 px. No celular, depois do topo, ele mostra só logo e menu, porque o botão fixo de baixo já chama para o contato.
- No celular: menu hambúrguer (fecha ao tocar num link ou no Esc) e botão fixo "Entrar em contato", que aparece depois do topo e some no contato.
Não adicionar: partículas, efeito de digitação, parallax pesado, carrossel, cursor customizado.

## Mobile
- Testar sempre em 390 px de largura: sem rolagem horizontal, botões com pelo menos 44 px de altura, texto do corpo com no mínimo 16 px.
- O botão fixo respeita `env(safe-area-inset-bottom)` (iPhone).

## Antes de publicar
- `main` publica o site (GitHub → Cloudflare). Trabalhe em branch e peça confirmação ao Roberto antes de mesclar ou enviar para `main`.
- Conferir: correção dos três erros, menu do celular, botão fixo, link do WhatsApp, console sem erros.
- Não mexer em `.gitignore` nem em `sample_csv_accounts.csv`.
- Só vai ao ar o que está liberado em `.assetsignore`. Página nova na raiz precisa entrar lá, senão dá 404.

## Privacidade e cookies (LGPD)
- Aviso no canto inferior direito (`js/aviso.js`), frase "Usamos cookies para garantir que você tenha a melhor experiência de navegação em nosso site.", botões Aceitar e Rejeitar. A escolha fica em `localStorage` (`i9ai-cookies`, com versão e data).
- Hoje o site não usa cookies de rastreamento, analytics, pixels nem publicidade. Guarda só `i9ai-tema` (sessionStorage) e `i9ai-cookies`. Qualquer item novo tem de entrar na `privacidade.html`.
- Se um dia entrar analytics, pixel, chat de terceiros ou formulário: só carregar depois de `window.i9aiConsentimento()==='aceito'` (ou do evento `i9ai:consentimento`), listar a ferramenta em `privacidade.html` (data no topo e seções 3, 4, 5 e 7) e mudar `VERSAO` em `js/aviso.js` para o aviso reaparecer. "Rejeitar" tem de funcionar de verdade.
- Encarregado (DPO): Roberto Sergio Barbosa Peixoto · robertosbpeixoto@gmail.com · +55 84 98128-9184. Não trocar sem pedido do Roberto.
