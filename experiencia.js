(() => {
  'use strict';
  const products = {
    cobros: {
      title: 'Cobros Inteligentes', back: 'Cartera',
      description: 'Organice pagos, recordatorios y pendientes de su cartera antes de que se conviertan en problemas.',
      outcome: 'Dinero protegido', icon: '✓',
      rows: [['Pagos pendientes','Priorizar cartera','Revisar'],['Recordatorio','Seguimiento oportuno','Preparar'],['Pago registrado','Control operativo','Listo']]
    },
    expedientes: {
      title: 'Expedientes Inteligentes', back: 'Documentos',
      description: 'Lea los documentos del cliente, complete formularios, identifique faltantes y reúna el expediente en un PDF listo para enviar.',
      outcome: 'Tiempo liberado', icon: '▤',
      rows: [['Documentos','Información del cliente','Leer'],['Formulario','Completar campos','Validar'],['Expediente','Organizar PDF','Preparar']]
    },
    leads: {
      title: 'Lead Finder', back: 'Oportunidades',
      description: 'Organice sus oportunidades comerciales y priorice los siguientes pasos para retomar conversaciones con potencial.',
      outcome: 'Clientes por recuperar', icon: '↗',
      rows: [['Oportunidades','Identificar contactos','Revisar'],['Próximo paso','Ordenar prioridades','Planear'],['Seguimiento','Retomar conversación','Acción']]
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
    if (!reduced.matches) {
      scene.classList.remove('change');
      void scene.offsetWidth;
      scene.classList.add('change');
    }
  }
  const immersive = document.getElementById('immersive');
  const visual = document.getElementById('immersive-visual');
  const originalParent = scene.parentNode;
  const originalNext = scene.nextSibling;
  const closeButton = document.getElementById('immersive-close');
  let opener = null;
  let flight = null;
  function openProduct(key, button) {
    const product = products[key];
    if (!product) return;
    select(key);
    if (!immersive || typeof immersive.showModal !== 'function') return;
    opener = button;
    const from = scene.getBoundingClientRect();
    immersive.dataset.product = key;
    set('immersive-title', product.title);
    set('immersive-desc', product.description);
    document.getElementById('immersive-link').href = document.getElementById('product-link').href;
    scene.classList.remove('change');
    visual.appendChild(scene);
    immersive.showModal();
    const to = scene.getBoundingClientRect();
    if (!reduced.matches && typeof visual.animate === 'function' && to.width > 0) {
      const dx = from.left + from.width/2 - to.left - to.width/2;
      const dy = from.top + from.height/2 - to.top - to.height/2;
      const scale = Math.max(.25,Math.min(1,from.width / to.width));
      flight = visual.animate([
        {transform: 'translate('+dx+'px,'+dy+'px) scale('+scale+')', opacity: .95},
        {transform: 'translate(0,0) scale(1.065)', opacity: 1, offset: .78},
        {transform: 'translate(0,0) scale(1)', opacity: 1}
      ], {duration: 850, easing: 'cubic-bezier(.2,.76,.18,1)', fill: 'none'});
    }
    closeButton.focus({preventScroll:true});
  }
  buttons.forEach(b => b.addEventListener('click', () => openProduct(b.dataset.choice,b)));
  closeButton.addEventListener('click', () => immersive.close());
  immersive.addEventListener('click', e => { if (e.target === immersive) immersive.close(); });
  immersive.addEventListener('close', () => {
    if (flight) { flight.cancel(); flight = null; }
    originalParent.insertBefore(scene,originalNext);
    if (opener) opener.focus({preventScroll:true});
  });
  let angle = -15;
  let elevation = 9;
  const paint = (x,y) => {
    scene.style.setProperty('--rx', x + 'deg');
    scene.style.setProperty('--ry', y + 'deg');
  };
  function rotate() {
    angle = angle === -15 ? 18 : angle === 18 ? 0 : -15;
    elevation = angle === 0 ? 0 : 9;
    paint(elevation, angle);
  }
  document.getElementById('rotate').addEventListener('click',rotate);
  document.getElementById('immersive-rotate').addEventListener('click',rotate);
  let frame = 0;
  function tilt(e) {
    if (reduced.matches || !fine.matches || e.target.closest('button')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - rect.top) / rect.height - .5;
    const y = (e.clientX - rect.left) / rect.width - .5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => paint(elevation - x * 15, angle + y * 24));
  }
  function resetTilt() {
    cancelAnimationFrame(frame);
    paint(elevation,angle);
  }
  for (const surface of [stage,visual]) {
    surface.addEventListener('pointermove',tilt);
    surface.addEventListener('pointerleave',resetTilt);
  }
})();
