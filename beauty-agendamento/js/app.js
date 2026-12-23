// Eventos globais e inicialização.
{
  const mascara = v => { const d = digitos(v).slice(0, 11); return d.length < 3 ? d : `(${d.slice(0, 2)}) ${d.length > 7 ? d.slice(2, 7) + '-' + d.slice(7) : d.slice(2)}`; };
  document.addEventListener('click', e => {
    if (e.target.id === 'sheet') return A.fechar();
    const b = e.target.closest('[data-a]'); if (b && !b.disabled) { A[b.dataset.a](b.dataset.v, b); return; }
    const l = e.target.closest('a[href^="#"]'); if (l) { ui.sheet = null; if (l.hash === '#consultar') { ui.achados = null; ui.busca = ''; } }
  });
  document.addEventListener('input', e => {
    const t = e.target, s = t.dataset;
    if ('q' in s) { const q = t.value.trim().toLowerCase(), n = digitos(q); let v = 0; document.querySelectorAll('#clis > button').forEach(b => { const ok = b.dataset.t.includes(q) || (n && b.dataset.t.includes(n)); b.hidden = !ok; v += ok; }); $('#semcli').hidden = v > 0; $('#clis').hidden = !v; return; }
    if (s.d === 'fone' || s.f === 'fone' || s.st === 'whats') t.value = mascara(t.value);
    if (s.d) dr[s.d] = t.value; else if (s.f) ui.f[s.f] = t.value; else if (s.st) { if ('n' in s) { if (t.value !== '') db.studio[s.st] = Math.max(0, +t.value); } else db.studio[s.st] = t.value; } else return;
    salvar();
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'f-foto') { if (t.files[0]) lerFoto(t.files[0]); return; }
    if (t.dataset.h) { const [i, k] = t.dataset.h.split('|'), h = db.semana[i]; h[k] = +t.value; if (h[1] <= h[0]) h[1] = h[0] + 60; render(); }
    else if ('r' in t.dataset) setTimeout(render);
  });
  document.addEventListener('submit', e => { e.preventDefault(); buscar($('#busca').value); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && ui.sheet) A.fechar();
    if (e.key === 'Enter' && e.target.matches('#c-nome,#c-fone')) $('.cta .bt')?.click();
    if (e.key === 'Tab' && ui.sheet) { const l = [...$('#sheet').querySelectorAll('a,button:not(:disabled),input,select,textarea')], p = l[0], u = l.at(-1); if (e.shiftKey && (document.activeElement === p || !$('#sheet').contains(document.activeElement))) { e.preventDefault(); u.focus(); } else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); } }
  });
  // brilho que nasce no ponto do toque
  document.addEventListener('pointerdown', e => { const b = e.target.closest('.bt'); if (!b || b.disabled) return; const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca'); });
  // arrastar a folha para baixo fecha
  let y0 = null;
  document.addEventListener('pointerdown', e => { if (e.target.closest('.pega')) { y0 = e.clientY; e.target.closest('.pega').setPointerCapture(e.pointerId); } });
  document.addEventListener('pointermove', e => { if (y0 !== null) $('#sheet>div').style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
  const solta = e => { if (y0 === null) return; const d = e.clientY - y0, f = $('#sheet>div'); y0 = null; if (d > 110) A.fechar(); else { f.style.transition = 'transform .4s cubic-bezier(.34,1.56,.64,1)'; f.style.transform = ''; setTimeout(() => f.style.transition = '', 420); } };
  document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', solta);
  addEventListener('scroll', () => { rolagem[rAnt] = scrollY; }, { passive: true });
  addEventListener('pagehide', gravar);
  document.addEventListener('visibilitychange', () => { if (document.hidden) gravar(); });
  addEventListener('hashchange', () => { ui.sheet = null; render(); });
  history.scrollRestoration = 'manual';
  const inicia = hot => { carregar(hot); if (hot?.ui) ui = { ...ui, ...hot.ui, antes: null }; render(); };
  const h = window.claude?.hot; h?.snapshot?.(() => ({ db, dr, ui }));
  h?.ready ? h.ready(inicia) : inicia(h?.data);
}
