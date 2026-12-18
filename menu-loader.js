// ==============================
// MENU LOADER + CONTROLES
// ==============================
// DELTA SITE VERSION: V2.18
window.DELTA_SITE_VERSION='V2.18';
// ===== PREFERÊNCIAS DE ACESSIBILIDADE GLOBAIS =====
(function(){
  var KEY='deltaA11yPreferences';
  function apply(){
    try{
      var p=JSON.parse(localStorage.getItem(KEY)||'{}')||{};
      if(!p||typeof p!=='object'||Array.isArray(p))p={};
      var scale=[100,110,120,130].indexOf(Number(p.fontScale))>=0?Number(p.fontScale):100;
      document.documentElement.style.fontSize=scale+'%';
      document.documentElement.setAttribute('data-contrast',p.highContrast?'high':'normal');
      document.documentElement.setAttribute('data-reduce-motion',p.reduceMotion?'true':'false');
    }catch(e){
      document.documentElement.style.fontSize='100%';
      document.documentElement.setAttribute('data-contrast','normal');
      document.documentElement.setAttribute('data-reduce-motion','false');
    }
  }
  window.deltaAplicarAcessibilidade=apply;
  apply();
  window.addEventListener('storage',function(e){if(e.key===KEY)apply()});
  if(!document.getElementById('deltaA11yGlobalStyles')){
    var style=document.createElement('style');style.id='deltaA11yGlobalStyles';
    style.textContent='html[data-reduce-motion="true"] *,html[data-reduce-motion="true"] *::before,html[data-reduce-motion="true"] *::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}html[data-contrast="high"] :is(button,a,input,select,textarea,[tabindex]):focus-visible{outline:3px solid currentColor!important;outline-offset:3px!important}html[data-contrast="high"] :is(button,input,select,textarea){border-width:2px!important}';
    (document.head||document.documentElement).appendChild(style);
  }
})();

(function(){
  function deltaMostrarVersao(){
    if(!document.body||document.getElementById('deltaSiteVersion'))return; if(document.querySelector('.delta-live-version')){document.querySelectorAll('.delta-live-version').forEach(function(v){v.textContent=window.DELTA_SITE_VERSION});return;}
    var el=document.createElement('div');
    el.id='deltaSiteVersion';
    el.textContent=window.DELTA_SITE_VERSION;
    el.title='Versão atual do Delta Prompts';
    el.setAttribute('aria-label','Versão atual do Delta Prompts: '+window.DELTA_SITE_VERSION);
    el.style.cssText='position:fixed;right:'+(window.innerWidth<=900?'70px':'16px')+';top:14px;z-index:99999;padding:7px 11px;border:1px solid #cfd2ff;border-radius:999px;background:#fff;color:#4243bb;font-size:11px;font-weight:900;letter-spacing:.2px;box-shadow:0 5px 16px rgba(20,20,40,.16);pointer-events:none;backdrop-filter:blur(8px);display:block!important;opacity:1!important';
    document.body.appendChild(el);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',deltaMostrarVersao,{once:true});else deltaMostrarVersao();
})();
window.deltaModoPrivadoAtivo=function(){try{return localStorage.getItem('deltaModoPrivado')==='true'}catch(e){return false}};
(function(){try{var p=location.pathname;var isIndex=/\/index\.html$/.test(p)||/\/delta-prompts\/?$/.test(p)||p==='/'||p==='/delta-prompts';if(!isIndex&&!window.deltaModoPrivadoAtivo()){localStorage.setItem('deltaUltimaPagina',JSON.stringify({path:p,ts:Date.now()}))}}catch(e){}})();


// ===== AJUSTE V1.34: controles flutuantes sem sobreposição no celular =====
(function(){
  var s=document.createElement('style');
  s.textContent='@media(max-width:700px){#deltaModoPrivadoBtn{right:12px!important;bottom:248px!important}#deltaCorWrap{right:12px!important;bottom:194px!important}#deltaVoltarTopoBtn{right:12px!important;bottom:140px!important}.delta-install-fab{right:12px!important;bottom:86px!important}}';
  document.head.appendChild(s);
})();

// ===== LOG DE ALTERACOES NAS CONFIGURACOES =====
window.deltaRegistrarLog=function(texto){
  try{
    var log=JSON.parse(localStorage.getItem('deltaLogConfig')||'[]');
    if(!Array.isArray(log))log=[];
    log.unshift({texto:texto,ts:Date.now()});
    if(log.length>30)log=log.slice(0,30);
    localStorage.setItem('deltaLogConfig',JSON.stringify(log));
    window.dispatchEvent(new CustomEvent('delta:log-updated'));
    window.dispatchEvent(new CustomEvent('delta:config-updated'));
  }catch(e){}
};

// ===== HISTÓRICO DAS ÚLTIMAS 5 PÁGINAS VISITADAS =====
(function(){
  try{
    if(window.deltaModoPrivadoAtivo())return;
    var p=location.pathname;
    var isIndex=/\/index\.html$/.test(p)||/\/delta-prompts\/?$/.test(p)||p==='/'||p==='/delta-prompts';
    if(isIndex)return; // nao conta a propria home
    function registrar(){
      if(window.deltaModoPrivadoAtivo())return;
      var titulo=(document.title||'').split('|')[0].trim()||p;
      var hist=[];
      try{var salvo=JSON.parse(localStorage.getItem('deltaHistoricoPaginas')||'[]');if(Array.isArray(salvo))hist=salvo.filter(function(h){return h&&typeof h==='object'&&!Array.isArray(h)&&typeof h.path==='string'})}catch(e){}
      hist=hist.filter(function(h){return h.path!==p}); // remove duplicata, vai pro topo de novo
      hist.unshift({path:p,titulo:titulo,ts:Date.now()});
      if(hist.length>5)hist=hist.slice(0,5);
      try{localStorage.setItem('deltaHistoricoPaginas',JSON.stringify(hist))}catch(e){}
    }
    if(document.title)registrar();else document.addEventListener('DOMContentLoaded',registrar,{once:true});
  }catch(e){}
})();


// ===== CENTRAL DE PÁGINAS: CONTAGEM DE ACESSOS =====
(function(){
  try{
    if(window.deltaModoPrivadoAtivo())return;
    var path=location.pathname;
    if(!path||path==='/delta-prompts/'||path==='/delta-prompts/index.html'||path==='/delta-prompts/central-paginas.html')return;
    if(!/\.html$/i.test(path))return;
    var titulo=(document.title||'').split('|')[0].trim()||path.split('/').pop().replace(/\.html$/i,'').replace(/[-_]/g,' ');
    var chave='deltaPageUsage',dados={};
    try{var salvo=JSON.parse(localStorage.getItem(chave)||'{}');if(salvo&&typeof salvo==='object'&&!Array.isArray(salvo))dados=salvo}catch(e){}
    var anterior=dados[path];if(!anterior||typeof anterior!=='object'||Array.isArray(anterior))anterior={};
    dados[path]={path:path,titulo:titulo,count:(Number(anterior.count)||0)+1,firstSeen:anterior.firstSeen||Date.now(),lastSeen:Date.now()};
    localStorage.setItem(chave,JSON.stringify(dados));
  }catch(e){}
})();

// ===== REGISTRO DE VISITAS (para o painel Meus Numeros) =====
(function(){
  try{
    if(window.deltaModoPrivadoAtivo())return;
    var hoje=new Date().toISOString().slice(0,10);
    var dias=[];
    try{var salvo=JSON.parse(localStorage.getItem('deltaVisitDates')||'[]');if(Array.isArray(salvo))dias=salvo.filter(function(d){return typeof d==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(d)})}catch(e){}
    if(dias[dias.length-1]!==hoje){
      dias.push(hoje);
      if(dias.length>120)dias=dias.slice(-120);
      localStorage.setItem('deltaVisitDates',JSON.stringify(dias));
    }
  }catch(e){}
})();

// ===== MODO PRIVADO =====
(function(){
  function estaAtivo(){return window.deltaModoPrivadoAtivo()}
  function alternar(){
    var novo=!estaAtivo();
    try{localStorage.setItem('deltaModoPrivado',novo?'true':'false')}catch(e){}
    atualizarBotao();
    mostrarAvisoModoPrivado(novo);
  }
  var btn;
  function atualizarBotao(){
    if(!btn)return;
    var ativo=estaAtivo();
    btn.textContent=ativo?'🕶️':'👓';
    btn.title=ativo?'Modo Privado ativo — clique para desativar':'Ativar Modo Privado (navegar sem registrar histórico)';
    btn.setAttribute('aria-label',ativo?'Desativar Modo Privado':'Ativar Modo Privado');
    btn.style.background=ativo?'#1f2937':'#fff';
    btn.style.color=ativo?'#fff':'#1f2937';
  }
  function mostrarAvisoModoPrivado(ativo){
    var t=document.createElement('div');
    t.textContent=ativo?'🕶️ Modo Privado ativado — nada do que você fizer agora fica registrado':'👓 Modo Privado desativado — voltando ao normal';
    t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1f2937;color:#fff;padding:12px 18px;border-radius:12px;z-index:9999;font-size:13px;font-weight:700;max-width:90vw;text-align:center';
    document.body.appendChild(t);
    setTimeout(function(){t.style.transition='.3s';t.style.opacity='0';setTimeout(function(){t.remove()},300)},2400);
  }
  function criarBotao(){
    if(document.getElementById('deltaModoPrivadoBtn'))return;
    btn=document.createElement('button');
    btn.type='button';btn.id='deltaModoPrivadoBtn';
    btn.style.cssText='position:fixed;right:30px;bottom:330px;z-index:1400;width:44px;height:44px;border-radius:50%;border:1px solid #e5e7eb;cursor:pointer;font-size:19px;box-shadow:0 8px 20px rgba(20,20,40,.14)';
    btn.addEventListener('click',alternar);
    document.body.appendChild(btn);
    atualizarBotao();
  }
  if(document.body)criarBotao();else document.addEventListener('DOMContentLoaded',criarBotao,{once:true});
})();

// ===== COR DE DESTAQUE PERSONALIZADA =====
(function(){
  var CORES={roxo:'#5b5ce2',verde:'#16a34a',azul:'#2563eb',rosa:'#e11d48',laranja:'#ea580c'};
  function lerCor(){try{return localStorage.getItem('deltaCorDestaque')||'roxo'}catch(e){return'roxo'}}
  function aplicarCor(nome){
    var hex=CORES[nome]||CORES.roxo;
    document.documentElement.style.setProperty('--delta-accent',hex);
    try{localStorage.setItem('deltaCorDestaque',nome)}catch(e){}
    var toggle=document.querySelector('.theme-toggle');
    if(toggle)toggle.style.setProperty('background',hex,'important');
    var barra=document.getElementById('deltaProgressBar');
    if(barra)barra.style.background='linear-gradient(90deg,'+hex+','+hex+')';
    var ms=document.getElementById('deltaModoSimplesBtn');
    if(ms&&ms.textContent.indexOf('Ligado')!==-1)ms.style.setProperty('background',hex,'important');
  }
  aplicarCor(lerCor());
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){aplicarCor(lerCor())},{once:true})}
  else{setTimeout(function(){aplicarCor(lerCor())},50)}
  function criarSeletor(){
    if(document.getElementById('deltaCorBtn'))return;
    var wrap=document.createElement('div');
    wrap.id='deltaCorWrap';
    wrap.style.cssText='position:fixed;right:30px;bottom:210px;z-index:1400';
    var btn=document.createElement('button');
    btn.type='button';btn.id='deltaCorBtn';btn.title='Escolher cor de destaque';btn.setAttribute('aria-label','Escolher cor de destaque');btn.textContent='🎨';
    btn.style.cssText='width:44px;height:44px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;font-size:18px;cursor:pointer;box-shadow:0 8px 20px rgba(20,20,40,.14)';
    var painel=document.createElement('div');
    painel.style.cssText='display:none;position:absolute;bottom:52px;right:0;background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:10px;box-shadow:0 12px 30px rgba(20,20,40,.18);gap:8px;flex-wrap:wrap;width:150px';
    Object.keys(CORES).forEach(function(nome){
      var sw=document.createElement('button');
      sw.type='button';sw.title=nome;sw.setAttribute('aria-label','Cor de destaque: '+nome);
      sw.style.cssText='width:28px;height:28px;border-radius:50%;border:2px solid #fff;outline:2px solid #e5e7eb;background:'+CORES[nome]+';cursor:pointer;margin:3px';
      sw.onclick=function(){aplicarCor(nome);painel.style.display='none';if(window.deltaRegistrarLog)window.deltaRegistrarLog('🎨 Mudou a cor de destaque para '+nome)};
      painel.appendChild(sw);
    });
    painel.style.display='flex';
    var painelOculto=document.createElement('div');
    painelOculto.appendChild(painel);
    btn.onclick=function(){painel.style.display=(painel.style.display==='none')?'flex':'none'};
    painel.style.display='none';
    wrap.appendChild(btn);
    wrap.appendChild(painel);
    document.body.appendChild(wrap);
    document.addEventListener('click',function(e){if(!wrap.contains(e.target))painel.style.display='none'});
  }
  if(document.body)criarSeletor();else document.addEventListener('DOMContentLoaded',criarSeletor,{once:true});
})();

// ===== CRONÔMETRO DE SESSÃO =====
(function(){
  var CHAVE='deltaSessaoInicio';
  var inicio=(function(){
    try{
      var v=sessionStorage.getItem(CHAVE);
      var salvo=Number(v);
      if(Number.isFinite(salvo)&&salvo>0)return salvo;
      var agora=Date.now();
      sessionStorage.setItem(CHAVE,String(agora));
      return agora;
    }catch(e){return Date.now()}
  })();
  function criarIndicador(){
    if(document.getElementById('deltaCronometro'))return;
    var estilo=document.createElement('style');
    estilo.textContent='#deltaCronometro{position:fixed;right:16px;top:52px;z-index:900;background:rgba(255,255,255,.92);border:1px solid #e5e7eb;border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:800;color:#667085;box-shadow:0 4px 12px rgba(20,20,40,.08);pointer-events:none;display:none}@media(min-width:900px){#deltaCronometro{display:block}}';
    document.head.appendChild(estilo);
    var el=document.createElement('div');
    el.id='deltaCronometro';
    document.body.appendChild(el);
    atualizar();
    setInterval(atualizar,30000);
  }
  function atualizar(){
    var el=document.getElementById('deltaCronometro');
    if(!el)return;
    var min=Math.floor((Date.now()-inicio)/60000);
    el.textContent=min<1?'⏱️ Você chegou agora':'⏱️ Você está aqui há '+min+' min';
  }
  if(document.body)criarIndicador();else document.addEventListener('DOMContentLoaded',criarIndicador,{once:true});
})();

// ===== VOLTAR AO TOPO =====
(function(){
  function criarBotao(){
    if(document.getElementById('deltaVoltarTopoBtn'))return;
    var btn=document.createElement('button');
    btn.type='button';
    btn.id='deltaVoltarTopoBtn';
    btn.title='Voltar ao topo';
    btn.setAttribute('aria-label','Voltar ao topo');
    btn.textContent='⬆️';
    btn.style.cssText='position:fixed;right:30px;bottom:150px;z-index:1400;width:44px;height:44px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;color:#172033;font-size:18px;cursor:pointer;box-shadow:0 8px 20px rgba(20,20,40,.14);display:none;align-items:center;justify-content:center';
    btn.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
    document.body.appendChild(btn);
    window.addEventListener('scroll',function(){btn.style.display=window.scrollY>500?'flex':'none'},{passive:true});
  }
  if(document.body)criarBotao();else document.addEventListener('DOMContentLoaded',criarBotao,{once:true});
})();

