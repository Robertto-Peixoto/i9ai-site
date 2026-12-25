// Personagens 3D da i9AI. Tudo é modelado em código (three.js), sem arquivo de modelo.
// Cada personagem: corpo de "massinha", rosto desenhado sobre a superfície e molas que perseguem o mouse.
const Bichos = (() => {
  const COR = { noite:'#17161A', terracota:'#B5451B', ambar:'#F0A04B', cobre:'#E2823A', argila:'#CB6129', brasa:'#E07B45', cafe:'#3A2C24', creme:'#F6EBD8', papel:'#FFFDF8' };
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = window.THREE;

  let motor;
  try { motor = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
  motor.shadowMap.enabled = true;
  motor.shadowMap.type = T.PCFSoftShadowMap;
  motor.toneMapping = T.NoToneMapping;
  motor.setScissorTest(true);

  // Estúdio de luz: painéis claros que aparecem como reflexo suave na massinha.
  const ambiente = (() => {
    const s = new T.Scene(); s.background = new T.Color('#6b5a4c');
    const painel = (cor, forca, x, y, z, l, a) => { const m = new T.Mesh(new T.PlaneGeometry(l, a), new T.MeshBasicMaterial({ color: new T.Color(cor).multiplyScalar(forca), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    painel('#fff4e2', 5, -4, 6, 4, 6, 4); painel('#ffd9b0', 2.2, 6, 2, 2, 3, 6); painel('#ffffff', 2, 0, 3, -7, 8, 3); painel('#8a5a3c', 1, 0, -6, 0, 12, 12);
    return new T.PMREMGenerator(motor).fromScene(s, .035).texture;
  })();

  // Irregularidade leve na superfície: tira a cara de plástico perfeito.
  const relevo = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { const px = Math.random() * 256, py = Math.random() * 256, r = 4 + Math.random() * 16, g = x.createRadialGradient(px, py, 0, px, py, r), v = Math.random() < .5 ? 255 : 0; g.addColorStop(0, `rgba(${v},${v},${v},.10)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`); x.fillStyle = g; for (const dx of [-256, 0, 256]) { x.setTransform(1, 0, 0, 1, dx, 0); x.fillRect(px - r, py - r, r * 2, r * 2); } x.setTransform(1, 0, 0, 1, 0, 0); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(2, 1); return t;
  })();
  const massa = (cor, extra) => { const m = new T.MeshPhysicalMaterial({ color: cor, roughness: .52, envMap: ambiente, envMapIntensity: .8, clearcoat: .18, clearcoatRoughness: .45, bumpMap: relevo, bumpScale: 1.2, ...extra }); return m; };

  // Superelipsoide: n=2 é bola, n alto vira caixa de cantos macios.
  const forma = (a, b, c, n) => {
    const g = new T.SphereGeometry(1, 64, 44), p = g.attributes.position, q = g.attributes.normal, v = new T.Vector3();
    const f = (k, r) => Math.sign(k) * Math.abs(k / r) ** (n - 1) / r;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const r = (Math.abs(v.x) ** n + Math.abs(v.y) ** n + Math.abs(v.z) ** n) ** (-1 / n);
      p.setXYZ(i, v.x * r * a, v.y * r * b, v.z * r * c);
      v.set(f(p.getX(i), a), f(p.getY(i), b), f(p.getZ(i), c)).normalize(); q.setXYZ(i, v.x, v.y, v.z);
    }
    g.frente = (x, y) => c * Math.max(0, 1 - Math.abs(x / a) ** n - Math.abs(y / b) ** n) ** (1 / n);
    return g;
  };
  // Disco fofo com contorno livre: raio(ângulo) desenha os dentes da engrenagem já arredondados.
  const disco = (raio, esp) => {
    const N = 216, K = 14, pos = [], idx = [];
    for (let k = 0; k <= K * 2; k++) { const f = -Math.PI / 2 + k / (K * 2) * Math.PI, c = Math.cos(f) ** .28, z = Math.sign(Math.sin(f)) * Math.abs(Math.sin(f)) ** .55 * esp; for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2, r = raio(t) * c; pos.push(Math.cos(t) * r, Math.sin(t) * r, z); if (k) { const a = (k - 1) * N + i, b = (k - 1) * N + (i + 1) % N; idx.push(a, b, a + N, b, b + N, a + N); } } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };
  const peca = (pai, geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pai.add(m); return m; };

  // Adesivo: um disco cujos pontos são colados na superfície a cada quadro. É o que faz o olho "deslizar" na pele.
  const ANEIS = 6, VOLTA = 30;
  const adesivo = (pai, cor, opac = 1) => {
    const g = new T.BufferGeometry(), idx = [];
    g.setAttribute('position', new T.BufferAttribute(new Float32Array((ANEIS * VOLTA + 1) * 3), 3));
    for (let i = 0; i < VOLTA; i++) { const j = (i + 1) % VOLTA; idx.push(0, 1 + i, 1 + j); for (let r = 0; r < ANEIS - 1; r++) { const a = 1 + r * VOLTA; idx.push(a + i, a + i + VOLTA, a + j, a + j, a + i + VOLTA, a + j + VOLTA); } }
    g.setIndex(idx);
    const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: cor, transparent: opac < 1, opacity: opac, depthWrite: opac === 1 }));
    m.frustumCulled = false; pai.add(m); return m;
  };
  const colar = (m, frente, cx, cy, l, a, curva, alto) => {
    const p = m.geometry.attributes.position; let k = 0;
    const por = (u, v) => { const x = cx + u * l, y = cy + v * a + curva * (.5 - u * u); p.setXYZ(k++, x, y, frente(x, y) + alto); };
    por(0, 0);
    for (let r = 1; r <= ANEIS; r++) for (let i = 0; i < VOLTA; i++) { const t = i / VOLTA * Math.PI * 2; por(Math.cos(t) * r / ANEIS, Math.sin(t) * r / ANEIS); }
    p.needsUpdate = true;
  };

  const rosto = (pai, frente, o) => {
    const olhos = [adesivo(pai, COR.noite), adesivo(pai, COR.noite)], brilhos = [adesivo(pai, '#fff'), adesivo(pai, '#fff')], boca = adesivo(pai, COR.noite);
    const faces = o.bochecha ? [adesivo(pai, '#EE9A80', .6), adesivo(pai, '#EE9A80', .6)] : [];
    return (gx, gy, abre, feliz) => {
      const dx = gx * o.anda, dy = gy * o.anda * .7, t = o.olho;
      const a = Math.max(t * 1.22 * abre * (1 - feliz * .8), t * .2), l = t * (1 + feliz * .3), c = feliz * t * 1.3;
      [-1, 1].forEach((s, i) => {
        const x = o.x + s * o.vao + dx, y = o.y + dy;
        colar(olhos[i], frente, x, y, l, a, c, .012);
        const b = Math.max(0, abre - .35) * (1 - feliz) * t * .42; brilhos[i].visible = b > .004;
        colar(brilhos[i], frente, x - t * .3, y + t * .45, b, b, 0, .022);
        if (faces[i]) colar(faces[i], frente, o.x + s * o.vao * 1.75 + dx * .6, y - t * 1.9, t * .95, t * .55, 0, .008);
      });
      colar(boca, frente, o.x + dx * .9, o.y - t * 2.15 + dy, t * (.75 + feliz * .35), t * .17, -t * (.75 + feliz * .5), .012);
    };
  };

  const capsula = (r, h) => new T.CapsuleGeometry(r, h, 10, 24);
  const pes = (g, cor, y, x = .34, t = .2) => [-1, 1].forEach(s => peca(g, forma(t, t * .72, t * 1.35, 2.4), massa(cor), s * x, y, .08));

  const elenco = {
    mineiro(raiz, tronco) {
      const pele = massa(COR.creme), casco = massa(COR.terracota, { roughness: .4, clearcoat: .35 }), escuro = massa('#26242a');
      const corpo = forma(1, .95, .92, 2.15); peca(tronco, corpo, pele);
      const cupula = peca(tronco, new T.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), casco, 0, .3, 0); cupula.scale.set(1.07, 1.02, 1.03);
      const aba = peca(tronco, new T.TorusGeometry(1.1, .115, 24, 80), casco, 0, .3, .07); aba.rotation.x = Math.PI / 2 + .04; aba.scale.set(1.02, 1.05, .8);
      const crista = peca(tronco, new T.TorusGeometry(1.0, .13, 20, 60, Math.PI * .93), massa(COR.argila, { roughness: .4 }), 0, .32, 0); crista.rotation.y = Math.PI / 2; crista.rotation.order = 'YXZ'; crista.scale.z = 1.5; crista.rotation.z = .1;
      const lampada = new T.Group(); lampada.position.set(0, .86, .93); lampada.rotation.x = -.42; tronco.add(lampada);
      const aro = peca(lampada, new T.CylinderGeometry(.31, .34, .26, 48), escuro); aro.rotation.x = Math.PI / 2;
      peca(lampada, new T.TorusGeometry(.29, .055, 18, 48), escuro, 0, 0, .13);
      const lente = peca(lampada, new T.SphereGeometry(.27, 32, 24), new T.MeshStandardMaterial({ color: '#c98a35', emissive: '#ffc766', emissiveIntensity: .62, roughness: .2, envMap: ambiente }), 0, 0, .11); lente.scale.z = .45; lente.castShadow = false;
      const bracos = [-1, 1].map(s => { const o = new T.Group(); o.position.set(s * .93, -.12, .1); peca(o, capsula(.17, .42), pele, 0, -.28, 0); o.rotation.z = s * .38; tronco.add(o); return o; });
      [-1, 1].forEach(s => peca(raiz, capsula(.17, .2), escuro, s * .33, -1.0, 0)); pes(raiz, '#26242a', -1.2, .35, .25);
      return { chao: -1.38, lampada: lente, face: rosto(tronco, corpo.frente, { x: 0, y: -.1, vao: .34, olho: .125, anda: .16, bochecha: true }), extra: (t, feliz) => bracos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = s * (.38 + feliz * 2.1 + Math.sin(t * 2 + i) * .04 + feliz * Math.sin(t * 16) * .18); }) };
    },
    livro(raiz, tronco, cor = COR.terracota) {
      const capa = massa(cor), frente = forma(.86, 1.06, .1, 5);
      peca(tronco, frente, capa, 0, 0, .27); peca(tronco, frente, capa, 0, 0, -.27);
      peca(tronco, forma(.15, 1.05, .36, 3.5), capa, -.74, 0, 0); peca(tronco, forma(.84, .98, .22, 9), massa(COR.papel, { roughness: .8 }), -.02, 0, 0);
      pes(raiz, COR.cafe, -1.2);
      const f = (x, y) => .27 + frente.frente(x, y);
      return { chao: -1.35, vira: -.62, face: rosto(tronco, f, { x: .06, y: .16, vao: .29, olho: .115, anda: .12 }) };
    },
    engrenagem(raiz, tronco, cor = COR.cafe, corRosto = COR.ambar) {
      const roda = peca(tronco, disco(t => 1.02 + .17 * Math.tanh(2.6 * Math.sin(t * 9)), .27), massa(cor, { bumpScale: 0 }), 0, 0, -.06);
      const cara = forma(.72, .72, .46, 2.3); peca(tronco, cara, massa(corRosto), 0, 0, .06); pes(raiz, cor, -1.26);
      return { chao: -1.41, face: rosto(tronco, (x, y) => .06 + cara.frente(x, y), { x: 0, y: .1, vao: .25, olho: .11, anda: .12 }), extra: (t, feliz, dt, o) => { o.giro = (o.giro || 0) + dt * (.25 + o.animo * 3.2); roda.rotation.z = o.giro; } };
    },
    carimbo(raiz, tronco, cor = COR.creme) {
      const m = massa(cor), cab = forma(.76, .7, .7, 2.3); peca(tronco, cab, m, 0, .5, 0);
      const perfil = [[.3, .1], [.27, -.2], [.32, -.45], [.55, -.68], [.8, -.78]].map(p => new T.Vector2(...p));
      peca(tronco, new T.LatheGeometry(new T.SplineCurve(perfil).getPoints(24), 48), m);
      peca(tronco, forma(.98, .2, .74, 4), massa(COR.ambar), 0, -.9, 0); peca(tronco, forma(.9, .14, .66, 5), massa(COR.cafe), 0, -1.12, 0);
      return { chao: -1.27, face: rosto(tronco, (x, y) => cab.frente(x, y - .5), { x: 0, y: .6, vao: .27, olho: .115, anda: .13, bochecha: true }) };
    },
    envelope(raiz, tronco, cor = COR.papel) {
      const c = forma(1.16, .8, .24, 6); peca(tronco, c, massa(cor, { roughness: .7 }));
      const s = new T.Shape(); s.moveTo(-1.02, .7); s.quadraticCurveTo(0, .74, 1.02, .7); s.quadraticCurveTo(.5, .3, .1, .1); s.quadraticCurveTo(0, .04, -.1, .1); s.quadraticCurveTo(-.5, .3, -1.02, .7);
      peca(tronco, new T.ExtrudeGeometry(s, { depth: .04, bevelThickness: .035, bevelSize: .03, bevelSegments: 6, curveSegments: 20 }), massa(COR.brasa, { bumpScale: 0 }), 0, 0, .21); pes(raiz, COR.cafe, -.95);
      return { chao: -1.1, face: rosto(tronco, c.frente, { x: 0, y: -.17, vao: .36, olho: .11, anda: .1 }) };
    },
    cristal(raiz, tronco, cor = COR.argila) {
      const g = new T.LatheGeometry([[0, -1.15], [.98, -.4], [.98, .42], [.62, 1.0], [0, 1.02]].map(p => new T.Vector2(...p)), 6).toNonIndexed(); g.computeVertexNormals();
      const m = peca(tronco, g, massa(cor, { flatShading: true, roughness: .22, clearcoat: .7, bumpScale: 0, envMapIntensity: .9 })); m.rotation.y = Math.PI / 6; pes(raiz, COR.cafe, -1.2);
      return { chao: -1.35, face: rosto(tronco, () => .98 * Math.cos(Math.PI / 6), { x: 0, y: .12, vao: .22, olho: .105, anda: .06 }) };
    }
  };

  const sombraTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(20,10,4,.62)'); g.addColorStop(.5, 'rgba(20,10,4,.24)'); g.addColorStop(1, 'rgba(20,10,4,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();

  // Mola: acelera na direção do alvo e perde força com o atrito. Passa um pouco do ponto e volta, como coisa viva.
  const mola = (k, c, v = 0) => ({ x: v, v: 0, alvo: v, passo(dt) { this.v += (k * (this.alvo - this.x) - c * this.v) * dt; this.x += this.v * dt; } });

  const mouse = { x: innerWidth / 2, y: innerHeight / 2, quando: -1e9 };
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.quando = performance.now(); }, { passive: true });
  addEventListener('pointerdown', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.quando = performance.now(); }, { passive: true });

  class Bicho {
    constructor(tipo, { x = 0, escala = 1, cores = [] } = {}) {
      this.raiz = new T.Group(); this.tronco = new T.Group(); this.raiz.add(this.tronco); this.raiz.position.x = x; this.base = escala;
      Object.assign(this, elenco[tipo](this.raiz, this.tronco, ...cores));
      const s = new T.Mesh(new T.PlaneGeometry(3.3, 1.5), new T.MeshBasicMaterial({ map: sombraTex, transparent: true, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.y = this.chao + .01; this.sombra = s;
      this.grupo = new T.Group(); this.grupo.add(this.raiz, s); s.position.x = x; s.scale.setScalar(escala); this.grupo.position.y = -this.chao * escala; s.position.y = this.chao * escala + .01;
      const r = .75 + Math.random() * .6; // cada um reage no seu tempo
      this.yaw = mola(85 * r, 11 * Math.sqrt(r)); this.pit = mola(85 * r, 11 * Math.sqrt(r)); this.amassa = mola(260, 13); this.feliz = mola(150, 18);
      this.y = 0; this.vy = 0; this.animo = 0; this.pisca = 1 + Math.random() * 4; this.ate = 0; this.fase = Math.random() * 9; this.alvo = null;
    }
    pula(f = 4.2) { if (this.y === 0 && !calmo) { this.vy = f; this.amassa.v -= 2.5; } }
    alegra(s = 1.4) { this.ate = performance.now() + s * 1000; }
    olha(cx, cy, agora) {
      let a = this.alvo; if (!a && agora - mouse.quando < 4000) a = mouse;
      if (a) { const e = 340; this.yaw.alvo = Math.atan((a.x - cx) / e) * .62; this.pit.alvo = Math.atan((a.y - cy) / e) * .42; }
      else { const t = agora / 1000 + this.fase; this.yaw.alvo = Math.sin(t * .7) * .4 * Math.sign(Math.sin(t * .23)); this.pit.alvo = Math.sin(t * .5) * .12; }
    }
    passo(dt, t, agora) {
      this.yaw.passo(dt); this.pit.passo(dt); this.feliz.alvo = agora < this.ate ? 1 : 0; this.feliz.passo(dt); this.amassa.passo(dt);
      if (this.vy || this.y) { this.vy -= 15 * dt; this.y += this.vy * dt; if (this.y <= 0) { this.y = 0; this.amassa.v += this.vy * .9; this.vy = 0; } }
      this.pisca -= dt; if (this.pisca < -.16) this.pisca = Math.random() < .2 ? .12 : 2 + Math.random() * 4;
    }
    aplica(dt, t) {
      const f = T.MathUtils.clamp(this.feliz.x, 0, 1), abre = this.pisca < 0 ? Math.abs(this.pisca + .08) / .08 : 1, y = this.yaw.x, p = this.pit.x;
      this.tronco.rotation.set(p, y + (this.vira || 0), -y * .14 + Math.sin(t * 1.3 + this.fase) * .012); this.tronco.position.y = Math.sin(t * 1.9 + this.fase) * .018;
      const a = T.MathUtils.clamp(this.amassa.x + this.vy * .018, -.3, .3), e = this.base; this.raiz.scale.set(e * (1 - a * .55), e * (1 + a), e * (1 - a * .55));
      this.raiz.position.y = this.y + this.chao * this.raiz.scale.y * -1 + this.chao * e; this.sombra.material.opacity = 1 / (1 + this.y * 1.6);
      this.face(T.MathUtils.clamp(y * 1.5, -1, 1), T.MathUtils.clamp(-p * 2, -1, 1), Math.min(1, abre), f);
      this.extra?.(t, f, dt, this);
    }
  }

  // Um só motor WebGL desenha todos os quadros e copia cada um para o <canvas> da sua seção.
  const palcos = [], visto = new IntersectionObserver(es => es.forEach(e => { e.target.palco.visivel = e.isIntersecting; if (e.isIntersecting) acorda(); }), { rootMargin: '80px' });
  // Recebe um <canvas> ou uma caixa .palco. Na caixa, o canvas é criado aqui e passa do topo dela em FOLGA_DO_PULO (fração da altura):
  // sem essa sobra, a borda do canvas corta a cabeça no pulo. A câmera enquadra só a caixa, então tamanho e posição não dependem da folga.
  const FOLGA_DO_PULO = .35;
  const palco = (caixa, lista, { altura = 3.4, centro = 1.45, inclina = 4, aoDesenhar } = {}) => {
    const temCanvas = caixa.tagName === 'CANVAS', folga = temCanvas ? 0 : FOLGA_DO_PULO, tela = temCanvas ? caixa : caixa.appendChild(document.createElement('canvas'));
    if (folga) tela.style.height = (1 + folga) * 100 + '%';
    const cena = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .1, 60), sol = new T.DirectionalLight('#fff3e0', 1.9), fundo = new T.DirectionalLight('#ffb27a', 1.5);
    const larg = Math.max(3, ...lista.map(b => Math.abs(b.raiz.position.x) + 2));
    sol.position.set(-3.5, 6.5, 6); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.radius = 5; sol.shadow.bias = -.0006; sol.shadow.normalBias = .06;
    Object.assign(sol.shadow.camera, { left: -larg, right: larg, top: 4, bottom: -3, near: 1, far: 22 }); fundo.position.set(5, 3, -4);
    cena.add(sol, fundo, new T.HemisphereLight('#fff6ea', '#c08a66', 1.05), ...lista.map(b => b.grupo));
    const p = { tela, caixa, folga, lista, cena, cam, altura, centro, inclina, aoDesenhar, ctx: tela.getContext('2d'), visivel: false }; tela.palco = p; palcos.push(p); visto.observe(tela); return p;
  };
  const v = new T.Vector3(); let anterior = 0, rodando = false, resto = 0;
  const naTela = (b, p, r) => { v.setFromMatrixPosition(b.matrixWorld).project(p.cam); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; };
  const quadro = agora => {
    const vivos = palcos.filter(p => p.visivel); if (!vivos.length || document.hidden) { rodando = false; return; }
    const dt = Math.min(.05, (agora - anterior) / 1000 || .016); anterior = agora; resto = Math.min(.05, resto + dt); const n = Math.floor(resto * 120); resto -= n / 120;
    const dpr = Math.min(2, devicePixelRatio || 1), t = agora / 1000;
    for (const p of vivos) {
      const r = p.tela.getBoundingClientRect(), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr); if (!W || !H) continue;
      if (p.tela.width !== W || p.tela.height !== H) { p.tela.width = W; p.tela.height = H; }
      const c = motor.domElement; if (c.width < W || c.height < H) motor.setSize(Math.max(c.width, W), Math.max(c.height, H), false);
      const faixa = H / (1 + p.folga); p.cam.aspect = W / faixa; p.cam.setViewOffset(W, faixa, 0, faixa - H, W, H); const d = p.altura / 2 / Math.tan(12 * Math.PI / 180), i = p.inclina * Math.PI / 180; p.cam.position.set(0, p.centro + Math.sin(i) * d, Math.cos(i) * d); p.cam.lookAt(0, p.centro, 0); p.cam.updateProjectionMatrix(); p.cam.updateMatrixWorld();
      for (const b of p.lista) { const q = naTela(b.tronco, p, r); if (!calmo) { b.olha(q.x, q.y, agora); for (let k = 0; k < n; k++) b.passo(1 / 120, t, agora); } b.aplica(calmo ? 0 : dt, calmo ? 0 : t); }
      motor.setViewport(0, 0, W, H); motor.setScissor(0, 0, W, H); motor.setClearColor(0, 0); motor.clear(); motor.render(p.cena, p.cam);
      p.ctx.clearRect(0, 0, W, H); p.ctx.drawImage(c, 0, c.height - H, W, H, 0, 0, W, H); p.caixa.classList.add('vivo'); p.aoDesenhar?.(p, r);
    }
    calmo ? rodando = false : requestAnimationFrame(quadro);
  };
  const acorda = () => { if (!rodando) { rodando = true; anterior = performance.now(); requestAnimationFrame(quadro); } };
  addEventListener('visibilitychange', acorda); addEventListener('resize', acorda);
  return { Bicho, palco, COR, mouse, calmo, naTela, acorda, mola };
})();
