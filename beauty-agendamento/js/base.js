// Peças de interface compartilhadas entre o app da cliente e o painel do studio.
const ic = (n, cheio) => `<svg class="i" viewBox="0 0 256 256" aria-hidden="true">${(cheio && IF[n]) || I[n]}</svg>`;
const orbe = (c = '') => `<span class="orb ${c}">${ic('brilho', 1)}</span>`;
const logo = () => `<span class="logo"><img src="img/icone.png" alt=""><span class="lg" role="img" aria-label="Beauty Agendamento"></span></span>`;
const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const V = {}, A = {}, S = {};           // telas, ações, folhas modais
let ui = { cat: 'Todos', mes: '', busca: '', achados: null, rm: null, sheet: null, f: {}, per: 'mes', ref: '', dia: '', barra: null };
const $ = s => document.querySelector(s);
const rota = () => decodeURIComponent(location.hash.slice(1)) || 'entrar';
const ir = r => { if (rota() === r) render(); else location.hash = r; };

const topo = (t, back, dir = '') => `<div class="row sp"><div class="row">${back ? `<a class="rd" href="#${back}" aria-label="Voltar">${ic('volta')}</a>` : ''}<h2>${t}</h2></div>${dir}</div>`;
const chave = (a, v, on, txt, sub = '') => `<button class="tg" role="switch" aria-checked="${!!on}" data-a="${a}" data-v="${v}"><span class="g"><b>${txt}</b>${sub ? `<br><small class="m">${sub}</small>` : ''}</span><i></i></button>`;
const campo = (rot, id, val, attr = '') => `<label class="cp">${rot}<input id="${id}" value="${esc(val)}" ${attr}></label>`;
const info = (i, a, b = '') => `<div class="row"><span class="ic">${ic(i)}</span><div class="g"><b>${a}</b>${b ? `<br><small class="m">${b}</small>` : ''}</div></div>`;
const linkMapa = () => /^https?:\/\//.test(db.studio.mapa) ? db.studio.mapa : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(db.studio.endereco);
const linkZap = (n, t = '') => `https://wa.me/55${digitos(n)}${t ? '?text=' + encodeURIComponent(t) : ''}`;
const estrelas = n => `<span class="row" style="gap:3px;color:var(--li3)" role="img" aria-label="Nota ${n} de 5">${[1, 2, 3, 4, 5].map(i => `<svg class="i" style="width:17px;height:17px;opacity:${i <= n ? 1 : .22}" viewBox="0 0 256 256">${I.estrela}</svg>`).join('')}</span>`;
const STATUS = { confirmado: ['Confirmado', '', 'ok'], pendente: ['Aguardando sinal', 'o', 'rel'], concluido: ['Concluído', 'e', 'ok'], faltou: ['Não compareceu', 'c', 'nao'], cancelado: ['Cancelado', 'c', 'x'] };
const selo = s => `<span class="tag ${STATUS[s][1]}">${ic(STATUS[s][2])}${STATUS[s][0]}</span>`;

let tT;
function toast(msg, desfazer) {
  const t = $('#toast'); t.hidden = false; t.em = Date.now(); t.innerHTML = `<span role="status">${esc(msg)}</span>${desfazer ? '<button data-a="desfazer">Desfazer</button>' : ''}`;
  ui.antes = desfazer || null; clearTimeout(tT); tT = setTimeout(() => { t.hidden = true; }, desfazer ? 7000 : 3200);
}
A.desfazer = () => { if (ui.antes) { db = JSON.parse(ui.antes); ui.antes = null; $('#toast').hidden = true; render(); } };
const foto = () => JSON.stringify(db);
function abrir(tipo, f = {}) { $('#toast').hidden = true; ui.sheet = tipo; ui.f = f; render(); const s = $('#sheet'); s.classList.remove('abre'); void s.offsetWidth; s.classList.add('abre'); $('#sheet > div')?.focus({ preventScroll: true }); }
A.fechar = () => { ui.sheet = null; ui.f = {}; $('#sheet').classList.remove('abre'); render(); };
A.ir = v => { ui.sheet = null; ir(v); };
A.copiar = v => { const ok = () => toast('Copiado'), no = () => toast('Não deu para copiar. Selecione o texto.'); try { navigator.clipboard.writeText(v).then(ok, no); } catch { no(); } };