// ===== ATALHO DE TECLADO "/" PARA FOCAR NA BUSCA =====
(function(){
  document.addEventListener('keydown',function(e){
    if(e.key!=='/')return;
    var alvo=e.target;
    var tag=alvo&&alvo.tagName;
    if(tag==='INPUT'||tag==='TEXTAREA'||(alvo&&alvo.isContentEditable))return;
    var busca=document.getElementById('busca')||document.querySelector('input[type="search"]');
    if(busca){e.preventDefault();busca.focus()}
  });
})();

// ===== PWA: manifest, service worker e icones (instalar como app) =====
(function(){
  try{
    if(!document.querySelector('link[rel="manifest"]')){
      var link=document.createElement('link');
      link.rel='manifest';
      link.href='/delta-prompts/manifest.json';
      document.head.appendChild(link);
    }
    if(!document.querySelector('meta[name="theme-color"]')){
      var tema=document.createElement('meta');
      tema.name='theme-color';
      tema.content='#5b5ce2';
      document.head.appendChild(tema);
    }
    if(!document.querySelector('link[rel="apple-touch-icon"]')){
      var appleIcon=document.createElement('link');
      appleIcon.rel='apple-touch-icon';
      appleIcon.href='/delta-prompts/apple-touch-icon.png';
      document.head.appendChild(appleIcon);
    }
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('/delta-prompts/sw.js?v=20261008-v45',{updateViaCache:'none'}).catch(function(){});
    }
  }catch(e){}
})();

// ===== PWA: botao de instalar o app =====
(function(){
  var eventoInstalacao=null;
  window.addEventListener('beforeinstallprompt',function(e){
    e.preventDefault();
    eventoInstalacao=e;
    mostrarBotao();
  });
  window.addEventListener('appinstalled',function(){
    esconderBotao();
    try{localStorage.setItem('deltaAppInstalado','true')}catch(err){}
  });
  function mostrarBotao(){
    try{if(localStorage.getItem('deltaAppInstalado')==='true')return}catch(e){}
    if(document.getElementById('deltaInstalarBtn'))return;
    var btn=document.createElement('button');
    btn.type='button';btn.id='deltaInstalarBtn';
    btn.className='delta-install-fab';
    btn.setAttribute('aria-label','Instalar Delta Prompts como aplicativo');
    btn.title='Instalar Delta Prompts como aplicativo';
    btn.textContent='📲';
    btn.addEventListener('click',function(){
      if(!eventoInstalacao)return;
      btn.disabled=true;
      eventoInstalacao.prompt();
      eventoInstalacao.userChoice.then(function(){eventoInstalacao=null;esconderBotao()});
    });
    document.body.appendChild(btn);
  }
  function esconderBotao(){var btn=document.getElementById('deltaInstalarBtn');if(btn)btn.remove()}
})();

// ===== BARRA DE PROGRESSO DE LEITURA =====
(function(){
  function montar(){
    if(document.getElementById('deltaProgressBar'))return;
    var bar=document.createElement('div');
    bar.id='deltaProgressBar';
    bar.style.cssText='position:fixed;top:0;left:0;height:4px;background:linear-gradient(90deg,#5b5ce2,#7a5bff);width:0%;z-index:2000;transition:width .12s linear;pointer-events:none';
    document.body.appendChild(bar);
  }
  function atualizar(){
    var bar=document.getElementById('deltaProgressBar');
    if(!bar)return;
    var alturaTotal=document.documentElement.scrollHeight-window.innerHeight;
    var progresso=alturaTotal>0?(window.scrollY/alturaTotal)*100:0;
    bar.style.width=Math.min(100,Math.max(0,progresso))+'%';
  }
  if(document.body)montar();else document.addEventListener('DOMContentLoaded',montar,{once:true});
  window.addEventListener('scroll',atualizar,{passive:true});
  window.addEventListener('resize',atualizar);
  document.addEventListener('DOMContentLoaded',atualizar);
  setTimeout(atualizar,500);
})();

// ===== MODO LEITURA (aumenta a fonte dos prompts para ler melhor) =====
(function(){
  function lerAtivo(){try{return localStorage.getItem('deltaModoLeitura')==='true'}catch(e){return false}}
  function aplicar(ativo){document.documentElement.setAttribute('data-modo-leitura',ativo?'true':'false');try{localStorage.setItem('deltaModoLeitura',ativo?'true':'false')}catch(e){}}
  aplicar(lerAtivo());
  function criarBotao(){
    if(document.getElementById('deltaModoLeituraBtn'))return;
    var btn=document.createElement('button');
    btn.type='button';
    btn.id='deltaModoLeituraBtn';
    btn.title='Modo Leitura: aumenta o texto dos prompts para ler melhor';
    function atualizarTexto(){var lig=lerAtivo();btn.textContent=lig?'🔍 Leitura: Ligado':'🔍 Modo Leitura';btn.setAttribute('aria-label',lig?'Desativar Modo Leitura':'Ativar Modo Leitura');btn.style.background=lig?'#0891b2':'#fff';btn.style.color=lig?'#fff':'#172033'}
    btn.style.cssText='position:fixed;left:14px;bottom:66px;z-index:1400;border:1px solid #e5e7eb;border-radius:999px;padding:9px 15px;font-weight:800;font-size:13px;cursor:pointer;box-shadow:0 8px 20px rgba(20,20,40,.14)';
    atualizarTexto();
    btn.onclick=function(){aplicar(!lerAtivo());atualizarTexto()};
    document.body.appendChild(btn);
  }
  if(document.body)criarBotao();else document.addEventListener('DOMContentLoaded',criarBotao,{once:true});
})();

// ===== PREENCHIMENTO AUTOMÁTICO UNIVERSAL (dados salvos em Configuração) =====
(function(){
  var MAPA={
    empresa:/EMPRESA|NEGÓCIO|NEGOCIO|MARCA/i,
    produto:/PRODUTO|SERVIÇO|SERVICO/i,
    publico:/PÚBLICO|PUBLICO|AUDIÊNCIA|AUDIENCIA/i,
    cargo:/CARGO|PROFISSÃO|PROFISSAO/i
  };
  function lerDados(){try{return JSON.parse(localStorage.getItem('deltaDadosPadrao'))||{}}catch(e){return{}}}
  function preencherCampo(input){
    if(input.dataset.autoPreenchido||input.value)return;
    var label=input.closest('.campo-label,label');
    if(!label)return;
    var texto=(label.textContent||'').toUpperCase();
    var dados=lerDados();
    for(var chave in MAPA){
      if(MAPA[chave].test(texto)&&dados[chave]){
        input.value=dados[chave];
        input.dataset.autoPreenchido='1';
        input.style.background='#f0fdf4';
        setTimeout(function(){input.style.background=''},1500);
        break;
      }
    }
  }
  function escanear(){document.querySelectorAll('.campo-label input, .campos-preenchimento input').forEach(preencherCampo)}
  var t=null;
  function agendar(delay){clearTimeout(t);t=setTimeout(escanear,delay||300)}
  setTimeout(escanear,850);
  document.addEventListener('click',function(){agendar(300)},true);
  document.addEventListener('input',function(){agendar(500)},true);
})();

// ===== PREENCHER POR VOZ (nos campos editaveis dos prompts) =====
(function(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)return; // navegador sem suporte, nao adiciona o botao
  function criarBotaoMic(input){
    if(input.dataset.micAdicionado)return;
    input.dataset.micAdicionado='1';
    var btn=document.createElement('button');
    btn.type='button';
    btn.title='Preencher por voz';
    btn.setAttribute('aria-label','Preencher campo por voz');
    btn.textContent='🎤';
    btn.style.cssText='border:1px solid #e5e7eb;background:#fff;border-radius:9px;padding:0 12px;cursor:pointer;font-size:15px;flex:0 0 auto;margin-left:6px';
    var linha=document.createElement('div');
    linha.style.cssText='display:flex;align-items:center;gap:0';
    input.parentNode.insertBefore(linha,input);
    linha.appendChild(input);
    linha.appendChild(btn);
    btn.addEventListener('click',function(){
      var rec=new SR();
      rec.lang='pt-BR';
      rec.interimResults=false;
      btn.textContent='🔴';
      btn.setAttribute('aria-label','Gravando voz');
      btn.disabled=true;
      rec.onresult=function(ev){
        var texto=ev.results[0][0].transcript;
        input.value=input.value?input.value+' '+texto:texto;
        input.dispatchEvent(new Event('input',{bubbles:true}));
      };
      rec.onerror=function(){btn.textContent='🎤';btn.setAttribute('aria-label','Preencher campo por voz');btn.disabled=false};
      rec.onend=function(){btn.textContent='🎤';btn.setAttribute('aria-label','Preencher campo por voz');btn.disabled=false};
      try{rec.start()}catch(e){btn.textContent='🎤';btn.setAttribute('aria-label','Preencher campo por voz');btn.disabled=false}
    });
  }
  function escanear(){document.querySelectorAll('.campo-label input').forEach(criarBotaoMic)}
  var t=null;
  function agendar(delay){clearTimeout(t);t=setTimeout(escanear,delay||300)}
  setTimeout(escanear,900);
  document.addEventListener('click',function(){agendar(300)},true);
  document.addEventListener('input',function(){agendar(500)},true);
})();

// ===== OUVIR PROMPT EM ÁUDIO (por card, em qualquer pagina) =====
(function(){
  if(!('speechSynthesis' in window))return; // navegador sem suporte, nao adiciona o botao
  var falando=null;
  function pararTudo(){try{speechSynthesis.cancel()}catch(e){}if(falando)falando.textContent='🔊 Ouvir';falando=null}
  function criarBotaoOuvir(favBtn){
    var acoes=favBtn.closest('.acoes');
    if(!acoes||acoes.querySelector('.delta-ouvir-btn'))return;
    var b=document.createElement('button');
    b.type='button';b.className='delta-ouvir-btn';
    b.style.cssText='flex:1 1 100px;border:0;border-radius:11px;padding:10px;font-weight:800;cursor:pointer;font-size:inherit;background:#e0f2fe;color:#0369a1';
    b.textContent='🔊 Ouvir';
    b.addEventListener('click',function(){
      var card=favBtn.closest('.card')||favBtn.closest('[id^="card-"]');
      if(!card)return;
      var texto=card.querySelector('.prompt-text,pre');
      if(!texto)return;
      if(falando===b){pararTudo();return}
      pararTudo();
      var utter=new SpeechSynthesisUtterance(texto.textContent.trim());
      utter.lang='pt-BR';
      utter.onend=function(){if(falando===b){b.textContent='🔊 Ouvir';falando=null}};
      utter.onerror=function(){if(falando===b){b.textContent='🔊 Ouvir';falando=null}};
      falando=b;
      b.textContent='⏸️ Parar';
      speechSynthesis.speak(utter);
    });
    acoes.appendChild(b);
  }
  function escanearOuvir(){document.querySelectorAll('[data-acao="favoritar"]').forEach(criarBotaoOuvir)}
  var to=null;
  function agendarOuvir(delay){clearTimeout(to);to=setTimeout(escanearOuvir,delay||300)}
  setTimeout(escanearOuvir,1000);
  document.addEventListener('click',function(e){if(!e.target.closest('.delta-ouvir-btn'))agendarOuvir(300)},true);
  document.addEventListener('change',function(){agendarOuvir(300)},true);
  window.addEventListener('beforeunload',pararTudo);
})();

// ===== EXPORTAR PROMPT EM PDF (por card, em qualquer pagina) =====
(function(){
  var jsPDFPromise=null;
  function carregarJsPDF(){
    if(jsPDFPromise)return jsPDFPromise;
    jsPDFPromise=new Promise(function(resolve,reject){
      if(window.jspdf&&window.jspdf.jsPDF){resolve(window.jspdf.jsPDF);return}
      var script=document.createElement('script');
      script.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.onload=function(){resolve(window.jspdf.jsPDF)};
      script.onerror=reject;
      document.head.appendChild(script);
    });
    return jsPDFPromise;
  }
  function gerarPDF(titulo,texto,btn){
    var textoOriginal=btn.textContent;
    btn.textContent='⏳';
    carregarJsPDF().then(function(jsPDF){
      var doc=new jsPDF({unit:'pt',format:'a4'});
      var margem=48,largura=595-margem*2,y=0;
      doc.setFillColor(91,92,226);
      doc.rect(0,0,595,70,'F');
      doc.setTextColor(255,255,255);
      doc.setFont('helvetica','bold');
      doc.setFontSize(18);
      doc.text('Δ Delta Prompts',margem,44);
      y=110;
      doc.setTextColor(20,20,30);
      doc.setFont('helvetica','bold');
      doc.setFontSize(15);
      var linhasTitulo=doc.splitTextToSize(titulo.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'').trim(),largura);
      doc.text(linhasTitulo,margem,y);
      y+=linhasTitulo.length*20+16;
      doc.setDrawColor(230,230,235);
      doc.line(margem,y,595-margem,y);
      y+=26;
      doc.setFont('helvetica','normal');
      doc.setFontSize(11);
      doc.setTextColor(50,50,60);
      var linhas=doc.splitTextToSize(texto,largura);
      linhas.forEach(function(linha){
        if(y>780){doc.addPage();y=48}
        doc.text(linha,margem,y);
        y+=15;
      });
      doc.setFontSize(9);
      doc.setTextColor(150,150,160);
      doc.text('jhoncorretor2025-blip.github.io/delta-prompts',margem,820);
      var nomeArquivo=titulo.replace(/[^a-zA-Z0-9]+/g,'-').toLowerCase().slice(0,50)+'.pdf';
      doc.save(nomeArquivo);
      btn.textContent=textoOriginal;
    }).catch(function(){btn.textContent=textoOriginal;alert('Não foi possível gerar o PDF agora. Tente novamente.')});
  }
  function criarBotaoPDF(favBtn){
    var acoes=favBtn.closest('.acoes');
    if(!acoes||acoes.querySelector('.delta-pdf-btn'))return;
    var id=favBtn.dataset.id;
    if(!id)return;
    var b=document.createElement('button');
    b.type='button';b.className='delta-pdf-btn';
    b.style.cssText='flex:1 1 100px;border:0;border-radius:11px;padding:10px;font-weight:800;cursor:pointer;font-size:inherit;background:#fee2e2;color:#b91c1c';
    b.textContent='📄 PDF';
    b.addEventListener('click',function(){
      var card=favBtn.closest('.card')||favBtn.closest('[id^="card-"]');
      if(!card)return;
      var h=card.querySelector('h3');
      var texto=card.querySelector('.prompt-text,pre');
      if(!h||!texto)return;
      gerarPDF(h.textContent.trim(),texto.textContent.trim(),b);
    });
    acoes.appendChild(b);
  }
  function escanearPDF(){document.querySelectorAll('[data-acao="favoritar"]').forEach(criarBotaoPDF)}
  var tp=null;
  function agendarPDF(delay){clearTimeout(tp);tp=setTimeout(escanearPDF,delay||300)}
  setTimeout(escanearPDF,950);
  document.addEventListener('click',function(){agendarPDF(300)},true);
  document.addEventListener('change',function(){agendarPDF(300)},true);
  document.addEventListener('input',function(){agendarPDF(450)},true);
})();

