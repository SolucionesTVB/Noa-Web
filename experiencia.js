(() => {
  'use strict';
  const products = {
    cobros: {
      title: 'Cobros Inteligentes', back: 'Cartera',
      description: 'Controle su cartera, prepare avisos de vencimiento y dé seguimiento a los pagos.',
      outcome: 'Dinero protegido', icon: '✓',
      rows: [['Pagos pendientes','Priorizar cartera','Revisar'],['Recordatorio','Seguimiento oportuno','Preparar'],['Pago registrado','Control operativo','Listo']]
    },
    expedientes: {
      title: 'Expedientes Inteligentes', back: 'Documentos',
      description: 'Lea los documentos del cliente, complete formularios, identifique faltantes y reúna el expediente en un PDF listo para enviar.',
      outcome: 'Tiempo liberado', icon: '▤',
      rows: [['Documentos','Información del cliente','Leer'],['Formulario','Completar campos','Validar'],['Expediente','Organizar PDF','Preparar']]
    },
    redes: {
      title: 'Administración de redes sociales', back: 'Contenido original',
      description: 'Administración y posicionamiento de redes sociales para corredores y agentes, con publicaciones originales adaptadas a la identidad profesional, calendario y seguimiento de resultados.',
      outcome: 'Marca diferenciada', icon: '✦',
      rows: [['Contenido original','Identidad del asesor','Crear'],['Calendario','Planificar publicaciones','Organizar'],['Resultados','Evaluar actividad','Medir']]
    },
    comparativos: {
      title: 'Comparativos', back: 'Cotizaciones',
      description: 'Herramienta de apoyo para analizar cotizaciones de seguros y contrastar primas, deducibles y coberturas. Consulte por disponibilidad.',
      outcome: 'Decisiones fundamentadas', icon: '↔',
      rows: [['Cotizaciones','Organizar opciones','Revisar'],['Coberturas y deducibles','Contrastar diferencias','Analizar'],['Primas','Apoyar el criterio profesional','Comparar']]
    },
    virtual: {
      title: 'Corredor Virtual', back: 'Atención inicial',
      description: 'Solución de apoyo al asesor para recibir consultas iniciales y recopilar información sobre necesidades de seguros. Consulte por disponibilidad.',
      outcome: 'Atención apoyada', icon: '◇',
      rows: [['Consulta inicial','Identificar necesidad','Recibir'],['Información','Reunir detalles','Organizar'],['Asesor','Continuidad profesional','Apoyar']]
    }
  };
  const stage = document.getElementById('stage');
  const scene = document.getElementById('scene');
  const buttons = [...document.querySelectorAll('[data-choice]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(pointer: fine)');
  const set = (id, text) => { document.getElementById(id).textContent = text; };
  function select(key) {
    const product = products[key];
    if (!product) return;
    stage.dataset.product = key;
    buttons.forEach(b => {
      const current = b.dataset.choice === key;
      b.setAttribute('aria-pressed', String(current));
      b.classList.toggle('active', current);
    });
    set('back-title', product.back);
    set('panel-title', product.title);
    set('float-title', product.outcome);
    set('float-icon', product.icon);
    set('product-heading', product.title);
    set('product-desc', product.description);
    const rows = document.querySelectorAll('#panel-body .row');
    product.rows.forEach((r,i) => {
      rows[i].querySelector('b').textContent = r[0];
      rows[i].querySelector('small').textContent = r[1];
      const tag = rows[i].querySelector('.tag');
      tag.textContent = r[2];
      tag.classList.toggle('checked', key === 'cobros' && i === 2);
    });
    const link = document.getElementById('product-link');
    link.href = 'https://wa.me/50660457989?text=' + encodeURIComponent('Hola NOA, quiero conocer ' + product.title + '.');
    link.setAttribute('aria-label', 'Consultar por ' + product.title);
    set('product-link-text','Consultar ' + product.title);
    if (!reduced.matches) {
      scene.classList.remove('change');
      void scene.offsetWidth;
      scene.classList.add('change');
    }
  }
  const outbound = document.getElementById('outbound');
  const projectile = document.getElementById('projectile');
  const returnButton = document.getElementById('return-object');
  const hero = document.getElementById('experiencia');
  const homeCopy = document.getElementById('home-copy');
  const selectedCopy = document.getElementById('selected-copy');
  const copies = [...document.querySelectorAll('[data-product-copy]')];
  const backHome = document.getElementById('back-to-home');
  const compact = window.matchMedia('(max-width:900px)');
  let lastChoice = null;
  function showProductCopy(key) {
    lastChoice = buttons.find(b => b.dataset.choice === key) || null;
    homeCopy.hidden = true;
    selectedCopy.hidden = false;
    copies.forEach(item => { item.hidden = item.dataset.productCopy !== key; });
    hero.classList.add('product-open');
    hero.dataset.activeProduct = key;
    if (!reduced.matches) {
      selectedCopy.classList.remove('copy-enter');
      void selectedCopy.offsetWidth;
      selectedCopy.classList.add('copy-enter');
    }
    if (compact.matches) {
      const rect = stage.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) stage.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function restoreHome() {
    homeCopy.hidden = false;
    selectedCopy.hidden = true;
    copies.forEach(item => { item.hidden = true; });
    hero.classList.remove('product-open');
    delete hero.dataset.activeProduct;
    if (lastChoice && typeof lastChoice.focus === 'function') lastChoice.focus({preventScroll:true});
  }
  let retractTimer = null;
  let emergeTimer = null;
  let nextKey = null;
  let returnRequested = false;
  function beginLaunch(key) {
    clearTimeout(retractTimer);
    clearTimeout(emergeTimer);
    nextKey = null;
    returnRequested = false;
    select(key);
    showProductCopy(key);
    outbound.classList.remove('fly','retract');
    outbound.dataset.preview = key;
    outbound.dataset.active = key;
    outbound.style.setProperty('--x-angle','8deg');
    outbound.style.setProperty('--y-angle','-12deg');
    stage.classList.add('projecting');
    returnButton.hidden = false;
    void projectile.offsetWidth;
    if (!reduced.matches) {
      outbound.classList.add('fly');
      emergeTimer = setTimeout(finishEmerge,1980);
    }
  }
  function finishEmerge() {
    clearTimeout(emergeTimer);
    if (!outbound.classList.contains('fly')) return;
    outbound.classList.remove('fly');
    if (nextKey || returnRequested) beginRetract();
  }
  function beginRetract() {
    if (!outbound.dataset.active || outbound.classList.contains('retract')) return;
    clearTimeout(emergeTimer);
    outbound.classList.remove('fly');
    outbound.classList.add('retract');
    if (reduced.matches) finishRetract();
    else retractTimer = setTimeout(finishRetract,710);
  }
  function launch(key) {
    if (!products[key]) return;
    if (!outbound.dataset.active) {
      beginLaunch(key);
      return;
    }
    nextKey = key;
    returnRequested = false;
    if (!outbound.classList.contains('fly')) beginRetract();
  }
  function finishRetract() {
    clearTimeout(retractTimer);
    if (!outbound.classList.contains('retract')) return;
    outbound.classList.remove('fly','retract');
    delete outbound.dataset.active;
    if (nextKey) {
      const key = nextKey;
      beginLaunch(key);
      return;
    }
    stage.classList.remove('projecting');
    returnButton.hidden = true;
    returnRequested = false;
    restoreHome();
  }
  function retract() {
    if (!outbound.dataset.active) return;
    nextKey = null;
    returnRequested = true;
    if (!outbound.classList.contains('fly')) beginRetract();
  }
  projectile.addEventListener('animationend', e => {
    if (e.target !== projectile) return;
    if (e.animationName === 'emerge') finishEmerge();
    if (e.animationName === 'retract') finishRetract();
  });
  buttons.forEach(b => b.addEventListener('click', () => launch(b.dataset.choice)));
  returnButton.addEventListener('click',retract);
  backHome.addEventListener('click',retract);
  document.getElementById('home-logo').addEventListener('click', () => { if (outbound.dataset.active) retract(); });
  document.addEventListener('keydown',e => {if(e.key === 'Escape') retract();});
  let angle = -15;
  let elevation = 9;
  const paint = (x,y) => {
    scene.style.setProperty('--rx', x + 'deg');
    scene.style.setProperty('--ry', y + 'deg');
  };
  document.getElementById('rotate').addEventListener('click', () => {
    angle = angle === -15 ? 18 : angle === 18 ? 0 : -15;
    elevation = angle === 0 ? 0 : 9;
    paint(elevation, angle);
    if (outbound.dataset.active) {
      outbound.style.setProperty('--x-angle',elevation+'deg');
      outbound.style.setProperty('--y-angle',angle+'deg');
    }
  });
  let frame = 0;
  stage.addEventListener('pointermove', e => {
    if (reduced.matches || !fine.matches || e.target.closest('button')) return;
    const rect = stage.getBoundingClientRect();
    const x = (e.clientY - rect.top) / rect.height - .5;
    const y = (e.clientX - rect.left) / rect.width - .5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => paint(elevation - x * 15, angle + y * 24));
  });
  stage.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    paint(elevation,angle);
  });

})();
