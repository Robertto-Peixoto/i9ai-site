/* i9AI · aviso de cookies (Aceitar / Rejeitar)
   Hoje o site não carrega nada opcional (analytics, pixel, chat de terceiros). A escolha fica guardada
   no navegador (localStorage, chave i9ai-cookies) e fica disponível para o futuro:
     window.i9aiConsentimento()  -> 'aceito' | 'rejeitado' | null
     evento 'i9ai:consentimento' no document, com detail = 'aceito' | 'rejeitado'
   REGRA: qualquer script opcional só pode ser carregado quando a escolha for 'aceito'.
   Ao incluir um, liste-o em privacidade.html e mude VERSAO para o aviso aparecer de novo. */
(function(){
  var CHAVE='i9ai-cookies', VERSAO='2026-12-13';
  function ler(){try{var v=JSON.parse(localStorage.getItem(CHAVE)||'null');return v&&v.versao===VERSAO?v.escolha:null}catch(e){return null}}
  window.i9aiConsentimento=ler;
  if(ler()) return;

  var caixa=document.createElement('div');
  caixa.className='aviso'; caixa.setAttribute('role','dialog'); caixa.setAttribute('aria-label','Aviso de cookies'); caixa.setAttribute('aria-live','polite');
  caixa.innerHTML='<p>Usamos cookies para garantir que você tenha a melhor experiência de navegação em nosso site. <a href="privacidade.html#cookies">Saiba mais</a></p>'+
    '<div class="aviso-botoes"><button type="button" data-escolha="aceito">Aceitar</button><button type="button" class="contorno" data-escolha="rejeitado">Rejeitar</button></div>';
  document.body.appendChild(caixa); document.body.classList.add('com-aviso');
  requestAnimationFrame(function(){requestAnimationFrame(function(){caixa.classList.add('mostra');});});

  caixa.addEventListener('click',function(e){
    var escolha=e.target.getAttribute&&e.target.getAttribute('data-escolha'); if(!escolha) return;
    try{localStorage.setItem(CHAVE,JSON.stringify({escolha:escolha,versao:VERSAO,data:new Date().toISOString()}))}catch(err){}
    document.dispatchEvent(new CustomEvent('i9ai:consentimento',{detail:escolha}));
    caixa.classList.remove('mostra'); document.body.classList.remove('com-aviso');
    setTimeout(function(){caixa.remove();},300);
  });
})();