// ===== NAVEGAÇÃO POR TECLADO ENTRE PROMPTS =====
(function(){
  var indiceAtual=-1;
  function estaDigitando(){var a=document.activeElement;return a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.isContentEditable)}
  function pegarCards(){return [].slice.call(document.querySelectorAll('.card, .prompt-card'))}
  function limparDestaqueTeclado(){document.querySelectorAll('.teclado-foco').forEach(function(c){c.classList.remove('teclado-foco')})}
  function focarCard(idx,cards){
    if(!cards.length)return;
    idx=Math.max(0,Math.min(idx,cards.length-1));
    limparDestaqueTeclado();
    var card=cards[idx];
    card.classList.add('teclado-foco');
    card.scrollIntoView({behavior:'smooth',block:'center'});
    indiceAtual=idx;
  }
  document.addEventListener('keydown',function(e){
    if(estaDigitando())return;
    var teclas=['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Enter'];
    if(teclas.indexOf(e.key)===-1)return;
    var cards=pegarCards();
    if(!cards.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();focarCard(indiceAtual+1,cards)}
    else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();focarCard(indiceAtual-1,cards)}
    else if(e.key==='Enter'&&indiceAtual>=0&&cards[indiceAtual]){
      var card=cards[indiceAtual];
      var btnCopiar=card.querySelector('[data-acao="copiar"], .copiar')||[].slice.call(card.querySelectorAll('button')).find(function(b){return /copiar/i.test(b.textContent)&&!/sugest/i.test(b.textContent)});
      if(btnCopiar){e.preventDefault();btnCopiar.click()}
    }
  });
  var estilo=document.createElement('style');
  estilo.textContent='.teclado-foco{outline:3px solid #5b5ce2!important;outline-offset:3px}';
  document.head.appendChild(estilo);
})();

