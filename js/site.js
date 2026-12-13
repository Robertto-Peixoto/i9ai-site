/* i9AI · site institucional (marca 2.1)
   Tudo aqui é discreto e tem função: tema, menu do celular, botão fixo de contato,
   leitura guiada do Método, seções aparecendo ao rolar e o mascote que acena no contato.
   Quem pede "reduzir movimento" no sistema vê tudo parado. */
{
const $ = s => document.querySelector(s);
const raiz = document.documentElement;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
raiz.classList.toggle('js', !calmo);

/* 1. Tema: abre sempre no claro; o botão troca só durante a visita */
const btTema = $('#tema');
function aplicaTema(t) {
  raiz.dataset.tema = t;
  btTema.setAttribute('aria-label', t === 'escuro' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
  $('meta[name=theme-color]').content = t === 'escuro' ? '#17161A' : '#F6F1E7';
}
aplicaTema(raiz.dataset.tema === 'escuro' ? 'escuro' : 'claro');
btTema.addEventListener('click', () => {
  const t = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicaTema(t);
  try { sessionStorage.setItem('i9ai-tema', t); } catch (e) {}
});

/* 2. Menu do celular */
const cab = $('#topo-site'), btMenu = $('#menu');
function menu(abrir) {
  cab.classList.toggle('aberto', abrir);
  btMenu.setAttribute('aria-expanded', abrir);
  btMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}
btMenu.addEventListener('click', () => menu(!cab.classList.contains('aberto')));
document.querySelectorAll('#menu-nav a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

/* 3. Cabeçalho ganha sombra ao rolar; botão fixo aparece depois do topo e some no contato */
const fixo = $('#fixo'), hero = $('#hero'), contato = $('#contato');
let heroVisivel = true, contatoVisivel = false;
const atualizaFixo = () => fixo.classList.toggle('mostra', !heroVisivel && !contatoVisivel);
new IntersectionObserver(([e]) => { heroVisivel = e.isIntersecting; cab.classList.toggle('rolou', !e.isIntersecting); atualizaFixo(); }, { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
new IntersectionObserver(([e]) => {
  contatoVisivel = e.isIntersecting; atualizaFixo();
  if (e.isIntersecting && !calmo) { const b = $('#boneco'); b.classList.remove('acena'); void b.offsetWidth; b.classList.add('acena'); }
}, { threshold: .35 }).observe(contato);

/* 4. Menu marca a seção que está sendo lida (e apaga ao sair dela) */
const links = [...document.querySelectorAll('#menu-nav a[href^="#"]')];
const espia = new IntersectionObserver(es => es.forEach(e => {
  links.find(a => a.getAttribute('href') === '#' + e.target.id).classList.toggle('ativo', e.isIntersecting);
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) espia.observe(s); });

/* 5. Seções aparecem suavemente ao rolar */
if (!calmo) {
  const vis = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); vis.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.surge').forEach(el => vis.observe(el));
}

/* 6. Método: a linha acompanha a leitura e acende a etapa em que você está */
const etapas = $('#etapas'), itens = [...etapas.querySelectorAll('li')];
let pedido = false;
function leitura() {
  pedido = false;
  const r = etapas.getBoundingClientRect(), meio = innerHeight * .55;
  const p = Math.min(1, Math.max(0, (meio - r.top) / r.height));
  etapas.style.setProperty('--p', p.toFixed(3));
  let atual = -1;
  itens.forEach((li, i) => { const t = li.getBoundingClientRect().top; if (t < meio) atual = i; });
  itens.forEach((li, i) => { li.classList.toggle('feita', i < atual); li.classList.toggle('agora', i === atual); });
}
addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(leitura); } }, { passive: true });
addEventListener('resize', leitura);
leitura();

/* 7. No computador, a luz da lanterna acompanha o cursor no topo */
if (!calmo && matchMedia('(pointer: fine)').matches) hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
  hero.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
});
}
