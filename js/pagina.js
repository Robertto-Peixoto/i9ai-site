// Comportamento da página: lanterna, correções, trilha do método e turma do rodapé.
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const cena = $('#cena'), topo = $('#topo'), folha = $('#folha'), nota = $('#nota'), denovo = $('#denovo');
  const B = window.THREE && Bichos;

  // A folha acesa é uma cópia da folha apagada, recortada pelo círculo de luz.
  const acesa = folha.cloneNode(true); acesa.removeAttribute('id'); acesa.classList.add('acesa'); acesa.setAttribute('aria-hidden', 'true'); acesa.inert = true; folha.after(acesa);
  const erros = [...folha.querySelectorAll('.erro')], gemeos = [...acesa.querySelectorAll('.erro')], original = erros.map(e => e.textContent);
  let heroi, atual = -1, segura = 0;
  const faltam = () => erros.filter(e => !e.classList.contains('ok')).length;
  const contagem = n => n > 1 ? `Faltam ${n} erros.` : n ? 'Falta 1 erro.' : 'Pronto. A IA rascunhou, você conferiu.';
  const corrige = i => {
    const e = erros[i]; if (e.classList.contains('ok')) return;
    for (const x of [e, gemeos[i]]) { x.textContent = e.dataset.certo; x.classList.add('ok'); }
    const n = faltam(); nota.textContent = n ? `Corrigido. ${contagem(n)}` : contagem(0); segura = performance.now() + 2200; atual = -2;
    heroi?.alegra(n ? 1 : 3.2); heroi?.pula(n ? 3.4 : 5);
    if (!n) { cena.classList.add('pronto'); denovo.hidden = false; }
  };
  // As áreas de toque dos erros se encostam: no dedo ou no mouse, vale o erro mais perto do ponto. No teclado (detail 0), o próprio.
  const longe = (e, x, y) => { const r = e.getBoundingClientRect(); return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); };
  erros.forEach((e, i) => e.addEventListener('click', ev => corrige(ev.detail ? erros.reduce((m, o, k) => longe(o, ev.clientX, ev.clientY) < longe(erros[m], ev.clientX, ev.clientY) ? k : m, i) : i)));
  denovo.addEventListener('click', () => { [erros, gemeos].forEach(l => l.forEach((e, i) => { e.textContent = original[i]; e.classList.remove('ok'); })); cena.classList.remove('pronto'); denovo.hidden = true; atual = -1; nota.textContent = contagem(3); });
  $('#duvidas').addEventListener('toggle', e => { if (e.target.open) $$('#duvidas details').forEach(d => { if (d !== e.target) d.open = false; }); }, true);

  // Menu do celular: fecha ao tocar num link, fora dele ou no Esc.
  const menu = $('#menu'), secoes = $('#secoes'), abre = v => { secoes.classList.toggle('aberto', v); menu.setAttribute('aria-expanded', v); };
  menu.addEventListener('click', () => abre(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!menu.contains(e.target) && (!secoes.contains(e.target) || e.target.closest('a'))) abre(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && secoes.classList.contains('aberto')) { abre(false); menu.focus(); } });
  // Cabeçalho fixo: ganha fundo e fica mais baixo assim que a página rola.
  const cabeca = $('header'), rolou = () => cabeca.classList.toggle('rolou', scrollY > 8); rolou(); addEventListener('scroll', rolou, { passive: true });
  // Botão fixo do celular: aparece depois do topo e some no contato.
  const naVista = new Set(), fixo = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? naVista.add(e.target) : naVista.delete(e.target)); $('#fixo').classList.toggle('mostra', !naVista.size); cabeca.classList.toggle('sem-botao', !naVista.has(topo)); });
  [topo, $('#contato'), $('.rodape')].forEach(e => fixo.observe(e));

  if (!B) { acesa.style.webkitMask = acesa.style.mask = 'none'; $('.feixe').remove(); }
  else {
    const { Bicho, palco, COR, mouse, calmo, mola } = B;

    if (calmo) acesa.style.webkitMask = acesa.style.mask = 'none'; // sem animação: folha toda acesa
    if (calmo) $('#facho').style.display = 'none';
    // ---- Lanterna ----
    heroi = new Bicho('mineiro');
    const lx = mola(120, 17), ly = mola(120, 17), facho = $('#facho'), poca = $('#poca'), grad = $('#g-facho'); let iniciou = false, focado = -1;
    erros.forEach((e, i) => { e.addEventListener('focus', () => { if (e.matches(':focus-visible')) focado = i; }); e.addEventListener('blur', () => focado = -1); });
    let noTopo = false; topo.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { noTopo = true; toque = null; } }); topo.addEventListener('pointerleave', () => noTopo = false);
    // Toque: a luz vai para onde o dedo encostou, acompanha o arrasto sobre o texto e fica lá. O ponto é guardado em relação ao topo,
    // então rolar a página não desloca a luz, e o passeio automático não volta depois do primeiro toque.
    let toque = null, arrasta = false, dedo = false; const texto = folha.querySelector('p');
    const poe = e => { const r = topo.getBoundingClientRect(); toque = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    topo.addEventListener('pointerdown', e => dedo = e.pointerType !== 'mouse', true);
    texto.addEventListener('pointerdown', e => { if (dedo) { arrasta = true; poe(e); } });
    texto.addEventListener('pointermove', e => { if (arrasta) poe(e); });
    for (const fim of ['pointerup', 'pointercancel']) addEventListener(fim, () => arrasta = false);
    topo.addEventListener('click', e => { if (dedo && e.detail && !e.target.closest('header, .botao, .balao, .heroi')) poe(e); });
    addEventListener('resize', () => { if (innerWidth !== largura) { largura = innerWidth; toque = null; } }); let largura = innerWidth;
    const centro = e => { const r = e.getClientRects()[0]; return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    let antes = performance.now();
    palco($('#heroi'), [heroi], { altura: 3.55, centro: 1.42, aoDesenhar(p, r) {
      const agora = performance.now(), dt = Math.min(.05, (agora - antes) / 1000), T = topo.getBoundingClientRect(); antes = agora;
      // Quem manda na luz: teclado, depois mouse, depois um passeio automático pelos erros.
      const livres = erros.filter(e => !e.classList.contains('ok')), roda = livres.length ? livres : erros;
      const alvo = focado >= 0 ? centro(erros[focado]) : toque ? { x: toque.x + T.left, y: toque.y + T.top } : noTopo && agora - mouse.quando < 5000 ? mouse : centro(roda[calmo ? 0 : Math.floor(agora / 2800) % roda.length]);
      heroi.alvo = alvo; lx.alvo = alvo.x - T.left; ly.alvo = alvo.y - T.top;
      if (!iniciou || calmo) { lx.x = lx.alvo; ly.x = ly.alvo; iniciou = true; }
      for (let k = 0; k < Math.round(dt * 120); k++) { if (arrasta) for (const m of [lx, ly]) { m.x += (m.alvo - m.x) * .14; m.v = 0; } else { lx.passo(1 / 120); ly.passo(1 / 120); } }
      const l = B.naTela(heroi.lampada, p, r), ax = l.x - T.left, ay = l.y - T.top, x = lx.x, y = ly.x, R = T.width < 700 ? 84 : 122, d = Math.hypot(x - ax, y - ay);
      // Cone: duas retas que saem da lente e tangenciam o círculo de luz.
      const a = Math.atan2(y - ay, x - ax), q = 14, abre = d > R ? Math.acos(R / d) : 0, ponta = s => [x - Math.cos(a + s * abre) * R * .93, y - Math.sin(a + s * abre) * R * .93];
      const [ux, uy] = ponta(-1), [vx, vy] = ponta(1);
      facho.setAttribute('d', d > R * 1.1 ? `M${ax - Math.sin(a) * q} ${ay + Math.cos(a) * q}L${ux} ${uy}A${R * .93} ${R * .93} 0 0 1 ${vx} ${vy}L${ax + Math.sin(a) * q} ${ay - Math.cos(a) * q}Z` : '');
      facho.style.opacity = Math.max(0, Math.min(1, (d - R * 1.15) / (R * .5))); grad.setAttribute('cx', ax); grad.setAttribute('cy', ay); grad.setAttribute('r', Math.max(60, d)); poca.setAttribute('cx', x); poca.setAttribute('cy', y); poca.setAttribute('r', R * 1.5);
      // Converte o ponto para o sistema da folha, que é levemente girada.
      const f = acesa.getBoundingClientRect(), g = T.width < 700 ? 0 : -1.5 * Math.PI / 180, w = x + T.left - f.left - f.width / 2, h = y + T.top - f.top - f.height / 2;
      acesa.style.setProperty('--lx', w * Math.cos(g) - h * Math.sin(g) + acesa.offsetWidth / 2 + 'px'); acesa.style.setProperty('--ly', w * Math.sin(g) + h * Math.cos(g) + acesa.offsetHeight / 2 + 'px'); acesa.style.setProperty('--raio', R + 'px');
      const dist = erros.map(e => longe(e, x + T.left, y + T.top)), menor = Math.min(...dist), perto = menor < R * .3 ? dist.indexOf(menor) : -1;
      if (perto !== atual && faltam() && agora > segura) { atual = perto; if (perto < 0) nota.textContent = contagem(faltam()); else if (!erros[perto].classList.contains('ok')) nota.textContent = erros[perto].dataset.nota; }
    } });
    $('#heroi').addEventListener('click', () => { heroi.pula(); heroi.alegra(); });

    // ---- Trio: o personagem reage quando o mouse entra na faixa dele ----
    for (const a of $$('.trio article')) {
      const b = new Bicho(a.dataset.bicho); palco(a.querySelector('.palco'), [b], { altura: 3.3, centro: 1.3 });
      const anima = () => { b.pula(3.6); b.alegra(); b.animo = 1; };
      a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') anima(); }); a.addEventListener('pointerleave', () => b.animo = 0); a.addEventListener('click', anima);
    }

    // ---- Método: o mascote pula de etapa em etapa ----
    const trilha = $('#trilha'), tela = $('#andarilho'), passos = $$('#trilha li'), and = new Bicho('mineiro'); let em = 0; const mx = mola(70, 13), my = mola(70, 13); let posto = false, ult = performance.now();
    const vai = i => { if (i === em) return; em = i; passos.forEach((p, k) => p.classList.toggle('aqui', k === i)); and.pula(4.4); if (i === passos.length - 1) and.alegra(1.6); if (calmo) { pousa(); B.acorda(); } };
    passos[0].classList.add('aqui');
    passos.forEach((p, i) => { p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') vai(i); }); p.addEventListener('focus', () => vai(i)); p.addEventListener('click', () => { vai(i); and.alegra(); }); });
    const deitada = matchMedia('(max-width:820px)');
    const pousa = () => { const p = passos[em]; if (deitada.matches) { mx.alvo = trilha.offsetWidth - tela.offsetWidth + 8; my.alvo = p.offsetTop - 4; } else { mx.alvo = p.offsetLeft + 13 - tela.offsetWidth / 2; my.alvo = -tela.offsetHeight + 7; } if (!posto || calmo) { mx.x = mx.alvo; my.x = my.alvo; posto = true; } tela.style.transform = `translate(${mx.x}px,${my.x}px)`; };
    pousa(); addEventListener('resize', () => { posto = false; pousa(); });
    palco(tela, [and], { altura: 4.6, centro: 2.02, aoDesenhar() { const n = performance.now(), dt = Math.min(.05, (n - ult) / 1000); ult = n; for (let k = 0; k < Math.round(dt * 120); k++) { mx.passo(1 / 120); my.passo(1 / 120); } pousa(); } });
    addEventListener('scroll', () => { if (!deitada.matches) return; let m = 0, melhor = 1e9; passos.forEach((p, i) => { const r = p.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight * .5); if (d < melhor) { melhor = d; m = i; } }); vai(m); }, { passive: true });

    // ---- Turma do rodapé ----
    const fila = [['envelope', .72], ['livro', .8, [COR.terracota]], ['mineiro', 1.12], ['engrenagem', .82, [COR.cafe, COR.creme]], ['carimbo', .78, [COR.creme]], ['cristal', .74, [COR.terracota]]];
    const turma = fila.map(([t, escala, cores]) => new Bicho(t, { escala, cores })), palcoT = palco($('#turma'), turma, { altura: 3.5, centro: 1.42, inclina: 3 });
    const arruma = () => { const r = $('#turma').getBoundingClientRect(), larg = r.width / r.height, vao = 2.25, precisa = vao * 6; palcoT.altura = Math.max(3.5, precisa / larg); palcoT.centro = palcoT.altura / 2 - .32; const v = Math.max(vao, Math.min(2.9, 3.5 * larg / 6)); turma.forEach((b, i) => { b.raiz.position.x = b.sombra.position.x = (i - 2.5) * v; }); };
    arruma(); addEventListener('resize', arruma);
    const onda = () => turma.forEach((b, i) => setTimeout(() => { b.pula(3.4 + Math.random()); b.alegra(1.6); }, i * 80));
    $('#turma').addEventListener('click', onda); $('#chama').addEventListener('pointerenter', onda); $('#chama').addEventListener('focus', onda);
  }
}