// ===== FIXAR PROMPT NO TOPO (funciona em qualquer pagina com botao de favoritar) =====
(function(){
  function _loadPins(){try{return JSON.parse(localStorage.getItem('deltaPins'))||[]}catch(e){return[]}}
  function _savePins(l){try{localStorage.setItem('deltaPins',JSON.stringify(l))}catch(e){}}
  function isPinned(id){return _loadPins().indexOf(id)!==-1}
  function estiloBotao(b,fixado){b.textContent=fixado?'📌 Fixado':'📌 Fixar';b.style.background=fixado?'#fef3c7':'#f1f5f9';b.style.color=fixado?'#b45309':'#475467'}
  function togglePin(id){var l=_loadPins();var idx=l.indexOf(id);if(idx===-1)l.unshift(id);else l.splice(idx,1);_savePins(l)}
  function criarBotaoPin(id){
    var b=document.createElement('button');
    b.type='button';b.className='delta-pin-btn';b.dataset.pinId=id;
    b.style.cssText='flex:1 1 100px;border:0;border-radius:11px;padding:10px;font-weight:800;cursor:pointer;font-size:inherit';
    estiloBotao(b,isPinned(id));
    b.onclick=function(){togglePin(id);estiloBotao(b,isPinned(id));reordenar()};
    return b;
  }
  function injetarBotoes(){
    document.querySelectorAll('[data-acao="favoritar"]').forEach(function(favBtn){
      var acoes=favBtn.closest('.acoes');
      if(!acoes||acoes.querySelector('.delta-pin-btn'))return;
      var id=favBtn.dataset.id;
      if(!id)return;
      acoes.insertBefore(criarBotaoPin(id),favBtn.nextSibling);
    });
  }
  function reordenar(){
    var pins=_loadPins();
    if(!pins.length)return;
    var vistos=[];
    document.querySelectorAll('.delta-pin-btn').forEach(function(btn){
      var card=btn.closest('.card')||btn.closest('[id^="card-"]');
      if(!card||!card.parentElement)return;
      if(vistos.indexOf(card.parentElement)!==-1)return;
      vistos.push(card.parentElement);
    });
    vistos.forEach(function(cont){
      var filhosComPin=[].slice.call(cont.children).filter(function(el){return el.querySelector&&el.querySelector('.delta-pin-btn')});
      var fixados=filhosComPin.filter(function(el){var b=el.querySelector('.delta-pin-btn');return pins.indexOf(b.dataset.pinId)!==-1});
      var ordemFixados=fixados.slice().sort(function(a,b){var ba=a.querySelector('.delta-pin-btn').dataset.pinId,bb=b.querySelector('.delta-pin-btn').dataset.pinId;return pins.indexOf(ba)-pins.indexOf(bb)});
      ordemFixados.slice().reverse().forEach(function(el){cont.prepend(el)});
    });
  }
  function rodar(){injetarBotoes();reordenar()}
  var t=null;
  function agendarRodada(delay){clearTimeout(t);t=setTimeout(rodar,delay||300)}
  setTimeout(rodar,900);
  document.addEventListener('click',function(){agendarRodada(250)},true);
  document.addEventListener('change',function(){agendarRodada(250)},true);
  document.addEventListener('input',function(){agendarRodada(450)},true);
})();
(function(){
  function lerModoSimples(){try{return localStorage.getItem('deltaModoSimples')==='true'}catch(e){return false}}
  function aplicar(ativo){document.documentElement.setAttribute('data-modo-simples',ativo?'true':'false');try{localStorage.setItem('deltaModoSimples',ativo?'true':'false')}catch(e){}}
  var ativo=lerModoSimples();
  aplicar(ativo);
  if(ativo){
    setTimeout(function(){
      var btn=document.querySelector('#filtrosNivel [data-nivel="basico"], .filtro-nivel [data-nivel="basico"], [id^="filtrosNivel"] [data-nivel="basico"]');
      if(btn&&!btn.classList.contains('ativo'))btn.click();
    },700);
  }
  function criarBotao(){
    if(document.getElementById('deltaModoSimplesBtn'))return;
    var btn=document.createElement('button');
    btn.type='button';
    btn.id='deltaModoSimplesBtn';
    btn.title='Modo Simples: letras maiores e só o essencial, ótimo para quem está começando';
    function atualizarTexto(){var lig=lerModoSimples();btn.textContent=lig?'🧓 Modo Simples: Ligado':'🧓 Modo Simples';btn.style.background=lig?'#16a34a':'#fff';btn.style.color=lig?'#fff':'#172033'}
    btn.style.cssText='position:fixed;left:14px;bottom:14px;z-index:1400;border:1px solid #e5e7eb;border-radius:999px;padding:11px 18px;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 8px 20px rgba(20,20,40,.14)';
    atualizarTexto();
    btn.onclick=function(){aplicar(!lerModoSimples());atualizarTexto();location.reload()};
    document.body.appendChild(btn);
  }
  if(document.body)criarBotao();else document.addEventListener('DOMContentLoaded',criarBotao,{once:true});
})();
(function(){
  var st=document.createElement('style');st.textContent='.delta-bottom-nav{display:none}@media(max-width:760px){.delta-bottom-nav{display:grid;grid-template-columns:repeat(4,1fr);position:fixed;z-index:1000;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));background:#fff;border:1px solid #e5e7eb;border-radius:17px;box-shadow:0 12px 35px rgba(25,28,65,.18);overflow:hidden}.delta-bottom-nav a,.delta-bottom-nav button{border:0;background:#fff;padding:10px 4px;text-align:center;text-decoration:none;color:#202236;font-size:11px;font-weight:800;font-family:inherit;cursor:pointer}.delta-bottom-nav span{display:block;font-size:20px;margin-bottom:2px}body:has(.delta-bottom-nav){padding-bottom:calc(78px + env(safe-area-inset-bottom))}}[data-theme="dark"] .delta-bottom-nav,[data-theme="dark"] .delta-bottom-nav a,[data-theme="dark"] .delta-bottom-nav button{background:var(--bg-card,#16213e);border-color:rgba(255,255,255,.12);color:var(--text-primary,#eaeaea)}.delta-bottom-nav a.active,.delta-bottom-nav button.active{background:#eef2ff;color:#5b5ce2;font-weight:900}.delta-bottom-nav [aria-current="page"]{box-shadow:inset 0 0 0 1px rgba(91,92,226,.12)}';document.head.appendChild(st);
  if(document.querySelector('.delta-bottom-nav'))return;
  var nav=document.createElement('nav');
  nav.className='delta-bottom-nav';
  nav.setAttribute('aria-label','Navegação rápida');
  nav.innerHTML='<a data-nav-home href="/delta-prompts/index.html"><span aria-hidden="true">🏠</span>Início</a><a data-nav-search href="/delta-prompts/index.html#buscar"><span aria-hidden="true">🔎</span>Buscar</a><a data-nav-fav href="/delta-prompts/favoritos.html"><span aria-hidden="true">❤️</span>Favoritos</a><button type="button"><span aria-hidden="true">☰</span>Menu</button>';
  var path=(window.location.pathname||'').replace(/\/+$/,'/')||'/';
  var isHome=/\/delta-prompts\/?$/.test(path)||/\/delta-prompts\/index\.html$/.test(path);
  var isFav=/\/delta-prompts\/favoritos\.html$/.test(path);
  var homeLink=nav.querySelector('[data-nav-home]'),searchLink=nav.querySelector('[data-nav-search]'),favLink=nav.querySelector('[data-nav-fav]');
  if(homeLink&&isHome&&location.hash!=='#buscar'){homeLink.classList.add('active');homeLink.setAttribute('aria-current','page')}
  if(searchLink&&isHome&&location.hash==='#buscar'){searchLink.classList.add('active');searchLink.setAttribute('aria-current','page')}
  if(favLink&&isFav){favLink.classList.add('active');favLink.setAttribute('aria-current','page')}
  function anexar(){
    document.body.appendChild(nav);
    var btnMenu=nav.querySelector('button');
    btnMenu.addEventListener('click',function(){
      var toggle=document.querySelector('.menu-toggle');
      if(toggle)toggle.click();
    });
  }
  if(document.body)anexar();else document.addEventListener('DOMContentLoaded',anexar,{once:true});
})();
(function(){function getMenuCandidates(){const version='delta-prompts-menu-v56';return[`/delta-prompts/menu.html?v=${version}`,`${new URL('/delta-prompts/menu.html',window.location.origin).href}?v=${version}`]}async function fetchMenu(){for(const url of [...new Set(getMenuCandidates())]){try{const res=await fetch(url,{cache:'no-store'});if(res.ok)return res.text()}catch(e){}}throw new Error('Falha ao carregar menu')}async function atualizarContadoresDinamicos(sidebar){
  try{
    const link=sidebar&&sidebar.querySelector('a[href*="/paginas/sites-landing-pages.html"]');
    const badge=link&&link.querySelector('.menu-count');
    if(!link||!badge)return;
    const url='/delta-prompts/paginas/sites-landing-pages.html?menuCount='+Date.now();
    const res=await fetch(url,{cache:'no-store'});
    if(!res.ok)return;
    const html=await res.text();
    const count=(html.match(/sitePrompt\(/g)||[]).length;
    if(count>0)badge.textContent=String(count);
  }catch(e){console.warn('Não foi possível atualizar contadores dinâmicos:',e)}
}window.attachMenuControls=function(){const menuEl=document.getElementById('menu'),sidebar=menuEl&&menuEl.querySelector('.sidebar'),toggle=menuEl&&menuEl.querySelector('.menu-toggle');if(!menuEl||!sidebar||!toggle)return;let open=false;function setOpen(value){open=!!value;sidebar.classList.toggle('active',open);toggle.setAttribute('aria-expanded',String(open));document.documentElement.classList.toggle('menu-open',open)}toggle.onclick=function(e){e.preventDefault();e.stopPropagation();setOpen(!open)};var backdrop=document.getElementById('deltaMenuBackdrop');if(backdrop)backdrop.addEventListener('click',function(){setOpen(false)});menuEl.addEventListener('click',function(e){const link=e.target.closest&&e.target.closest('a');if(link)setOpen(false);const title=e.target.closest&&e.target.closest('.menu-title');if(title){const section=title.closest('.menu-section'),links=section&&section.querySelector('.menu-links');if(links){menuEl.querySelectorAll('.menu-links.active').forEach(m=>{if(m!==links)m.classList.remove('active')});links.classList.toggle('active')}}});document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)},{passive:true})};let authPromise=null;let deltaUid=null;let pushFavTimer=null;let pushUsosTimer=null;var DELTA_ADMIN_EMAIL='jhoncorretor2025@gmail.com';function loadAuth(){if(!authPromise){authPromise=import('/delta-prompts/firebase-auth.js?v=20261006-v22').then(function(mod){window.deltaAuth={login:mod.login,logout:mod.logout,getUser:mod.getUser,syncFavoritos:mod.syncFavoritosFromCloud,pushFavoritos:mod.pushFavoritosToCloud,syncUsos:mod.syncUsosFromCloud,pushUsos:mod.pushUsosToCloud,syncConfiguracoes:mod.syncConfiguracoesFromCloud,pushConfiguracoes:mod.pushConfiguracoesToCloud,syncSites:mod.syncSitesFromCloud,pushSites:mod.pushSitesToCloud,registrarFeedbackGlobal:mod.registrarFeedbackGlobal,obterFeedbackGlobal:mod.obterFeedbackGlobal,registrarPreferenciaIA:mod.registrarPreferenciaIA,obterPreferenciaIA:mod.obterPreferenciaIA,registrarPageView:mod.registrarPageView,obterTopFeedback:mod.obterTopFeedback,obterTopPageViews:mod.obterTopPageViews,authPronto:mod.authPronto,registrarPresenca:mod.registrarPresenca,contarPessoasOnline:mod.contarPessoasOnline,registrarSugestao:mod.registrarSugestao,obterSugestoes:mod.obterSugestoes,obterPerfilPublico:mod.obterPerfilPublico};mod.initAuthWatcher();mod.registrarPageView(location.pathname);mod.registrarPresenca();setInterval(mod.registrarPresenca,25000);return mod}).catch(function(err){console.error('Falha ao carregar autenticacao:',err)})}return authPromise}window.deltaLoadAuth=loadAuth;window.addEventListener('delta-auth-changed',function(e){deltaUid=e.detail&&e.detail.user?e.detail.user.uid:null;var user=e.detail&&e.detail.user;if(user&&deltaUid){loadAuth().then(function(mod){return mod&&mod.authPronto}).then(function(){if(window.deltaAuth&&window.deltaAuth.syncFavoritos)window.deltaAuth.syncFavoritos(deltaUid);if(window.deltaAuth&&window.deltaAuth.syncUsos)window.deltaAuth.syncUsos(deltaUid);if(window.deltaAuth&&window.deltaAuth.syncConfiguracoes)window.deltaAuth.syncConfiguracoes(deltaUid);if(window.deltaAuth&&window.deltaAuth.syncSites)window.deltaAuth.syncSites(deltaUid)})}if(user&&user.email===DELTA_ADMIN_EMAIL){setTimeout(function(){var menuSuspenso=document.getElementById('delta-user-menu');if(menuSuspenso&&!document.getElementById('deltaAdminLink')){var a=document.createElement('a');a.id='deltaAdminLink';a.href='/delta-prompts/admin.html';a.textContent='🔐 Painel Admin';menuSuspenso.insertBefore(a,menuSuspenso.firstChild)}},400)}else if(!user){var linkAdminAntigo=document.getElementById('deltaAdminLink');if(linkAdminAntigo)linkAdminAntigo.remove()}});window.addEventListener('delta:favoritos-updated',function(){clearTimeout(pushFavTimer);pushFavTimer=setTimeout(function(){loadAuth().then(function(mod){return mod&&mod.authPronto}).then(function(){if(deltaUid&&window.deltaAuth&&window.deltaAuth.pushFavoritos)window.deltaAuth.pushFavoritos(deltaUid)})},600)});
var pushSitesTimer=null;window.addEventListener('delta:sites-updated',function(){clearTimeout(pushSitesTimer);pushSitesTimer=setTimeout(function(){loadAuth().then(function(mod){return mod&&mod.authPronto}).then(function(){if(deltaUid&&window.deltaAuth&&window.deltaAuth.pushSites)window.deltaAuth.pushSites(deltaUid)})},600)});
var pushConfigTimer=null;
window.addEventListener('delta:config-updated',function(){clearTimeout(pushConfigTimer);pushConfigTimer=setTimeout(function(){loadAuth().then(function(mod){return mod&&mod.authPronto}).then(function(){if(deltaUid&&window.deltaAuth&&window.deltaAuth.pushConfiguracoes)window.deltaAuth.pushConfiguracoes(deltaUid)})},600)});document.addEventListener('click',function(e){const btn=e.target.closest&&e.target.closest('[data-acao="copiar"],[data-acao="chat"],[data-acao="gemini"]');if(!btn||!deltaUid||!window.deltaAuth||!window.deltaAuth.pushUsos)return;clearTimeout(pushUsosTimer);pushUsosTimer=setTimeout(function(){window.deltaAuth.pushUsos(deltaUid)},800)},true);
document.addEventListener('click',function(e){
  var btn=e.target.closest&&e.target.closest('#btnCopiarSugestao');
  if(!btn)return;
  var caixa=document.getElementById('sugestaoTexto');
  if(!caixa||!caixa.value||!caixa.value.trim())return;
  var texto=caixa.value.trim();
  var titulo=(document.title||'').split('|')[0].trim()||location.pathname;
  loadAuth().then(function(mod){return mod&&mod.authPronto}).then(function(){
    if(window.deltaAuth&&window.deltaAuth.registrarSugestao)window.deltaAuth.registrarSugestao(texto,titulo);
  });
},true);
// ===== Guarda titulo/link de cada prompt usado (para o Top 5 em Meus Numeros) e registra atividade diaria =====
document.addEventListener('click',function(e){
  var btn=e.target.closest&&e.target.closest('[data-acao="copiar"],[data-acao="chat"],[data-acao="gemini"]');
  if(!btn)return;
  var id=btn.dataset.id;
  var card=btn.closest('.card,.prompt-card');
  var h3=card&&card.querySelector('h3');
  if(id&&h3&&!window.deltaModoPrivadoAtivo()){
    try{
      var mapa={};var salvoMapa=JSON.parse(localStorage.getItem('deltaTituloPorId')||'{}');if(salvoMapa&&typeof salvoMapa==='object'&&!Array.isArray(salvoMapa))mapa=salvoMapa;
      mapa[id]={titulo:h3.textContent.trim(),url:location.pathname};
      localStorage.setItem('deltaTituloPorId',JSON.stringify(mapa));
    }catch(err){}
    try{
      var titulo=h3.textContent.trim();
      var recentes=[];var salvoRecentes=JSON.parse(localStorage.getItem('deltaPromptsRecentes')||'[]');if(Array.isArray(salvoRecentes))recentes=salvoRecentes.filter(function(r){return r&&typeof r==='object'&&!Array.isArray(r)});
      recentes=recentes.filter(function(r){return r.id!==id});
      recentes.unshift({id:id,titulo:titulo,url:location.pathname,ts:Date.now()});
      if(recentes.length>20)recentes=recentes.slice(0,20);
      localStorage.setItem('deltaPromptsRecentes',JSON.stringify(recentes));
    }catch(err){}
  }
  try{
    var hoje=new Date().toISOString().slice(0,10);
    var ativ={};var salvoAtiv=JSON.parse(localStorage.getItem('deltaAtividadeDiaria')||'{}');if(salvoAtiv&&typeof salvoAtiv==='object'&&!Array.isArray(salvoAtiv))ativ=salvoAtiv;
    ativ[hoje]=(Number(ativ[hoje])||0)+1;
    localStorage.setItem('deltaAtividadeDiaria',JSON.stringify(ativ));
  }catch(err){}
},true);
function destacarPaginaAtual(){
  const sidebar=document.querySelector('#menu .sidebar');
  if(!sidebar)return;
  const linksMenu=sidebar.querySelectorAll('a[href]');
  const caminhoAtual=location.pathname.replace(/\/+$/,'')||'/delta-prompts/index.html';
  linksMenu.forEach(a=>a.removeAttribute('aria-current'));
  linksMenu.forEach(a=>{
    try{
      const caminhoLink=new URL(a.getAttribute('href'),location.origin).pathname.replace(/\/+$/,'');
      if(caminhoLink&&(caminhoLink===caminhoAtual||caminhoAtual.endsWith(caminhoLink))){
        a.classList.add('pagina-atual');
        a.setAttribute('aria-current','page');
        // Abre automaticamente o grupo que contém a página atual.
        const secao=a.closest('.menu-section'),links=secao&&secao.querySelector('.menu-links');
        if(links)links.classList.add('active');
      }else{
        a.classList.remove('pagina-atual');
      }
    }catch(e){}
  });
}
function ativarBuscaMenu(){
  const input=document.getElementById('buscaMenuPrincipal');
  if(!input)return;
  input.setAttribute('aria-label','Filtrar categorias e páginas do menu');
  input.setAttribute('placeholder','Ex.: YouTube, imagens, imóveis...');
  const normalizarTexto=function(valor){
    return String(valor||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’]/g,'');
  };
  const correspondeTermo=function(texto,termo){
    if(texto.includes(termo))return true;
    const palavras=termo.split(/\s+/).filter(Boolean);
    return palavras.every(function(palavra){
      if(texto.split(/[^a-z0-9]+/).some(function(p){return p===palavra}))return true;
      const tokens=texto.split(/[^a-z0-9]+/).filter(Boolean);
      const variantes=[palavra];
      if(palavra.endsWith('ens')&&palavra.length>=5)variantes.push(palavra.slice(0,-3)+'em');
      if(palavra.endsWith('ões')&&palavra.length>=5)variantes.push(palavra.slice(0,-3)+'ão');
      if(palavra.endsWith('ais')&&palavra.length>=5)variantes.push(palavra.slice(0,-3)+'al');
      if(palavra.endsWith('éis')&&palavra.length>=5)variantes.push(palavra.slice(0,-3)+'el');
      if(palavra.endsWith('óis')&&palavra.length>=5)variantes.push(palavra.slice(0,-3)+'ol');
      if(palavra.length>=4&&palavra.endsWith('s'))variantes.push(palavra.slice(0,-1));
      if(palavra.length>=4&&!palavra.endsWith('s'))variantes.push(palavra+'s',palavra+'es');
      return variantes.some(function(v){return tokens.some(function(t){return t===v||t===v+'s'||t===v+'es'})});
      return false;
    });
  };
  input.addEventListener('input',()=>{
    const termo=normalizarTexto(input.value).trim();
    const sidebar=document.querySelector('#menu .sidebar');
    if(!sidebar)return;

    const secoes=[...sidebar.querySelectorAll('.menu-section')];
    const contextoSecao=new Map();
    secoes.forEach(sec=>{
      const titulo=sec.querySelector('.menu-title');
      const tituloTexto=titulo?titulo.textContent:'';
      const hrefs=[...sec.querySelectorAll('.menu-links a')].map(a=>a.getAttribute('href')||'').join(' ');
      let contexto=tituloTexto+' '+hrefs;
      // Sinônimos para que a categoria de criadores também apareça ao buscar por YouTube.
      if(normalizarTexto(tituloTexto).includes('criadores de conteudo')||hrefs.includes('criadores_de_conteudo')){
        contexto+=' criadores criador creator creators youtube youtuber youtubers canal canais videos video roteiros thumbnails conteudo audiovisual';
      }
      contextoSecao.set(sec,correspondeTermo(normalizarTexto(contexto),termo));
    });

    sidebar.querySelectorAll('.menu-links a').forEach(a=>{
      const sec=a.closest('.menu-section');
      const texto=normalizarTexto((a.textContent||'')+' '+(a.getAttribute('href')||'')+' '+(a.getAttribute('data-menu-keywords')||''));
      const mostrar=!termo||correspondeTermo(texto,termo)||(sec&&contextoSecao.get(sec));
      a.style.display=mostrar?'':'none';
    });

    sidebar.querySelectorAll('.menu-item-final').forEach(a=>{
      const texto=normalizarTexto((a.textContent||'')+' '+(a.getAttribute('href')||''));
      a.style.display=(!termo||correspondeTermo(texto,termo))?'':'none';
    });

    secoes.forEach(sec=>{
      const algumVisivel=[...sec.querySelectorAll('.menu-links a')].some(a=>a.style.display!=='none');
      sec.style.display=(!termo||algumVisivel)?'':'none';
      const links=sec.querySelector('.menu-links');
      if(termo&&algumVisivel&&links)links.classList.add('active');
    });

    sidebar.querySelectorAll('.menu-group-title, .menu-item-final-titulo').forEach(titulo=>{
      let el=titulo.nextElementSibling,algumVisivel=false;
      while(el&&(el.classList.contains('menu-section')||el.classList.contains('menu-item-final'))){
        if(el.style.display!=='none')algumVisivel=true;
        el=el.nextElementSibling;
      }
      titulo.style.display=(!termo||algumVisivel)?'':'none';
    });
  });
}
function ativarRedimensionarMenu(){
  const menuEl=document.getElementById('menu');
  if(!menuEl||window.innerWidth<900)return;
  let larguraSalva=240;
  try{larguraSalva=parseInt(localStorage.getItem('deltaLarguraMenu'))||240}catch(e){}
  larguraSalva=Math.min(400,Math.max(180,larguraSalva));
  menuEl.style.flexBasis=larguraSalva+'px';
  menuEl.style.width=larguraSalva+'px';
  const alca=document.createElement('div');
  alca.id='deltaAlcaRedimensionar';
  alca.style.cssText='position:fixed;top:0;bottom:0;left:'+larguraSalva+'px;width:6px;cursor:col-resize;z-index:2700;background:transparent';
  document.body.appendChild(alca);
  function atualizarPosicaoAlca(){alca.style.left=menuEl.getBoundingClientRect().right+'px'}
  let arrastando=false;
  alca.addEventListener('mousedown',e=>{arrastando=true;e.preventDefault();document.body.style.cursor='col-resize';document.body.style.userSelect='none'});
  document.addEventListener('mousemove',e=>{
    if(!arrastando)return;
    let nova=Math.min(400,Math.max(180,e.clientX));
    menuEl.style.flexBasis=nova+'px';
    menuEl.style.width=nova+'px';
    atualizarPosicaoAlca();
  });
  document.addEventListener('mouseup',()=>{
    if(!arrastando)return;
    arrastando=false;
    document.body.style.cursor='';
    document.body.style.userSelect='';
    try{localStorage.setItem('deltaLarguraMenu',parseInt(menuEl.style.width))}catch(e){}
  });
  alca.addEventListener('mouseenter',()=>{alca.style.background='#5b5ce233'});
  alca.addEventListener('mouseleave',()=>{if(!arrastando)alca.style.background='transparent'});
  window.addEventListener('resize',()=>{if(window.innerWidth<900){alca.style.display='none'}else{alca.style.display='block';atualizarPosicaoAlca()}});
  atualizarPosicaoAlca();
}
function ativarExemplosDeCampo(){
  const EXEMPLOS=[
    [/^(op[cç][aã]o|op[cç][oõ]es)/i,'mudar de emprego, comprar um carro'],
    [/^decis[aã]o/i,'pedir demissão, mudar de cidade'],
    [/^situa[cç][aã]o/i,'briga com um colega de trabalho'],
    [/^(nome|pessoa)/i,'João Silva'],
    [/^(assunto|tema|t[oó]pico)/i,'marketing digital'],
    [/^objetivo/i,'aumentar minhas vendas em 3 meses'],
    [/^problema/i,'meu site está lento'],
    [/^produto|servi[cç]o/i,'curso online de inglês'],
    [/^empresa|neg[oó]cio/i,'uma loja de roupas'],
    [/^cidade/i,'São Paulo'],
    [/^data/i,'15/03/2026'],
    [/^valor|pre[cç]o|or[cç]amento/i,'R$ 500'],
    [/^e-?mail/i,'contato@exemplo.com'],
    [/^telefone/i,'(11) 99999-9999'],
    [/^p[uú]blico/i,'mulheres de 25 a 40 anos'],
    [/^idioma|l[ií]ngua/i,'inglês'],
    [/^cargo|profiss[aã]o/i,'analista de marketing'],
    [/^habilidade|compet[eê]ncia/i,'liderança de equipe'],
    [/^sintoma/i,'dor de cabeça frequente'],
    [/^receita|prato/i,'bolo de chocolate'],
    [/^m[uú]sica|artista/i,'uma música que goste'],
    [/^filme|s[eé]rie/i,'um filme que assistiu recentemente'],
  ];
  function gerarExemplo(nomeCampo){
    const limpo=(nomeCampo||'').trim();
    for(const[regex,exemplo] of EXEMPLOS){if(regex.test(limpo))return exemplo}
    return null;
  }
  function processarLabel(label){
    if(label.dataset.exemploAplicado)return;
    const input=label.querySelector('input[placeholder="Preencha antes de copiar (opcional)"], input[placeholder*="Preencha antes de copiar"]');
    if(!input)return;
    label.dataset.exemploAplicado='1';
    const nomeCampo=label.textContent.replace(/^[^\w]*/,'').split(/[,(]/)[0];
    const exemplo=gerarExemplo(nomeCampo);
    input.placeholder=exemplo?('Ex: '+exemplo):'Digite aqui antes de copiar (opcional)';
  }
  function varrer(){document.querySelectorAll('.campo-label').forEach(processarLabel)}
  varrer();
  const obs=new MutationObserver(()=>varrer());
  obs.observe(document.body,{childList:true,subtree:true});
}
function ativarReordenarPorUso(){
  document.addEventListener('click',function(e){
    const alvo=e.target.closest('[onclick*="copiarPorId("],[onclick*="chatPorId("],[onclick*="geminiPorId("],[data-acao^="copiar"],[data-acao^="chat"],[data-acao^="gemini"]');
    if(!alvo)return;
    setTimeout(function(){
      if(typeof window.reordenarLista==='function')window.reordenarLista();
    },500);
  });
}
ativarReordenarPorUso();
fetchMenu().then(html=>{const container=document.getElementById('menu');if(!container)return;container.innerHTML=html;window.attachMenuControls();atualizarContadoresDinamicos(container.querySelector('.sidebar'));loadAuth();aplicarMenuInteligente();destacarPaginaAtual();ativarBuscaMenu();ativarRedimensionarMenu()}).catch(err=>console.error(err));
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ativarExemplosDeCampo,{once:true});else ativarExemplosDeCampo()})();

