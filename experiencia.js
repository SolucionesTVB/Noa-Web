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
    set('product-link-text','Consultar ' + product.title + ' por WhatsApp');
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
    buttons.forEach(b => { b.setAttribute('aria-pressed','false'); b.classList.remove('active'); delete b.dataset.pending; });
    set('product-heading','Soluciones NOA');
    set('product-desc','Inteligencia aplicada al trabajo del asesor.');
    const link = document.getElementById('product-link');
    link.href = 'https://wa.me/50660457989?text=' + encodeURIComponent('Hola NOA, quiero conocer sus soluciones.');
    link.setAttribute('aria-label','Consultar a NOA por WhatsApp');
    set('product-link-text','Consultar por WhatsApp');
    if (lastChoice && typeof lastChoice.focus === 'function') lastChoice.focus({preventScroll:true});
    if (!compact.matches) window.scrollTo({top:0,behavior:'instant'});
  }
  // One continuous foreground object; the copy and the backdrop are only updated after arrival.
  let phase = 'idle', queued = null, current = null, animation = null;
  let motionEnabled = true;
  const motionButton = document.getElementById('motion-toggle');
  const portal = document.getElementById('portal');
  const pose = (x,y,scale,rx,ry) =>
    'translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0px) scale('+scale+') rotateX('+rx+'deg) rotateY('+ry+'deg)';
  const resting = () => pose(0,0,.28,4,-17);
  function positions() {
    const w = stage.clientWidth, h = stage.clientHeight;
    const mobile = w < 470;
    const center = stage.getBoundingClientRect().top + h/2;
    const viewport = window.innerHeight;
    // Keep projection inside the visible browser, without clipping its outward motion.
    const safeY = (desired, scale) => {
      const radius = 155*scale;
      const low = 12 + radius - center;
      const high = viewport - 12 - radius - center;
      return low <= high ? Math.max(low, Math.min(desired, high)) : (viewport/2-center);
    };
    const peakScale = Math.min(mobile ? Math.min(1.55,w/235) : 2.05, Math.max(.85,(viewport-24)/310));
    const endScale = Math.min(mobile ? Math.min(1.19,w/245) : 1.42, Math.max(.85,(viewport-24)/310));
    return {
      near: pose(mobile ? 0 : -w*.10, safeY(mobile ? -h*.10 : -16,mobile ? .94 : 1.03), mobile ? .94 : 1.03, 4,-9),
      peak: pose(mobile ? 0 : -w*.25, safeY(mobile ? -h*.23 : -h*.13,peakScale), peakScale, 1,-5),
      end: pose(mobile ? 0 : -w*.17, safeY(mobile ? -h*.045 : -22,endScale), endScale, 8,-12)
    };
  }
  function place(value) { projectile.style.transform = value; }
  function animateFlight(frames, duration, done) {
    if (animation) animation.cancel();
    if (!motionEnabled || typeof projectile.animate !== 'function') {
      place(frames[frames.length-1].transform); done(); return;
    }
    const run = projectile.animate(frames,{duration,fill:'forwards',easing:'linear'});
    animation = run;
    run.onfinish = () => {
      if (animation !== run) return;
      place(frames[frames.length-1].transform);
      animation = null; run.cancel(); done();
    };
  }
  function processQueue() {
    if (!queued) return;
    const action = queued; queued = null;
    if (action === 'home') beginReturn(null);
    else if (current) beginReturn(action);
    else beginFlight(action);
  }
  function beginFlight(key) {
    phase = 'flying';
    buttons.forEach(b => { if (b.dataset.choice === key) b.dataset.pending='true'; else delete b.dataset.pending; });
    // Prepare the chosen object deep in the same aperture. Do not swap the page yet.
    outbound.dataset.preview = key;
    delete outbound.dataset.active;
    outbound.dataset.flight = 'inside';
    portal.classList.add('in-flight');
    place(resting());
    if (compact.matches) stage.scrollIntoView({block:'center',behavior:'instant'});
    else if (window.scrollY > 0) window.scrollTo({top:0,behavior:'instant'});
    const p = positions();
    // The first 420ms deliberately show the object deep in the frame before it rushes forward.
    // Explicit Web Animations are initiated by the visitor, not by CSS/global animation settings.
    animateFlight([
      {transform:resting(),offset:0},
      {transform:resting(),offset:.20,easing:'cubic-bezier(.42,0,.85,.7)'},
      {transform:pose(0,0,.48,5,-13),offset:.36,easing:'ease-in'},
      {transform:p.near,offset:.52,easing:'cubic-bezier(.18,.7,.22,1)'},
      {transform:p.peak,offset:.79,easing:'ease-out'},
      {transform:p.end,offset:1}
    ], 2100, () => {
      outbound.dataset.active = key;
      delete outbound.dataset.flight;
      portal.classList.remove('in-flight');
      stage.classList.add('projecting');
      returnButton.hidden = false;
      current = key;
      select(key);
      buttons.forEach(b => { delete b.dataset.pending; });
      showProductCopy(key);
      if (!compact.matches) window.scrollTo({top:0,behavior:'instant'});
      place(positions().end);
      phase = 'idle';
      processQueue();
    });
  }
  function beginReturn(next) {
    if (!current) { if (next) beginFlight(next); else restoreHome(); return; }
    phase = 'returning';
    outbound.dataset.flight = 'returning';
    const p = positions();
    animateFlight([
      {transform:projectile.style.transform || p.end,offset:0,easing:'ease-in'},
      {transform:p.near,offset:.40,easing:'ease-out'},
      {transform:resting(),offset:1}
    ], 780, () => {
      delete outbound.dataset.active; delete outbound.dataset.flight;
      stage.classList.remove('projecting'); returnButton.hidden = true;
      current = null; phase = 'idle';
      if (queued) { const q=queued; queued=null; if(q==='home') restoreHome(); else beginFlight(q); }
      else if (next) beginFlight(next); else restoreHome();
    });
  }
  function launch(key) {
    if (!products[key]) return;
    if (phase !== 'idle') { queued = key; return; }
    if (current) beginReturn(key); else beginFlight(key);
  }
  function retract() {
    if (phase !== 'idle') { queued = 'home'; return; }
    if (current) beginReturn(null);
  }
  motionButton.addEventListener('click', () => {
    motionEnabled = !motionEnabled;
    motionButton.setAttribute('aria-pressed', String(motionEnabled));
    motionButton.textContent = motionEnabled ? 'Movimiento 3D ✓' : 'Movimiento 3D —';
    if (!motionEnabled && animation) animation.finish();
  });
  place(resting());
  buttons.forEach(b => b.addEventListener('click', () => launch(b.dataset.choice)));
  returnButton.addEventListener('click',retract);
  backHome.addEventListener('click',retract);
  document.getElementById('home-logo').addEventListener('click', () => { retract(); });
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
    if (current && phase === 'idle') {
      place(positions().end.replace('rotateX(8deg) rotateY(-12deg)','rotateX('+elevation+'deg) rotateY('+angle+'deg)'));
    }
  });
  window.addEventListener('resize', () => { if (current && phase === 'idle') place(positions().end); });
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