// calendário compartilhado: reserva da cliente, remarcação
function calendario(sel, duracao, ignorar) {
  const h0 = hoje(), prox = proximos(duracao, 3, ignorar), m0 = ui.mes || (sel.data || prox[0]?.d || h0).slice(0, 7), a = dt(m0 + '-01');
  const n = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(), cel = Array(a.getDay()).fill('<i></i>');
  for (let d = 1; d <= n; d++) {
    const k = `${m0}-${p2(d)}`, fechado = !horarioDia(k), livre = horarios(k, duracao, ignorar).length;
    cel.push(`<button data-a="dia" data-v="${k}" class="${livre ? 'ok' : fechado ? 'fx' : ''}" ${livre ? '' : 'disabled'} aria-pressed="${sel.data === k}" aria-label="${dataLonga(k)}${livre ? '' : fechado ? ', sem atendimento' : ', sem horário livre'}">${d}</button>`);
  }
  const hs = sel.data ? horarios(sel.data, duracao, ignorar) : [], parte = (t, l) => l.length ? `<div class="col" style="gap:8px"><small class="m">${t}</small><div class="hs">${l.map(h => `<button data-a="hora" data-v="${h}" aria-pressed="${sel.ini === h}">${hm(h)}</button>`).join('')}</div></div>` : '';
  return `<div class="col"><h3>Primeiros horários livres</h3>${prox.length ? '' : `<p class="pq">${ic('aviso')}<span>Não há um dia com ${dur(duracao)} seguidas livres. Tente com menos serviços ou combine com o studio pelo WhatsApp.</span></p>`}<div class="chips">${prox.map(p => `<button class="chip" data-a="rapido" data-v="${p.d}|${p.t}" aria-pressed="${sel.data === p.d && sel.ini === p.t}">${cap(dataCurta(p.d))} às ${hm(p.t)}</button>`).join('')}</div></div>
  <div class="cd c2 col"><div class="row sp"><button class="rd" data-a="mes" data-v="-1" aria-label="Mês anterior" ${m0 <= h0.slice(0, 7) ? 'disabled style="opacity:.35"' : ''}>${ic('volta')}</button><h3>${cap(MESES[a.getMonth()])} ${a.getFullYear()}</h3><button class="rd" data-a="mes" data-v="1" aria-label="Próximo mês">${ic('vai')}</button></div>
  <div class="cal">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(x => `<span>${x}</span>`).join('')}${cel.join('')}</div><small class="m">Em lilás, dias com horário livre. Riscados, sem atendimento.</small></div>
  ${sel.data ? `<div class="col" id="horas"><h3>${cap(dataLonga(sel.data))}</h3>${parte('Manhã', hs.filter(h => h < 720))}${parte('Tarde', hs.filter(h => h >= 720))}</div>` : ''}`;
}
const alvo = () => rota() === 'remarcar' ? ui.rm : dr;
A.dia = v => { const a = alvo(); a.data = v; a.ini = null; render(); $('#horas')?.scrollIntoView({ block: 'center', behavior: calmo() ? 'auto' : 'smooth' }); };
A.hora = v => { alvo().ini = +v; render(); };
A.rapido = v => { const [d, t] = v.split('|'); Object.assign(alvo(), { data: d, ini: +t }); ui.mes = d.slice(0, 7); render(); };
A.mes = v => { const c = $('.cal button').dataset.v, d = dt(c); d.setDate(1); d.setMonth(d.getMonth() + +v); ui.mes = iso(d).slice(0, 7); render(); };