// ===== MENU INTELIGENTE: reordena os 5 grupos grandes pelo uso de cada pessoa =====
(function(){
  var CHAVES={pessoal:'PESSOAL & DIA A DIA',carreira:'CARREIRA PESSOAL',empresa:'GESTÃO DE EMPRESA',avancado:'IA & RECURSOS',biblioteca:'BIBLIOTECA'};
  function chaveDoTitulo(texto){
    texto=(texto||'').toUpperCase();
    for(var k in CHAVES){if(texto.indexOf(CHAVES[k])!==-1)return k}
    return null;
  }
  function lerScores(){try{return JSON.parse(localStorage.getItem('deltaGrupoScores'))||{}}catch(e){return{}}}
  function salvarScores(s){try{localStorage.setItem('deltaGrupoScores',JSON.stringify(s))}catch(e){}}
  function somarScore(grupo,pontos){
    if(!grupo||window.deltaModoPrivadoAtivo())return;
    var s=lerScores();
    s[grupo]=(s[grupo]||0)+pontos;
    salvarScores(s);
  }
  function grupoDaPaginaAtual(sidebar){
    var caminho=location.pathname;
    var titulos=sidebar.querySelectorAll('.menu-group-title');
    for(var i=0;i<titulos.length;i++){
      var el=titulos[i].nextElementSibling;
      while(el&&!el.classList.contains('menu-group-title')){
        var links=el.querySelectorAll('a[href]');
        for(var j=0;j<links.length;j++){
          try{if(new URL(links[j].href,location.origin).pathname===caminho)return chaveDoTitulo(titulos[i].textContent)}catch(e){}
        }
        el=el.nextElementSibling;
      }
    }
    return null;
  }
  window._deltaGrupoAtual=null;

  function criarGruposRecolhiveis(sidebar){
    var titulos=[].slice.call(sidebar.querySelectorAll('.menu-group-title'));
    if(!titulos.length)return;
    function lerColapsados(){try{return JSON.parse(localStorage.getItem('deltaGruposColapsados'))||{}}catch(e){return{}}}
    function salvarColapsados(o){try{localStorage.setItem('deltaGruposColapsados',JSON.stringify(o))}catch(e){}}
    var colapsados=lerColapsados();
    var funcoesAplicar=[];
    function atualizarBotaoExpandirTudo(){
      var c=lerColapsados();
      var algumFechado=Object.keys(c).some(function(k){return c[k]});
      var btn=document.getElementById('deltaExpandirTudoBtn');
      if(btn)btn.style.display=algumFechado?'block':'none';
    }
    titulos.forEach(function(titulo){
      if(titulo.dataset.recolhivel)return; // ja preparado, evita duplicar
      var chave=chaveDoTitulo(titulo.textContent)||titulo.textContent;
      if(chave==='biblioteca'){
        // Minha Biblioteca fica sempre aberta, nunca recolhe - forca visivel mesmo se ficou salvo fechado antes
        titulo.dataset.recolhivel='1';
        var elB=titulo.nextElementSibling;
        while(elB&&!elB.classList.contains('menu-group-title')){elB.style.display='';elB=elB.nextElementSibling}
        if(colapsados.biblioteca){var c2=lerColapsados();delete c2.biblioteca;salvarColapsados(c2)}
        return;
      }
      titulo.dataset.recolhivel='1';
      var els=[];
      var el=titulo.nextElementSibling;
      while(el&&!el.classList.contains('menu-group-title')){els.push(el);el=el.nextElementSibling}
      var seta=document.createElement('span');
      seta.textContent='▾';
      seta.style.cssText='float:right;transition:transform .2s ease;font-size:12px;opacity:.6';
      titulo.appendChild(seta);
      titulo.style.cursor='pointer';
      titulo.style.userSelect='none';
      function aplicar(colapsado){
        els.forEach(function(e){e.style.display=colapsado?'none':''});
        seta.style.transform=colapsado?'rotate(-90deg)':'rotate(0deg)';
      }
      funcoesAplicar.push(aplicar);
      var estadoInicial=(chave in colapsados)?!!colapsados[chave]:true;
      aplicar(estadoInicial);
      titulo.addEventListener('click',function(){
        var c=lerColapsados();
        var novoEstado=(chave in c)?!c[chave]:false;
        c[chave]=novoEstado;
        salvarColapsados(c);
        aplicar(novoEstado);
        atualizarBotaoExpandirTudo();
      });
    });
    if(!document.getElementById('deltaExpandirTudoBtn')){
      var brand=sidebar.querySelector('.menu-brand');
      if(brand){
        var btnExpandir=document.createElement('button');
        btnExpandir.type='button';btnExpandir.id='deltaExpandirTudoBtn';
        btnExpandir.textContent='↕️ Expandir todos os menus';
        btnExpandir.style.cssText='display:none;width:100%;text-align:left;border:1px solid #fed7aa;background:#fff7ed;color:#c2410c;border-radius:10px;padding:9px 12px;cursor:pointer;font-size:12.5px;font-weight:800;margin-bottom:8px';
        btnExpandir.addEventListener('click',function(){
          try{localStorage.setItem('deltaGruposColapsados','{}')}catch(e){}
          funcoesAplicar.forEach(function(fn){fn(false)});
          atualizarBotaoExpandirTudo();
        });
        brand.parentNode.insertBefore(btnExpandir,brand.nextSibling);
      }
    }
    atualizarBotaoExpandirTudo();
  }

  function lerOrdemManual(){try{return JSON.parse(localStorage.getItem('deltaGrupoOrdemManual'))}catch(e){return null}}

  function ehLimiteDeGrupo(el){return el.classList.contains('menu-group-title')||el.classList.contains('menu-item-final-titulo')}

  function reordenarGrupos(sidebar){
    var titulos=[].slice.call(sidebar.querySelectorAll('.menu-group-title'));
    if(!titulos.length)return;
    var blocos=titulos.map(function(titulo){
      var els=[titulo];
      var el=titulo.nextElementSibling;
      while(el&&!ehLimiteDeGrupo(el)){els.push(el);el=el.nextElementSibling}
      return{chave:chaveDoTitulo(titulo.textContent),els:els};
    });
    var ordemManual=lerOrdemManual();
    var comIndice;
    if(ordemManual&&ordemManual.length){
      comIndice=blocos.map(function(b,i){var pos=ordemManual.indexOf(b.chave);return{b:b,i:i,prioridade:b.chave==='pessoal'?0:(b.chave==='avancado'?1:2),pos:pos===-1?999:pos};});
      comIndice.sort(function(a,b){if(a.prioridade!==b.prioridade)return a.prioridade-b.prioridade;if(a.prioridade<2)return a.i-b.i;if(a.pos!==b.pos)return a.pos-b.pos;return a.i-b.i;});
    }else{
      var scores=lerScores();
      var prioridade={pessoal:0,avancado:1,carreira:2,empresa:3,biblioteca:4};
      comIndice=blocos.map(function(b,i){return {b:b,i:i,prioridade:(b.chave&&prioridade[b.chave]!==undefined)?prioridade[b.chave]:99,score:b.chave?(scores[b.chave]||0):0};});
      comIndice.sort(function(a,b){if(a.prioridade<2||b.prioridade<2){return a.prioridade-b.prioridade;}if(b.score!==a.score){return b.score-a.score;}return a.i-b.i;});
    }
    comIndice.forEach(function(item){
      item.b.els.forEach(function(el){sidebar.insertBefore(el,null)});
    });
    // Itens finais (Favoritos, Biblioteca, Configuracao etc) sempre vao pro fim de tudo, imunes a qualquer reordenacao
    var itensFinais=[].slice.call(sidebar.querySelectorAll('.menu-item-final-titulo, .menu-item-final'));
    itensFinais.forEach(function(el){sidebar.insertBefore(el,null)});
  }

  function criarMinimizarAtalhos(sidebar){
    var brand=sidebar.querySelector('.menu-brand');
    if(!brand)return;
    var el=brand.nextElementSibling;
    var candidatos=[];
    while(el&&!el.classList.contains('menu-group-title')){
      if(el.tagName==='A'&&!el.classList.contains('menu-fav-fixo'))candidatos.push(el); // so os links originais (Inicio, Mais Acessados, Novo Prompt, Gerador Pro); Favoritos/Biblioteca fixos ficam sempre visiveis
      el=el.nextElementSibling;
    }
    if(!candidatos.length)return;
    if(document.getElementById('deltaMinimizarAtalhos'))return;
    var btn=document.createElement('button');
    btn.type='button';btn.id='deltaMinimizarAtalhos';
    btn.style.cssText='display:block;width:100%;text-align:left;border:0;background:none;color:#8a92a6;font-size:12px;font-weight:800;padding:6px 4px;cursor:pointer;margin-bottom:4px';
    function lerEstado(){try{var v=localStorage.getItem('deltaAtalhosMinimizados');return v===null?true:v==='true'}catch(e){return true}}
    function aplicar(min){
      candidatos.forEach(function(c){c.style.display=min?'none':''});
      btn.textContent=min?'▸ Mostrar atalhos':'▾ Minimizar atalhos';
      try{localStorage.setItem('deltaAtalhosMinimizados',min?'true':'false')}catch(e){}
    }
    btn.addEventListener('click',function(){var novo=!lerEstado();aplicar(novo);if(window.deltaRegistrarLog)window.deltaRegistrarLog(novo?'▸ Minimizou os atalhos do topo':'▾ Mostrou os atalhos do topo')});
    brand.parentNode.insertBefore(btn,brand.nextSibling);
    aplicar(lerEstado());
  }
  var NOVIDADES=[
    {id:'menu-inteligente',tipo:'recurso',texto:'🧭 Menu inteligente: os grupos se reorganizam pelo seu uso'},{id:'espaco-ia',tipo:'recurso',texto:'🧠 Novo Espaço IA: buscar, criar, melhorar, personalizar e compartilhar prompts'},
    {id:'quiz',tipo:'recurso',texto:'🧭 Novo quiz "Qual prompt eu uso?"'},
    {id:'meus-numeros',tipo:'recurso',texto:'📊 Nova página "Meus Números" com seu streak de uso'},
    {id:'cor-destaque',tipo:'recurso',texto:'🎨 Escolha sua cor de destaque favorita'},
    {id:'pdf-export',tipo:'recurso',texto:'📄 Agora dá pra exportar qualquer prompt em PDF'},
    {id:'voz-campos',tipo:'recurso',texto:'🎤 Preencha os campos dos prompts falando, por voz'},
    {id:'modo-leitura',tipo:'recurso',texto:'🔍 Modo Leitura: letras maiores pra ler melhor'},
    {id:'modo-simples',tipo:'recurso',texto:'🧓 Modo Simples pra quem está começando agora'},
    {id:'fixar-topo',tipo:'recurso',texto:'📌 Agora dá pra fixar seus prompts favoritos no topo'},
    {id:'por-onde-comeco',tipo:'recurso',texto:'🧭 Seção "Por onde eu começo?" em várias páginas'},
    {id:'pagina-configuracao',tipo:'recurso',texto:'⚙️ Nova página Configuração, separada de Meus Números'},
    {id:'correcao-biblioteca-fixa',tipo:'correcao',texto:'🛠️ Corrigido: Favoritos/Biblioteca sumindo ou não abrindo no menu'},
    {id:'correcao-scrollbar',tipo:'correcao',texto:'🛠️ Corrigido: barra de rolagem grossa e roxa no menu do celular'}
  ];
  function lerFiltroNovidades(){try{return JSON.parse(localStorage.getItem('deltaFiltroNovidades'))||{recurso:true,correcao:true}}catch(e){return{recurso:true,correcao:true}}}
  window.deltaNovidadesFiltradas=function(){var f=lerFiltroNovidades();return NOVIDADES.filter(function(n){return f[n.tipo]!==false})};
  function lerNovidadesVistas(){try{return JSON.parse(localStorage.getItem('deltaNovidadesVistas'))||[]}catch(e){return[]}}
  function salvarNovidadesVistas(v){try{localStorage.setItem('deltaNovidadesVistas',JSON.stringify(v))}catch(e){}}
  function novidadesNaoVistas(){var vistos=lerNovidadesVistas();return window.deltaNovidadesFiltradas().filter(function(n){return vistos.indexOf(n.id)===-1})}
  function marcarNovidadesVistas(){salvarNovidadesVistas(NOVIDADES.map(function(n){return n.id}))}

  function criarSinoNovidades(sidebar){
    if(document.getElementById('deltaSinoNovidades'))return;
    var wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;top:16px;right:16px;z-index:2500';
    var btn=document.createElement('button');
    btn.type='button';btn.id='deltaSinoNovidades';
    btn.title='Novidades';
    btn.style.cssText='position:relative;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid #e5e7eb;background:#fff;cursor:pointer;font-size:19px;box-shadow:0 6px 18px rgba(20,20,40,.14)';
    var badge=document.createElement('span');
    badge.style.cssText='position:absolute;top:-2px;right:-2px;background:#ef4444;color:#fff;font-size:10px;font-weight:800;border-radius:999px;min-width:16px;height:16px;display:flex;align-items:center;justify-content:center;padding:0 3px;border:2px solid #fff';
    function atualizarTexto(){var n=novidadesNaoVistas().length;btn.innerHTML='🔔';if(n>0){badge.textContent=n;btn.appendChild(badge)}}
    atualizarTexto();
    var painel=document.createElement('div');
    painel.style.cssText='display:none;position:absolute;top:calc(100% + 8px);right:0;width:280px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 14px 34px rgba(20,20,40,.2);padding:10px;z-index:50;max-height:320px;overflow-y:auto';
    painel.innerHTML='<div style="font-weight:800;font-size:13px;padding:4px 6px 8px">🔔 Novidades</div>'+(window.deltaNovidadesFiltradas().length?window.deltaNovidadesFiltradas().map(function(item){return '<div style="padding:8px 6px;font-size:12.5px;border-bottom:1px solid #f1f5f9;line-height:1.4">'+item.texto+'</div>'}).join(''):'<div style="padding:8px 6px;font-size:12.5px;color:#8a92a6">Nenhum tipo de novidade selecionado. Ajuste em Configuração.</div>');
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      var aberto=painel.style.display==='block';
      painel.style.display=aberto?'none':'block';
      if(!aberto){marcarNovidadesVistas();atualizarTexto()}
    });
    document.addEventListener('click',function(e){if(!wrap.contains(e.target))painel.style.display='none'});
    wrap.appendChild(btn);
    wrap.appendChild(painel);
    document.body.appendChild(wrap);
  }

  function normalizarHref(href){
    if(!href)return'';
    return href.replace(/^\/delta-prompts\//,'').replace(/^\//,'');
  }

  function aplicarCategoriasEscondidas(sidebar){
    var escondidas=[];
    try{escondidas=JSON.parse(localStorage.getItem('deltaCategoriasEscondidas'))||[]}catch(e){}
    var secoesEscondidas=[];
    try{secoesEscondidas=JSON.parse(localStorage.getItem('deltaSecoesEscondidas'))||[]}catch(e){}

    var todosHrefsEscondidos={};
    escondidas.forEach(function(h){todosHrefsEscondidos[normalizarHref(h)]=true});

    if(escondidas.length){
      sidebar.querySelectorAll('.menu-links a').forEach(function(a){
        var href=a.getAttribute('href');
        if(escondidas.indexOf(href)!==-1)a.style.display='none';
      });
    }
    if(secoesEscondidas.length){
      sidebar.querySelectorAll('.menu-section').forEach(function(sec){
        var tituloEl=sec.querySelector('.menu-title');
        var titulo=tituloEl?tituloEl.textContent.trim():'';
        if(titulo&&secoesEscondidas.indexOf(titulo)!==-1){
          sec.style.display='none';
          sec.querySelectorAll('.menu-links a').forEach(function(a){
            todosHrefsEscondidos[normalizarHref(a.getAttribute('href'))]=true;
          });
        }
      });
    }
    window.deltaHrefsEscondidos=todosHrefsEscondidos;
    window.dispatchEvent(new CustomEvent('delta:links-escondidos-prontos'));
  }
  window.deltaLinkEstaEscondido=function(link){
    if(!window.deltaHrefsEscondidos)return false;
    return!!window.deltaHrefsEscondidos[normalizarHref(link)];
  };

  // ===== FAVORITAR PÁGINA INTEIRA (categoria) =====
  (function(){
    var p=location.pathname;
    var isIndex=/\/index\.html$/.test(p)||/\/delta-prompts\/?$/.test(p)||p==='/'||p==='/delta-prompts';
    var excluidas=['/delta-prompts/favoritos.html','/delta-prompts/configuracao.html','/delta-prompts/meus-numeros.html','/delta-prompts/quiz.html','/delta-prompts/ajuda.html','/delta-prompts/biblioteca.html','/delta-prompts/admin.html'];
    if(isIndex||excluidas.indexOf(p)!==-1)return;
    function lerPaginasFav(){try{return JSON.parse(localStorage.getItem('deltaPaginasFavoritas'))||[]}catch(e){return[]}}
    function salvarPaginasFav(l){try{localStorage.setItem('deltaPaginasFavoritas',JSON.stringify(l))}catch(e){}}
    function estaFavoritada(){return lerPaginasFav().some(function(x){return x.path===p})}
    function toast(texto){
      var t=document.getElementById('deltaToastFavPagina');
      if(!t){t=document.createElement('div');t.id='deltaToastFavPagina';t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);background:#172033;color:#fff;padding:12px 18px;border-radius:12px;z-index:9999;opacity:0;transition:.25s';document.body.appendChild(t)}
      t.textContent=texto;t.style.opacity='1';t.style.transform='translate(-50%,0)';
      clearTimeout(window._toastFavPaginaTimer);
      window._toastFavPaginaTimer=setTimeout(function(){t.style.opacity='0';t.style.transform='translate(-50%,20px)'},1800);
    }
    function criarBotao(){
      if(document.getElementById('deltaFavPaginaBtn'))return;
      var btn=document.createElement('button');
      btn.type='button';btn.id='deltaFavPaginaBtn';
      btn.style.cssText='position:fixed;right:30px;bottom:270px;z-index:1400;width:44px;height:44px;border-radius:50%;border:1px solid #e5e7eb;cursor:pointer;font-size:19px;box-shadow:0 8px 20px rgba(20,20,40,.14)';
      function atualizar(){
        var fav=estaFavoritada();
        btn.textContent=fav?'❤️':'🤍';
        btn.title=fav?'Remover essa página dos favoritos':'Favoritar essa página inteira';
        btn.style.background=fav?'#fff1f2':'#fff';
      }
      atualizar();
      btn.addEventListener('click',function(){
        var lista=lerPaginasFav();
        var idx=lista.findIndex(function(x){return x.path===p});
        if(idx===-1){
          var titulo=(document.title||'').split('|')[0].trim()||p;
          lista.unshift({path:p,titulo:titulo,ts:Date.now()});
          toast('❤️ Página adicionada aos favoritos!');
        }else{
          lista.splice(idx,1);
          toast('🤍 Removida dos favoritos');
        }
        salvarPaginasFav(lista);
        atualizar();
      });
      document.body.appendChild(btn);
    }
    if(document.body)criarBotao();else document.addEventListener('DOMContentLoaded',criarBotao,{once:true});
  })();

  window.aplicarMenuInteligente=function(){
    var sidebar=document.querySelector('#menu .sidebar');
    if(!sidebar)return;
    reordenarGrupos(sidebar);
    criarGruposRecolhiveis(sidebar);
    criarSinoNovidades(sidebar);
    criarMinimizarAtalhos(sidebar);
    aplicarCategoriasEscondidas(sidebar);
    var grupo=grupoDaPaginaAtual(sidebar);
    window._deltaGrupoAtual=grupo;
    if(grupo)somarScore(grupo,1); // visita conta 1 ponto
    mostrarOnboardingSePrimeiraVez(sidebar);
  };

  // ===== TELA DE BOAS-VINDAS (so na primeira visita) =====
  function mostrarOnboardingSePrimeiraVez(sidebar){
    var jaViu=false;
    try{jaViu=localStorage.getItem('deltaOnboardingCompleto')==='true'}catch(e){jaViu=true}
    if(jaViu)return;
    if(document.getElementById('deltaOnboardingOverlay'))return;

    var titulos=[].slice.call(sidebar.querySelectorAll('.menu-title')).map(function(el){return el.textContent.trim()}).filter(Boolean);
    if(!titulos.length)return;

    // mapa de qual grupo grande cada secao do menu pertence (calculado a partir das paginas de cada secao)
    var MAPA_SECAO_GRUPO={
      '🧠 Vida Pessoal':'pessoal','🕉️ Espiritualidade & Filosofia':'pessoal','📚 Aprender & Estudar':'pessoal',
      '🎨 Criar & se Divertir':'pessoal','📱 Redes & Comunicação':'pessoal',
      '👔 Carreira & Emprego':'trabalho','💰 Renda Extra':'trabalho','📂 Criadores de Conteúdo':'trabalho',
      '🏢 Empreendedorismo & Gestão':'trabalho','💰 Vendas & Clientes':'trabalho','📣 Marketing & Conteúdo':'trabalho',
      '🏠 Setores Profissionais':'trabalho','⚡ Produtividade':'trabalho',
      '✨ Recursos de IA':'avancado','🧰 Outros Recursos':'avancado'
    };
    var GRUPOS_GRANDES=[
      {chave:'pessoal',emoji:'🏠',nome:'Pessoal & Dia a Dia',desc:'Saúde, estudo, espiritualidade, criatividade, redes sociais'},
      {chave:'trabalho',emoji:'🏢',nome:'Empresa & Trabalho',desc:'Carreira, marketing, vendas, empreendedorismo, criadores de conteúdo'},
      {chave:'avancado',emoji:'🚀',nome:'Recursos de IA Avançados',desc:'Skills, agentes, automação, programação e ferramentas técnicas'}
    ];
    // agrupa as secoes reais (do menu, sempre atualizado) dentro de cada grupo grande
    var secoesPorGrupo={pessoal:[],trabalho:[],avancado:[]};
    titulos.forEach(function(t){
      var g=MAPA_SECAO_GRUPO[t]||'trabalho'; // qualquer secao nova nao mapeada cai em trabalho por seguranca
      secoesPorGrupo[g].push(t);
    });

    var overlay=document.createElement('div');
    overlay.id='deltaOnboardingOverlay';
    overlay.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:5000;display:flex;align-items:center;justify-content:center;padding:20px';

    var caixa=document.createElement('div');
    caixa.style.cssText='background:#fff;border-radius:20px;max-width:520px;width:100%;max-height:88vh;overflow-y:auto;padding:28px';

    var listaChecks=GRUPOS_GRANDES.map(function(g){
      return '<label style="display:flex;align-items:flex-start;gap:10px;padding:14px;border:1px solid #e5e7eb;border-radius:12px;cursor:pointer;margin-bottom:9px"><input type="checkbox" checked data-onb-grupo="'+g.chave+'" style="width:19px;height:19px;flex:0 0 auto;margin-top:2px"><span><span style="font-size:15px;font-weight:800;display:block">'+g.emoji+' '+g.nome+'</span><span style="font-size:12.5px;color:#667085">'+g.desc+'</span></span></label>';
    }).join('');

    caixa.innerHTML= '<div style="text-align:center;margin-bottom:18px">'+'<div style="font-size:38px;margin-bottom:6px">👋</div>'+'<h2 style="margin:0 0 6px;font-size:21px">Bem-vindo(a) ao Delta Prompts!</h2>'+'<p style="margin:0;color:#667085;font-size:14px">Prompts prontos para você usar com qualquer IA. É só procurar, copiar e colar. 😉</p>'+'</div>'+'<button type="button" id="deltaOnbConcluir" style="width:100%;border:0;background:var(--delta-accent,#5b5ce2);color:#fff;font-weight:800;font-size:16px;padding:15px;border-radius:12px;cursor:pointer">🚀 Começar</button>'+'<details style="margin-top:14px"><summary style="cursor:pointer;font-size:13px;color:#667085;font-weight:700">⚙️ Escolher o que aparece no menu (opcional)</summary><div id="deltaOnboardingLista" style="margin-top:10px">'+listaChecks+'</div></details>'+'<button type="button" id="deltaOnbEntrarGoogle" style="display:block;margin:12px auto 0;border:0;background:none;color:#5b5ce2;font-weight:700;font-size:12.5px;cursor:pointer;text-decoration:underline">Já tem conta? Entrar com Google</button>';
    overlay.appendChild(caixa);
    document.body.appendChild(overlay);

    caixa.querySelector('#deltaOnbEntrarGoogle').addEventListener('click',function(){
      if(window.deltaAuth&&window.deltaAuth.login)window.deltaAuth.login();
    });
    caixa.querySelector('#deltaOnbConcluir').addEventListener('click',function(){
      var escondidas=[];
      caixa.querySelectorAll('input[data-onb-grupo]').forEach(function(c){
        if(!c.checked){
          var grupo=c.dataset.onbGrupo;
          escondidas=escondidas.concat(secoesPorGrupo[grupo]);
        }
      });
      try{
        localStorage.setItem('deltaSecoesEscondidas',JSON.stringify(escondidas));
        localStorage.setItem('deltaOnboardingCompleto','true');
        localStorage.setItem('deltaOnboardingFeito','1');
      }catch(e){}
      if(window.deltaRegistrarLog)window.deltaRegistrarLog('👋 Completou a tela de boas-vindas, escondendo '+escondidas.length+' seção(ões)');
      overlay.remove();
      aplicarCategoriasEscondidas(sidebar);
    });
    var botaoPular=document.createElement('button');
    botaoPular.type='button';
    botaoPular.id='deltaOnbPular';
    botaoPular.textContent='Pular por agora';
    botaoPular.style.cssText='width:100%;border:0;background:none;color:#667085;font-weight:700;font-size:13px;padding:10px;cursor:pointer;margin-top:2px';
    caixa.appendChild(botaoPular);
    botaoPular.addEventListener('click',function(){
      try{
        localStorage.setItem('deltaOnboardingCompleto','true');
        localStorage.setItem('deltaOnboardingFeito','1');
      }catch(e){}
      overlay.remove();
    });
  }

  // Acoes reais (copiar, favoritar) somam mais peso ao grupo da pagina atual
  document.addEventListener('click',function(e){
    var btn=e.target.closest&&e.target.closest('button,a');
    if(!btn||!window._deltaGrupoAtual)return;
    var texto=(btn.textContent||'').trim();
    var ehCopiar=/copiar/i.test(texto)&&!/sugest/i.test(texto);
    var ehFavoritar=btn.classList&&(btn.classList.contains('favoritar')||btn.classList.contains('fav-btn'));
    if(ehCopiar||ehFavoritar)somarScore(window._deltaGrupoAtual,3);
  },true);
})();
(function(){function enhanceCategoryPage(){const hasPromptCards=document.querySelector('.prompt-text, pre.prompt-text, #lista, #lista-prompts');const hasCategoryHeading=document.querySelector('main > h1');if(hasPromptCards&&hasCategoryHeading)document.body.classList.add('category-page')}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhanceCategoryPage,{once:true});else enhanceCategoryPage()})();
(function(){function load(){if(window.gtag)return;const GA_ID='G-1YF2VY4HXW',script=document.createElement('script');script.async=true;script.src=`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;document.head.appendChild(script);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID)}if('requestIdleCallback'in window)requestIdleCallback(load,{timeout:4000});else setTimeout(load,2500)})();
(function(){const API='https://api.counterapi.dev/v1',NAMESPACE='delta-prompts-jhoncorretor2025';function key(){return(window.location.pathname.replace(/^\/delta-prompts\/?/,'').replace(/\/$/,'')||'inicio').replace(/\.html$/,'').replace(/[^a-zA-Z0-9_-]+/g,'-').toLowerCase()}function start(){const main=document.querySelector('main'),h1=main&&main.querySelector('h1');if(!h1||document.getElementById('page-view-counter'))return;const badge=document.createElement('div');badge.id='page-view-counter';badge.className='page-view-counter';badge.innerHTML='<span>👁️</span> <strong>—</strong> visualizações';h1.insertAdjacentElement('afterend',badge);const controller=new AbortController();setTimeout(()=>controller.abort(),3500);fetch(`${API}/${NAMESPACE}/${key()}/up`,{cache:'no-store',signal:controller.signal}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{const n=Number(d.count??d.value??d.data?.count??d.data?.value??d.data);if(Number.isFinite(n)&&n>=200)badge.querySelector('strong').textContent=new Intl.NumberFormat('pt-BR').format(n);else badge.remove()}).catch(()=>badge.remove())}const style=document.createElement('style');style.textContent='.page-view-counter{display:inline-flex;align-items:center;gap:5px;margin:6px 0 14px;padding:7px 11px;border:1px solid #e5e7eb;border-radius:999px;background:#fff;color:#667085;font-size:13px}.page-view-counter strong{color:#4f46e5}';document.head.appendChild(style);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()})();
(function(){const STORAGE_KEY='deltaFavoritos';function normalizarId(v){return String(v??'').trim()}function validarFavoritos(data){return Array.isArray(data)?data.filter(f=>f&&typeof f==='object'&&!Array.isArray(f)&&normalizarId(f.id)):[]}window.getFavoritos=function(){try{return validarFavoritos(JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'))}catch(e){return[]}};window.saveFavoritos=function(list){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(validarFavoritos(list)));window.dispatchEvent(new CustomEvent('delta:favoritos-updated'))}catch(e){}};window.isFavorito=function(id){id=normalizarId(id);return getFavoritos().some(f=>normalizarId(f.id)===id)};window.toggleFavorito=function(item){item=item&&typeof item==='object'&&!Array.isArray(item)?item:{};item.id=normalizarId(item.id)||('fav-'+Date.now());const list=getFavoritos(),i=list.findIndex(f=>normalizarId(f.id)===item.id);if(i<0)list.unshift({...item,createdAt:Date.now()});else list.splice(i,1);saveFavoritos(list);return i<0};window.updateFavButtonUI=function(button){if(!button)return;const fav=isFavorito(button.dataset.id);button.classList.toggle('favorito',fav);if(button.matches('.fav-btn'))button.innerText=fav?'❤️':'🤍'};function extrairPrompt(btn){const card=btn.closest('.card,.prompt-card,article')||btn.parentElement;const prompt=card&&card.querySelector('.prompt-text,pre,.prompt,.texto-prompt');const titulo=btn.dataset.titulo||(card&&card.querySelector('h2,h3,.titulo')?.textContent)||'Prompt favorito';const texto=btn.dataset.texto||(prompt&&prompt.textContent)||'';const categoria=btn.dataset.categoria||(card&&card.dataset.categoria)||document.querySelector('main h1')?.textContent?.replace(/^\S+\s*/,'').trim()||'Geral';let id=normalizarId(btn.dataset.id);if(!id){let hash=0,s=titulo+'|'+texto;for(let i=0;i<s.length;i++)hash=((hash<<5)-hash+s.charCodeAt(i))|0;id='prompt-'+Math.abs(hash)}btn.dataset.id=id;return{id,titulo:titulo.trim(),texto:texto.trim(),categoria:categoria.trim()}};document.addEventListener('click',e=>{const btn=e.target.closest&&e.target.closest('.fav-btn');if(!btn)return;e.preventDefault();e.stopPropagation();const item=extrairPrompt(btn);toggleFavorito(item);updateFavButtonUI(btn)});function iniciar(){document.querySelectorAll('.fav-btn').forEach(btn=>{if(!btn.dataset.id)extrairPrompt(btn);updateFavButtonUI(btn)})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar()})();
// PADRAO VISUAL + PAGINACAO PARA PAGINAS COM MUITOS PROMPTS
(function(){const path=location.pathname;if(!/\/(imagens|trend|estudo|saude)\.html$/.test(path))return;const POR_PAGINA=10;let pagina=1,timer,processando=false;const style=document.createElement('style');style.textContent='.prompt-padrao{max-height:105px;overflow:hidden;white-space:pre-wrap;background:#f8fafc;border:1px solid #e5e7eb;border-radius:12px;padding:15px;line-height:1.55;font-family:inherit}.prompt-padrao.aberto{max-height:none}.ver-prompt-global{margin:8px 0 0;border:0;background:transparent;color:#5b5ce2;font-weight:800;cursor:pointer;padding:5px 0}.paginacao-prompts{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:28px 0}.paginacao-prompts button{border:1px solid #d9dce5;background:#fff;border-radius:10px;padding:10px 14px;font-weight:800;cursor:pointer}.paginacao-prompts button:disabled{opacity:.4;cursor:not-allowed}.paginacao-prompts .pag-ativa{background:#5b5ce2;color:#fff;border-color:#5b5ce2}.filtro-categorias-estudo{display:flex;gap:7px;flex-wrap:wrap;margin:-10px 0 20px}.filtro-categorias-estudo button{border:1px solid #e1e4ef;background:#fff;border-radius:999px;padding:8px 11px;font-size:12px;font-weight:800;cursor:pointer}.filtro-categorias-estudo button.ativo{background:#5b5ce2;color:#fff;border-color:#5b5ce2}@media(max-width:700px){.paginacao-prompts{gap:6px}.paginacao-prompts button{padding:9px 11px}}';document.head.appendChild(style);
function prepararCards(container){container.querySelectorAll('.card').forEach(card=>{const prompt=card.querySelector('.prompt-text,pre');if(prompt&&!prompt.dataset.padronizado){prompt.dataset.padronizado='1';prompt.classList.add('prompt-padrao');if(!card.querySelector('.ver-prompt-global')){const btn=document.createElement('button');btn.className='ver-prompt-global';btn.textContent='📖 Ver prompt completo';btn.onclick=()=>{prompt.classList.toggle('aberto');btn.textContent=prompt.classList.contains('aberto')?'📕 Recolher prompt':'📖 Ver prompt completo'};prompt.insertAdjacentElement('afterend',btn)}}})}
function coletarCards(container){const diretos=[...container.querySelectorAll(':scope > .card')];if(diretos.length)return diretos;return [...container.querySelectorAll('.grid-prompts > .card,.secao-categoria .card')]}
function aplicar(){if(processando)return;const container=document.getElementById('lista-prompts');if(!container)return;processando=true;prepararCards(container);const cards=coletarCards(container);if(!cards.length){processando=false;return}const total=Math.ceil(cards.length/POR_PAGINA);if(pagina>total)pagina=1;cards.forEach((c,i)=>c.style.display=(i>=(pagina-1)*POR_PAGINA&&i<pagina*POR_PAGINA)?'':'none');container.querySelectorAll('.secao-categoria').forEach(sec=>{const vis=[...sec.querySelectorAll('.card')].some(c=>c.style.display!=='none');sec.style.display=vis?'':'none'});let nav=document.getElementById('paginacao-prompts');if(total<=1){if(nav)nav.remove();processando=false;return}if(!nav){nav=document.createElement('nav');nav.id='paginacao-prompts';nav.className='paginacao-prompts';container.insertAdjacentElement('afterend',nav)}let html='<button data-p="prev" '+(pagina===1?'disabled':'')+'>← Anterior</button>';for(let i=1;i<=total;i++)html+='<button data-p="'+i+'" class="'+(i===pagina?'pag-ativa':'')+'">'+i+'</button>';html+='<button data-p="next" '+(pagina===total?'disabled':'')+'>Próxima →</button>';nav.innerHTML=html;nav.querySelectorAll('button:not(:disabled)').forEach(b=>b.onclick=()=>{const p=b.dataset.p;pagina=p==='prev'?pagina-1:p==='next'?pagina+1:Number(p);aplicar();container.scrollIntoView({behavior:'smooth',block:'start'})});processando=false}
function categoriasEstudo(){if(!/\/estudo\.html$/.test(path)||document.querySelector('.filtro-categorias-estudo'))return;const nivel=document.querySelector('.filtro-nivel'),busca=document.getElementById('busca');if(!nivel||!busca)return;const cats=['Todas categorias','🧭 Preparação','📚 Estruturação','🎓 Didática','🧠 Memorização','📊 Avaliação','🧠 Aprimoramento','🚀 Aplicação Profissional com IA'];const box=document.createElement('div');box.className='filtro-categorias-estudo';box.innerHTML=cats.map((c,i)=>`<button class="${i===0?'ativo':''}" data-cat="${c}">${c}</button>`).join('');nivel.insertAdjacentElement('afterend',box);box.onclick=e=>{const b=e.target.closest('button');if(!b)return;box.querySelectorAll('button').forEach(x=>x.classList.remove('ativo'));b.classList.add('ativo');busca.value=b.dataset.cat==='Todas categorias'?'':b.dataset.cat;pagina=1;if(typeof window.filtrarPrompts==='function')window.filtrarPrompts();setTimeout(aplicar,50)}}
function iniciar(){const container=document.getElementById('lista-prompts');if(!container)return;categoriasEstudo();const obs=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>{pagina=1;aplicar()},100)});obs.observe(container,{childList:true,subtree:false});setTimeout(aplicar,220)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar()})();

// ===== VER PROMPTS PARECIDOS (baseado em texto selecionado, funciona em qualquer pagina) =====
(function(){
  let botaoParecidos=null,indiceCarregado=null,carregandoIndice=false;
  function normSel(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'')}
  function palavrasChave(texto){
    const stop=new Set(['de','da','do','das','dos','a','o','as','os','e','em','para','com','um','uma','que','no','na','nos','nas','por','se','ou','ao','aos','como','pra','seu','sua','meu','minha']);
    return normSel(texto).replace(/[^\w\s]/g,' ').split(/\s+/).filter(p=>p.length>=4&&!stop.has(p));
  }
  async function carregarIndice(){
    if(indiceCarregado)return indiceCarregado;
    if(carregandoIndice)return null;
    carregandoIndice=true;
    try{
      const cache=sessionStorage.getItem('deltaSearchIndexCache');
      if(cache){
        try{const salvo=JSON.parse(cache);if(Array.isArray(salvo)&&salvo.every(function(item){return item&&typeof item==='object'})){indiceCarregado=salvo;carregandoIndice=false;return indiceCarregado}}catch(e){}
        try{sessionStorage.removeItem('deltaSearchIndexCache')}catch(e){}
      }
      const res=await fetch('/delta-prompts/search-index.js');
      if(!res.ok)throw new Error('Falha HTTP ao carregar índice: '+res.status);
      const texto=await res.text();
      const idx=texto.indexOf('['),fim=texto.lastIndexOf(']');
      if(idx<0||fim<idx)throw new Error('Formato inválido do índice de busca');
      const carregado=JSON.parse(texto.slice(idx,fim+1));
      if(!Array.isArray(carregado))throw new Error('Índice de busca não é uma lista');
      indiceCarregado=carregado;
      try{sessionStorage.setItem('deltaSearchIndexCache',JSON.stringify(indiceCarregado))}catch(e){}
    }catch(e){console.error('Erro ao carregar indice de busca:',e)}
    carregandoIndice=false;
    return indiceCarregado;
  }
  function removerBotao(){if(botaoParecidos){botaoParecidos.remove();botaoParecidos=null}}
  function criarBotao(x,y,textoSelecionado){
    removerBotao();
    botaoParecidos=document.createElement('button');
    const meuBotao=botaoParecidos;
    botaoParecidos.textContent='🔍 Ver prompts parecidos';
    botaoParecidos.style.cssText='position:fixed;left:'+x+'px;top:'+y+'px;z-index:9999;background:#5b5ce2;color:#fff;border:0;padding:9px 14px;border-radius:999px;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,.25);white-space:nowrap';
    botaoParecidos.onclick=async function(e){
      e.stopPropagation();
      botaoParecidos.textContent='🔄 Buscando...';
      const idx=await carregarIndice();
      removerBotao();
      if(!idx)return;
      mostrarResultadosParecidos(textoSelecionado,idx);
    };
    document.body.appendChild(botaoParecidos);
    setTimeout(function(){if(botaoParecidos===meuBotao)removerBotao()},6000);
  }
  function mostrarResultadosParecidos(textoSelecionado,indice){
    const palavras=palavrasChave(textoSelecionado);
    if(!palavras.length)return;
    const linkAtual=location.pathname;
    const pontuados=indice.map(item=>{
      const texto=normSel((item.titulo||'')+' '+(item.resumo||''));
      let pontos=0;
      palavras.forEach(p=>{if(texto.includes(p))pontos++});
      return{item,pontos};
    }).filter(x=>x.pontos>0).sort((a,b)=>b.pontos-a.pontos).slice(0,5);
    const overlay=document.createElement('div');
    overlay.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px';
    overlay.onclick=function(e){if(e.target===overlay)overlay.remove()};
    const card=document.createElement('div');
    card.style.cssText='background:#fff;border-radius:18px;padding:22px;max-width:420px;width:100%;max-height:75vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)';
    let html='<h2 style="margin:0 0 6px;font-size:17px">🔍 Prompts parecidos</h2><p style="margin:0 0 14px;color:#667085;font-size:13px">Baseado no texto que você selecionou. Isso ajuda a evitar duplicidade, mas não apaga nada sozinho.</p>';
    if(!pontuados.length){
      html+='<p style="color:#667085;font-size:14px">Não achamos nada parecido com esse trecho no site.</p>';
    }else{
      html+=pontuados.map(x=>'<a href="'+x.item.link+'" style="display:block;padding:11px 12px;border:1px solid #e5e7eb;border-radius:12px;margin-bottom:8px;text-decoration:none;color:#172033"><strong style="font-size:13.5px">'+(x.item.titulo||'')+'</strong><br><span style="font-size:11.5px;color:#8a92a6">'+(x.item.pagina||'')+'</span></a>').join('');
    }
    html+='<button id="fecharParecidosBtn" style="margin-top:8px;width:100%;padding:11px;border:0;background:#f1f5f9;border-radius:11px;font-weight:800;cursor:pointer">Fechar</button>';
    card.innerHTML=html;
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    document.getElementById('fecharParecidosBtn').onclick=function(){overlay.remove()};
  }
  document.addEventListener('mouseup',function(){
    setTimeout(function(){
      const sel=window.getSelection();
      const texto=sel&&sel.rangeCount?sel.toString().trim():'';
      if(texto.length>=8&&texto.length<=300){
        const range=sel.getRangeAt(0);
        const rect=range.getBoundingClientRect();
        criarBotao(Math.max(8,rect.left),Math.max(8,rect.top-42),texto);
      }else{
        removerBotao();
      }
    },10);
  });
  document.addEventListener('mousedown',function(e){
    if(botaoParecidos&&e.target!==botaoParecidos)removerBotao();
  });
})();


/* CTA hierarchy V0.8 — labels only, no feature removal */
(function(){
  function normalizarCTAs(){
    document.querySelectorAll('.acoes .copiar').forEach(function(btn){
      var t=(btn.textContent||'').trim();
      if(t==='📋 Copiar') btn.textContent='📋 Copiar e usar';
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',normalizarCTAs,{once:true});
  else normalizarCTAs();
  setTimeout(normalizarCTAs,600);
})();


/* ===== DESCOBERTA V1.0 ===== */
(function(){
  function prepararDescoberta(){
    var btn=document.querySelector('[data-descoberta="buscar"]');
    if(btn)btn.addEventListener('click',function(){
      var input=document.getElementById('busca-global')||document.querySelector('input[type="search"]');
      var alvo=document.getElementById('buscar')||input;
      if(alvo&&alvo.scrollIntoView)alvo.scrollIntoView({behavior:'smooth',block:'center'});
      setTimeout(function(){if(input){input.focus();input.select&&input.select()}},350);
    });
    var cont=document.getElementById('descobertaContinuar');
    var card=document.getElementById('continuarCard');
    if(cont&&card&&card.getAttribute('href')&&card.getAttribute('href')!=='#'){
      cont.href=card.getAttribute('href');
      cont.style.display='flex';
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepararDescoberta,{once:true});
  else prepararDescoberta();
  setTimeout(prepararDescoberta,800);
})();


/* ===== PADRONIZACAO DE CATEGORIAS V1.1 ===== */
(function(){
  function aplicarPadraoCategorias(){
    var raiz=document.body&&document.body.classList.contains('category-page')?document.body:document;
    var mapa={
      '🎛️ Mais filtros':'🎛️ Filtrar resultados',
      'Mais filtros':'🎛️ Filtrar resultados',
      '📥 Exportar todos':'📥 Exportar prompts',
      'Exportar todos':'📥 Exportar prompts',
      '💡 Sugerir um prompt':'💡 Sugerir conteúdo',
      'Sugerir um prompt':'💡 Sugerir conteúdo',
      '💡 Sugerir um modelo':'💡 Sugerir modelo',
      'Sugerir um modelo':'💡 Sugerir modelo',
      '💡 Sugerir um agente':'💡 Sugerir agente',
      'Sugerir um agente':'💡 Sugerir agente'
    };
    var seletores='button,a';
    raiz.querySelectorAll(seletores).forEach(function(el){
      var atual=(el.textContent||'').replace(/\s+/g,' ').trim();
      if(!mapa[atual]||el.dataset.deltaPadraoV11==='1')return;
      el.textContent=mapa[atual];
      el.dataset.deltaPadraoV11='1';
      if(atual.indexOf('Mais filtros')!==-1)el.setAttribute('aria-label','Filtrar resultados');
    });
    document.documentElement.setAttribute('data-delta-site-version','V1.1');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',aplicarPadraoCategorias,{once:true});
  else aplicarPadraoCategorias();
  setTimeout(aplicarPadraoCategorias,700);
})();


/* ===== INTEGRACAO DE DESCOBERTA V1.2 ===== */
(function(){
  function prepararDescobertaV12(){
    var problema=document.querySelector('[data-descoberta="problema"]');
    if(problema && problema.dataset.deltaDescobertaV12!=='1'){
      problema.addEventListener('click',function(){
        var alvo=document.getElementById('descreveProblemaSection');
        var input=document.getElementById('encaixaInput');
        if(alvo&&alvo.scrollIntoView)alvo.scrollIntoView({behavior:'smooth',block:'center'});
        setTimeout(function(){if(input){input.focus();input.select&&input.select()}},350);
      });
      problema.dataset.deltaDescobertaV12='1';
      problema.setAttribute('aria-label','Descrever um problema para encontrar um prompt');
    }
    document.querySelectorAll('.descoberta-card').forEach(function(card){
      if(card.dataset.deltaDescobertaV12==='1')return;
      card.addEventListener('keydown',function(e){
        if((e.key==='Enter'||e.key===' ')&&card.tagName==='BUTTON'){e.preventDefault();card.click();}
      });
      card.dataset.deltaDescobertaV12='1';
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepararDescobertaV12,{once:true});
  else prepararDescobertaV12();
  setTimeout(prepararDescobertaV12,900);
})();

/* ===== FEEDBACK DE BUSCA V1.3 ===== */
(function(){
  function prepararFeedbackBuscaV13(){
    var input=document.getElementById('busca-global');
    var box=document.getElementById('search-results');
    if(!input||!box||input.dataset.deltaFeedbackV13==='1')return;
    var obs=new MutationObserver(function(){
      var grid=document.getElementById('results-grid');
      if(!grid)return;
      var texto=(grid.textContent||'').replace(/\s+/g,' ').trim();
      if(!texto && input.value.trim()){
        var vazio=grid.querySelector('.delta-busca-vazia-v13');
        if(!vazio){
          grid.innerHTML='<div class="delta-busca-vazia-v13" role="status"><strong>😕 Não encontramos algo exato.</strong><span>Tente descrever a tarefa de outra forma ou use “Descrever meu problema”.</span><button type="button" data-delta-acao-problema="1">🧩 Descrever meu problema</button></div>';
          var b=grid.querySelector('[data-delta-acao-problema]');
          if(b)b.addEventListener('click',function(){
            var alvo=document.getElementById('descreveProblemaSection'),inp=document.getElementById('encaixaInput');
            if(alvo)alvo.scrollIntoView({behavior:'smooth',block:'center'});
            setTimeout(function(){if(inp)inp.focus()},350);
          });
        }
      }
    });
    obs.observe(box,{childList:true,subtree:true});
    input.dataset.deltaFeedbackV13='1';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepararFeedbackBuscaV13,{once:true});else prepararFeedbackBuscaV13();
  setTimeout(prepararFeedbackBuscaV13,1200);
})();
/* PERFIL IDOSO: oculta recursos técnicos sem remover dados salvos */
(function(){
 function ativo(){try{return localStorage.getItem('deltaPerfilAtivo')==='idoso'}catch(e){return false}}
 function aplicar(){
  var side=document.querySelector('#menu .sidebar');if(!side)return;
  var on=ativo();side.classList.toggle('delta-perfil-idoso',on);
  if(!document.getElementById('deltaPerfilIdosoStyle')){
   var st=document.createElement('style');st.id='deltaPerfilIdosoStyle';
   st.textContent='.delta-idoso-oculto{display:none!important}.delta-perfil-idoso .menu-title{font-size:14px!important}.delta-perfil-idoso .menu-links a{font-size:14px!important;min-height:42px}';
   document.head.appendChild(st);
  }
  side.querySelectorAll('.delta-idoso-oculto').forEach(function(el){el.classList.remove('delta-idoso-oculto')});
  if(!on)return;
  var groups=side.querySelectorAll('.menu-group-title');
  groups.forEach(function(t){
   if((t.textContent||'').toLowerCase().indexOf('ia & recursos avançados')>=0){
    t.classList.add('delta-idoso-oculto');
    var n=t.nextElementSibling;
    while(n&&!n.classList.contains('menu-group-title')&&!n.classList.contains('menu-item-final-titulo')){n.classList.add('delta-idoso-oculto');n=n.nextElementSibling}
   }
  });
  side.querySelectorAll('.menu-section').forEach(function(sec){
   var title=sec.querySelector('.menu-title');var name=(title?title.textContent:'').toLowerCase();
   if(name.indexOf('criadores de conteúdo')>=0||name.indexOf('testando ia')>=0||name.indexOf('recursos de ia')>=0||name.indexOf('outros recursos')>=0)sec.classList.add('delta-idoso-oculto');
  });
  side.querySelectorAll('a[href]').forEach(function(a){
   var txt=(a.textContent||'').toLowerCase(),href=(a.getAttribute('href')||'').toLowerCase();
   var termos=['novo prompt','gerador pro','espaço ia','skills','agentes de ia','codex do chatgpt','conectores','prompts do dev','chatgpt work','manus ai','gemini','claude','grok','comet','testador de ia','sites & landing pages','auditoria ux/ui','extensão chrome','programação & no-code','sistemas com ia','canivete assistente','central inteligente','pesquisa profunda','notebook'];
   var paths=['prompt_pro.html','espaco-ia.html','skills.html','agentes-ia.html','codex-chatgpt.html','conectores-ia.html','prompts-do-dev.html','sites-landing-pages.html','programacao-nocode.html','sistemas-ia.html','canivete.html','central-inteligente.html','pesquisa-profunda.html','notebooklm.html'];
   if(termos.some(function(x){return txt.indexOf(x)>=0})||paths.some(function(x){return href.indexOf(x)>=0}))a.classList.add('delta-idoso-oculto');
  });
 }
 function tituloBiblioteca(){
  var side=document.querySelector('#menu .sidebar');if(!side)return;
  // Corrige e fixa o destino do atalho rápido "Biblioteca", mesmo se um menu antigo tiver sido armazenado em cache.
  side.querySelectorAll('.delta-menu-shortcuts a').forEach(function(a){
   var b=a.querySelector('b');
   var nome=(b?b.textContent:a.textContent||'').replace(/\s+/g,' ').replace(/^📦\s*/,'').trim().toLowerCase();
   if(nome==='biblioteca'){
    a.setAttribute('href','/delta-prompts/biblioteca.html');
    a.setAttribute('aria-label','Abrir Biblioteca de prompts');
   }
  });
  // O link final fica na área "Minha Biblioteca" e também sempre usa a página dedicada.
  side.querySelectorAll('.menu-item-final').forEach(function(a){
   var nome=(a.textContent||'').replace(/\s+/g,' ').replace(/^📦\s*/,'').trim().toLowerCase();
   if(nome==='biblioteca')a.setAttribute('href','/delta-prompts/biblioteca.html');
  });
  side.querySelectorAll('.menu-item-final-titulo').forEach(function(t){
   if((t.textContent||'').toLowerCase().indexOf('minha biblioteca')>=0&&!t.dataset.deltaBibliotecaClick){
    t.dataset.deltaBibliotecaClick='1';t.setAttribute('role','link');t.setAttribute('tabindex','0');t.title='Abrir Minha Biblioteca';t.style.cursor='pointer';
    function abrir(){location.href='/delta-prompts/biblioteca.html'}
    t.addEventListener('click',abrir);
    t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir()}});
   }
  });
 }
 function run(){aplicar();tituloBiblioteca()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 var root=document.getElementById('menu');
 if(root&&window.MutationObserver)new MutationObserver(run).observe(root,{childList:true,subtree:true});
 setTimeout(run,800);setTimeout(run,1800);
 window.deltaAplicarPerfilMenu=run;
})();

// ===== V1.73 — AGRUPAMENTO DOS CONTROLES FLUTUANTES =====
(function(){
  var IDS=['deltaModoSimplesBtn','deltaModoLeituraBtn','themeToggle','deltaModoPrivadoBtn','deltaCorWrap','deltaVoltarTopoBtn','deltaCronometro','deltaInstalarBtn'];
  var observer=null;
  function instalar(){
    if(!document.body)return;
    var gear=document.getElementById('deltaAjustesFlutuantesBtn');
    var panel=document.getElementById('deltaAjustesFlutuantesPanel');
    if(!gear){
      gear=document.createElement('button');
      gear.type='button';gear.id='deltaAjustesFlutuantesBtn';
      gear.textContent='⚙️';gear.title='Abrir ajustes rápidos';
      gear.setAttribute('aria-label','Abrir ajustes rápidos');
      gear.setAttribute('aria-expanded','false');
      gear.style.cssText='position:fixed;right:18px;bottom:18px;z-index:16000;width:48px;height:48px;border-radius:50%;border:1px solid rgba(148,163,184,.45);background:#172033;color:#fff;font-size:21px;cursor:pointer;box-shadow:0 8px 24px rgba(15,23,42,.25)';
      gear.addEventListener('click',function(){
        var aberto=panel.style.display!=='none';
        panel.style.display=aberto?'none':'flex';
        gear.setAttribute('aria-expanded',aberto?'false':'true');
        gear.title=aberto?'Abrir ajustes rápidos':'Fechar ajustes rápidos';
      });
      document.body.appendChild(gear);
    }
    if(!panel){
      panel=document.createElement('div');panel.id='deltaAjustesFlutuantesPanel';
      panel.setAttribute('role','group');panel.setAttribute('aria-label','Ajustes rápidos');
      panel.style.cssText='display:none;position:fixed;right:18px;bottom:76px;z-index:15999;flex-direction:column;align-items:stretch;gap:8px;min-width:190px;max-width:calc(100vw - 36px);padding:12px;border:1px solid rgba(148,163,184,.35);border-radius:16px;background:var(--bg-card,#fff);color:var(--text-primary,#172033);box-shadow:0 14px 38px rgba(15,23,42,.22)';
      var titulo=document.createElement('strong');titulo.textContent='Ajustes rápidos';titulo.style.cssText='font-size:13px;padding:2px 4px 6px';
      panel.appendChild(titulo);document.body.appendChild(panel);
    }
    (function(){if(document.getElementById('deltaGearPosCss'))return;var st=document.createElement('style');st.id='deltaGearPosCss';st.textContent='@media(max-width:900px){body:has(.delta-bottom-nav) #deltaAjustesFlutuantesBtn{bottom:88px!important}body:has(.delta-bottom-nav) #deltaAjustesFlutuantesPanel{bottom:146px!important;max-height:calc(100vh - 220px);overflow:auto}}';document.head.appendChild(st)})();
    IDS.forEach(function(id){
      var el=document.getElementById(id);
      if(!el||el===gear||el===panel||panel.contains(el))return;
      panel.appendChild(el);
      el.style.setProperty('position','relative','important');
      el.style.setProperty('left','auto','important');
      el.style.setProperty('right','auto','important');
      el.style.setProperty('top','auto','important');
      el.style.setProperty('bottom','auto','important');
      el.style.setProperty('z-index','auto','important');
      el.style.setProperty('margin','0','important');
      el.style.setProperty('box-shadow','none','important');
      el.style.setProperty('max-width','100%','important');
      if(id==='themeToggle'&&!el.dataset.rotulo){el.dataset.rotulo='1';var atualizarTema=function(){var esc=document.documentElement.getAttribute('data-theme')==='dark';el.setAttribute('aria-label',esc?'Mudar para tema claro':'Mudar para tema escuro');el.innerHTML=esc?'☀️ Tema claro':'🌙 Tema escuro'};atualizarTema();el.addEventListener('click',function(){setTimeout(atualizarTema,30)})}
      if(id==='deltaCorWrap'){
        el.style.setProperty('display','flex','important');
        el.style.setProperty('align-items','center','important');
        el.style.setProperty('gap','8px','important');
        var colorBtn=el.querySelector('#deltaCorBtn');
        if(colorBtn){colorBtn.style.setProperty('width','100%','important');colorBtn.style.setProperty('height','40px','important');colorBtn.textContent='🎨 Cor de destaque';}
        var palette=el.querySelector('div');
        if(palette){palette.style.setProperty('position','static','important');palette.style.setProperty('width','100%','important');palette.style.setProperty('margin-top','8px','important');}
      } else {
        el.style.setProperty('width','100%','important');
        el.style.setProperty('min-height','40px','important');
        el.style.setProperty('border-radius','10px','important');
        el.style.setProperty('font-size','13px','important');
        el.style.setProperty('text-align','left','important');
        el.style.setProperty('padding','9px 12px','important');
        el.style.setProperty('background','var(--bg-card,#fff)','important'); el.style.setProperty('background-image','none','important'); if(id!=='themeToggle'&&el.textContent.trim().length<=3){var rot=el.getAttribute('aria-label')||el.title||'';if(rot&&!el.dataset.rotulo){el.dataset.rotulo='1';el.textContent=el.textContent.trim()+' '+rot.split(/[:(]/)[0].trim().slice(0,32)}}
        el.style.setProperty('color','var(--text-primary,#172033)','important');
        el.style.setProperty('border','1px solid rgba(148,163,184,.35)','important');
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',instalar,{once:true});else instalar();
  if(document.body&&window.MutationObserver){
    observer=new MutationObserver(function(){instalar()});
    observer.observe(document.body,{childList:true,subtree:true});
  }
  window.addEventListener('keydown',function(e){if(e.key==='Escape'){var p=document.getElementById('deltaAjustesFlutuantesPanel'),b=document.getElementById('deltaAjustesFlutuantesBtn');if(p&&p.style.display!=='none'){p.style.display='none';if(b)b.setAttribute('aria-expanded','false')}}});
})();


// ===== DELTA NOVO 7 DIAS: SELO AUTOMÁTICO EM PÁGINAS RECÉM-CRIADAS =====
(function(){
  'use strict';
  var REPO='jhoncorretor2025-blip/delta-prompts';
  var CACHE_KEY='deltaPaginasCriadas7DiasV1';
  var CACHE_TTL=6*60*60*1000;
  var MAX_AGE=7*24*60*60*1000;
  var observer=null,aplicando=false;
  function normalizar(path){
    try{var p=new URL(path,location.origin).pathname.split('/').filter(Boolean).join('/');return p.indexOf('delta-prompts/')===0?p.slice(14):p}catch(e){var p=String(path||'').split('?')[0].split('#')[0].split('/').filter(Boolean).join('/');return p.indexOf('delta-prompts/')===0?p.slice(14):p}
  }
  function lerCache(){
    try{var c=JSON.parse(localStorage.getItem(CACHE_KEY)||'null');if(c&&Date.now()-c.ts<CACHE_TTL&&Array.isArray(c.paths))return c.paths}catch(e){}
    return null;
  }
  function salvarCache(paths){try{localStorage.setItem(CACHE_KEY,JSON.stringify({ts:Date.now(),paths:paths}))}catch(e){}}
  function aplicar(paths){
    if(aplicando)return;aplicando=true;
    try{
      var recentes=new Set(paths.map(normalizar));
      var links=document.querySelectorAll('.sidebar a[href],#menu a[href]');
      links.forEach(function(a){
        var path=normalizar(a.getAttribute('href'));
        if(!recentes.has(path)||a.querySelector('.delta-novo-7d'))return;
        if(a.querySelector('.menu-hot')&&/NOVO/i.test(a.querySelector('.menu-hot').textContent))return;
        var selo=document.createElement('span');
        selo.className='delta-novo-7d';
        selo.textContent='NOVO';
        selo.setAttribute('aria-label','Página criada nos últimos 7 dias');
        selo.style.cssText='display:inline-flex;align-items:center;margin-left:5px;padding:2px 6px;border-radius:999px;background:#dcfce7;color:#166534;font-size:9px;font-weight:900;line-height:1.4;letter-spacing:.25px;white-space:nowrap;vertical-align:middle';
        a.appendChild(selo);
      });
    }finally{aplicando=false}
  }
  async function buscar(){
    var cache=lerCache();if(cache){aplicar(cache);return}
    try{
      var r=await fetch('https://api.github.com/repos/'+REPO+'/commits?per_page=25',{headers:{'Accept':'application/vnd.github+json'}});
      if(!r.ok)throw new Error('GitHub API indisponível');
      var commits=await r.json();
      var recentes=commits.filter(function(c){var d=c.commit&&c.commit.author&&c.commit.author.date;return d&&Date.now()-new Date(d).getTime()<=MAX_AGE}).slice(0,15);
      var detalhes=await Promise.all(recentes.map(async function(c){try{var x=await fetch(c.url,{headers:{'Accept':'application/vnd.github+json'}});return x.ok?await x.json():null}catch(e){return null}}));
      var paths=[];
      detalhes.filter(Boolean).forEach(function(d){
        (d.files||[]).forEach(function(f){
          if(f.status==='added'&&f.filename.toLowerCase().endsWith('.html')&&f.filename!=='index.html'&&f.filename!=='novidades.html'&&paths.indexOf(f.filename)===-1)paths.push(f.filename);
        });
      });
      salvarCache(paths);aplicar(paths);
    }catch(e){console.warn('Delta Prompts: não foi possível atualizar os selos de novidades.',e)}
  }
  function iniciar(){
    var root=document.querySelector('#menu')||document.body;
    if(!root)return;
    if(window.MutationObserver){
      observer=new MutationObserver(function(){var c=lerCache();if(c)aplicar(c)});
      observer.observe(root,{childList:true,subtree:true});
    }
    buscar();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar();
})();