// ---------- Renderização ----------
// Cada tela devolve { h: html, cta: botão fixo, nav: 'c' | 'a', t: 'dark' | 'cream', on: ao montar }.
// Na mesma rota, o morphdom atualiza só o que mudou, e as transições do CSS animam a mudança.
let rAnt = '';
const rolagem = {};
function pinta(el, html, novo) {
  if (novo || !window.morphdom || !el.firstElementChild) { el.innerHTML = html; return; }
  const n = el.cloneNode(false); n.innerHTML = html;
  morphdom(el, n, { childrenOnly: true, onBeforeElUpdated: (a, b) => { if (a.isEqualNode(b)) return false; if ('q' in a.dataset) return false; if (a.tagName === 'DETAILS') b.open = a.open; if (a.dataset.cor) b.dataset.cor = a.dataset.cor; return true; } });
}
const FLUXO = ['reserva', 'horario', 'dados', 'resumo', 'pagamento', 'assistida'];
function render() {
  const r = rota(), k = r.startsWith('p-') ? 'p' : r.startsWith('assistida-') ? 'assistida' : V[r] ? r : 'entrar';
  const v = V[k](r.split('-').slice(1).join('-')); if (!v) return;
  const novo = r !== rAnt, ant = rAnt; rAnt = r;
  const monta = () => {
    const scr = $('#scr'), adm = v.nav === 'a', x = [...scr.querySelectorAll('.chips')].map(c => c.scrollLeft), a = document.activeElement;
    const q = window.morphdom && !novo ? '' : a?.dataset?.a ? `[data-a="${a.dataset.a}"][data-v="${CSS.escape(a.dataset.v || '')}"]` : a?.id ? '#' + CSS.escape(a.id) : '';
    document.body.className = [v.t || 'cream', adm && 'adm', v.nav && 'tem-nav', 'r-' + k, ui.sheet && 'preso'].filter(Boolean).join(' ');
    $('meta[name=theme-color]').content = v.t === 'dark' ? '#19130F' : '#FCF4E9';
    const lado = FLUXO.includes(k) ? lateral(k) : '';
    if (novo) { scr.classList.remove('entra'); void scr.offsetWidth; }
    pinta(scr, `<div class="lay ${lado ? 'dois' : ''}"><div class="prin">${v.h}${v.cta ? `<div class="cta">${v.cta}</div>` : ''}</div>${lado}</div>`, novo);
    pinta($('#pe'), v.nav ? barra(v.nav, k) : ''); pinta($('#topo'), adm ? menuLateral(k) : barraTopo(k));
    if (novo) {
      scr.querySelectorAll(':is(.pg,.folha,.baixo,.gal)>*').forEach(e => e.style.setProperty('--n', Math.min(11, [...e.parentNode.children].indexOf(e))));
      scr.classList.add('entra'); if (Date.now() - ($('#toast').em || 0) > 400) $('#toast').hidden = true;
      scrollTo({ top: k === 'procedimentos' && ant.startsWith('p-') ? rolagem[r] || 0 : 0, behavior: 'instant' });
    } else scr.querySelectorAll('.chips').forEach((c, i) => c.scrollLeft = x[i] || 0);
    const sh = $('#sheet'), era = sh.dataset.t, sy = sh.firstElementChild?.scrollTop || 0; sh.hidden = !ui.sheet; sh.dataset.t = ui.sheet || '';
    if (ui.sheet) { pinta(sh, `<div class="cream" role="dialog" aria-modal="true" tabindex="-1"><div class="pega" aria-hidden="true"><i></i></div>${S[ui.sheet](ui.f)}</div>`, era !== ui.sheet); sh.firstElementChild.scrollTop = era === ui.sheet ? sy : 0; } else sh.innerHTML = '';
    if (q) try { (ui.sheet ? sh : document).querySelector(q)?.focus({ preventScroll: true }); } catch { }
    contar(novo); v.on?.(novo); salvar();
  };
  // A foto tocada no catálogo cresce até virar a foto do detalhe, e volta ao lugar.
  const id = k === 'p' ? r.slice(2) : ant.startsWith('p-') ? ant.slice(2) : '';
  if (novo && id && document.startViewTransition && !calmo() && (k === 'p' ? ant === 'procedimentos' : k === 'procedimentos')) {
    const marca = on => { const e = rota().startsWith('p-') ? $('.fotos img') : $(`[data-foto="${CSS.escape(id)}"]`); if (e) e.style.viewTransitionName = on ? 'foto' : ''; };
    const de = k === 'p' ? $(`[data-foto="${CSS.escape(id)}"]`) : $('.fotos img'); if (de) de.style.viewTransitionName = 'foto';
    document.startViewTransition(() => { monta(); marca(1); }).finished.finally(() => marca(0));
  } else monta();
}
// Números em destaque contam até o valor, partindo do anterior.
let nAnt = {};
function contar(novo) {
  if (novo) nAnt = {};
  document.querySelectorAll('[data-num]').forEach(e => {
    const v = +e.dataset.num, o = { v: nAnt[e.id] ?? 0 }; if (o.v === v) return; nAnt[e.id] = v;
    if (!window.gsap || calmo() || document.hidden) return;
    const f = e.textContent; gsap.killTweensOf(e); gsap.to(o, { v, duration: .9, ease: 'power3.out', onUpdate: () => { e.textContent = brl0(Math.round(o.v)); }, onComplete: () => { e.textContent = f; } });
  });
}
// O orbe se expande, cobre a tela e revela a conversa assistida.
function onda(el, fim) {
  const o = el?.querySelector('.orb') || el; if (!window.gsap || !o || calmo()) return fim();
  const r = o.getBoundingClientRect(), d = document.createElement('div'), s = Math.hypot(innerWidth, innerHeight) * 2.1 / r.width;
  d.className = 'onda'; d.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.width}px`; document.body.append(d);
  gsap.timeline({ onComplete: () => d.remove() }).to(d, { scale: s, duration: .55, ease: 'power3.in' }).add(fim).to(d, { opacity: 0, duration: .55, ease: 'power2.out' }, '+=.08');
}
function barra(tipo, k) {
  const n = dr.itens.length;
  const it = tipo === 'c'
    ? [['studio', 'casa', 'Início'], ['procedimentos', 'grade', 'Serviços', ['p']], ['', 'brilho', 'Me ajuda'], ['reserva', 'sacola', 'Reserva'], ['consultar', 'busca', 'Consultar', ['remarcar']]]
    : [['adm-agenda', 'cal', 'Agenda'], ['adm-financeiro', 'graf', 'Financeiro'], ['+', 'mais', 'Novo'], ['adm-servicos', 'grade', 'Serviços'], ['adm-mais', 'loja', 'Studio', ['adm-clientes', 'adm-dados', 'adm-sinal', 'adm-horarios', 'adm-materiais', 'adm-campanhas', 'adm-feedback']]];
  const at = it.findIndex(([h, , , o]) => k === h || o?.includes(k));
  return `<nav aria-label="Principal" style="--i:${Math.max(0, at)};--o:${at < 0 ? 0 : 1}">${it.map(([h, i, t], j) => j === 2
    ? `<button class="c" ${h ? 'data-a="novo"' : 'data-a="assistir"'}>${h ? `<span class="orb mais">${ic('mais')}</span>` : orbe()}${t}</button>`
    : `<a class="${j === at ? 'on' : ''}" href="#${h}" ${j === at ? 'aria-current="page"' : ''}>${ic(i, j === at)}${t}${h === 'reserva' && n ? `<em aria-label="${n} na reserva">${n}</em>` : ''}</a>`).join('')}</nav>`;
}
const barraTopo = k => { const n = dr.itens.length; return `<div class="barra"><a href="#entrar" aria-label="Página inicial">${logo()}</a><nav aria-label="Principal">${[['studio', 'Início'], ['procedimentos', 'Serviços', ['p']], ['reserva', 'Reserva', ['horario', 'dados', 'resumo', 'pagamento']], ['consultar', 'Consultar', ['remarcar', 'confirmado']]].map(([h, t, o]) => { const on = k === h || o?.includes(k); return `<a href="#${h}" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}>${t}${h === 'reserva' && n ? `<em>${n}</em>` : ''}</a>`; }).join('')}</nav><button class="bt min" data-a="assistir">${orbe()}Me ajuda</button></div>`; };
const menuLateral = k => `<div class="side"><a href="#adm-agenda" aria-label="Agenda">${logo()}</a><button class="bt" data-a="novo">${ic('mais')}Novo</button><nav aria-label="Painel">${[['adm-agenda', 'cal', 'Agenda'], ['adm-financeiro', 'graf', 'Financeiro'], ['adm-clientes', 'pessoa', 'Clientes'], ['adm-servicos', 'grade', 'Serviços'], ['adm-materiais', 'caixa', 'Materiais'], ['adm-campanhas', 'tag', 'Campanhas'], ['adm-horarios', 'rel', 'Horários'], ['adm-feedback', 'estrela', 'Comentários'], ['adm-sinal', 'cad', 'Sinal e combinados'], ['adm-dados', 'pin', 'Dados do studio']].map(([h, i, t]) => `<a href="#${h}" class="${k === h ? 'on' : ''}" ${k === h ? 'aria-current="page"' : ''}>${ic(i, k === h)}${t}</a>`).join('')}</nav><a class="lk s fim" href="#entrar">Ver o site da cliente</a></div>`;
