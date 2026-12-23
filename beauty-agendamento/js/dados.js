// Estado, regras de negócio e dados iniciais do protótipo.
// Procedimentos, preços, agenda de dezembro e combinados vêm do Protocolo de Atendimento do studio.
// Durações, materiais, endereço, clientes e histórico são exemplos.
const CHAVE = 'beauty-agendamento-v3';
const FOTOS = ['lilas', 'palma', 'janela', 'escuro', 'detalhe', 'perto', 'lavanda', 'cereja', 'cafe-perto'].map(n => `img/${n}.jpg`);
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const p2 = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const dt = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
const hoje = () => iso(new Date());
const agora = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const somaDias = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const hm = m => `${p2(Math.floor(m / 60))}:${p2(m % 60)}`;
const min = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? p2(m % 60) : ''}`;
const brl = n => (n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const brl0 = n => Math.abs(n % 1) < .005 ? 'R$\u00a0' + Math.round(n).toLocaleString('pt-BR') : brl(n);
const dataLonga = s => { const d = dt(s); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const dataCurta = s => s === hoje() ? 'hoje' : s === somaDias(hoje(), 1) ? 'amanhã' : `${DIAS[dt(s).getDay()].slice(0, 3)}, ${dt(s).getDate()}/${p2(dt(s).getMonth() + 1)}`;
const dm = s => `${p2(dt(s).getDate())}/${p2(dt(s).getMonth() + 1)}`;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const cent = n => Math.round(n * 100) / 100;
const uid = () => Math.random().toString(36).slice(2, 9);
const digitos = s => String(s || '').replace(/\D/g, '');
const codigo = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ', n = '23456789', r = s => s[Math.floor(Math.random() * s.length)]; return `BA-${r(a)}${r(n)}${r(a)}${r(n)}`; };

function sementes() {
  const base = {
    v: 1,
    studio: {
      nome: 'Espaço Nails MJ', dona: 'Maria José', insta: '@Espaconails_mj', whats: '(99) 90000-0555',
      endereco: 'Rua das Acácias, 120, Centro', referencia: 'Portão lilás, ao lado da farmácia', mapa: '',
      pix: '(99) 90000-0555', pixNome: 'Espaço Nails MJ',
      sinalTipo: 'pct', sinalPct: 30, sinalFixo: 30, tolerancia: 10, taxa: 10, limite: 15, remarca: 48, feedback: true, taxaCartao: 4,
      logoOn: true, recadoOn: true, recado: 'Dezembro é o mês mais desejado do ano e também o mais disputado na agenda. Obrigada por me escolher para fazer parte das suas festas.'
    },
    semana: [null, [600, 1020], [600, 1020], [600, 1020], [600, 1020], [600, 1020], [600, 1020]],
    temporadas: [{ id: 't1', nome: 'Temporada de festas', de: '2026-12-18', ate: '2026-12-30', h: [480, 1020] }],
    datas: { '2026-12-24': [480, 780], '2026-12-25': null, '2026-12-31': null, '2027-01-01': null },
    materiais: [
      { id: 'gel', nome: 'Gel construtor', un: 'g', qtd: 212, minimo: 80, custo: 1.1 },
      { id: 'tips', nome: 'Moldes e tips', un: 'un', qtd: 64, minimo: 100, custo: .25 },
      { id: 'esmalte', nome: 'Esmalte em gel', un: 'ml', qtd: 96, minimo: 40, custo: 1.3 },
      { id: 'primer', nome: 'Primer e desidratador', un: 'ml', qtd: 38, minimo: 15, custo: .9 },
      { id: 'top', nome: 'Top coat', un: 'ml', qtd: 44, minimo: 20, custo: 1.2 },
      { id: 'lixa', nome: 'Lixa descartável', un: 'un', qtd: 31, minimo: 25, custo: .8 },
      { id: 'removedor', nome: 'Removedor', un: 'ml', qtd: 620, minimo: 200, custo: .04 }
    ],
    servicos: [
      { id: 'alongamento-simples', nome: 'Alongamento simples', cat: 'Alongamento', preco: 135, dur: 120, foto: [0, 3], desc: 'Unhas alongadas com acabamento natural, sem esmaltação ou decoração.', inclui: ['Preparação das unhas', 'Alongamento e formato à sua escolha', 'Acabamento natural'], preparo: 'Venha sem esmalte. Se já usa extensão, avise no agendamento.', mats: { gel: 12, tips: 10, primer: 1, top: 1, lixa: 1 }, ativo: true },
      { id: 'alongamento-esmaltacao', nome: 'Alongamento + esmaltação', cat: 'Alongamento', preco: 160, dur: 150, foto: [6, 5, 7], desc: 'Alongamento completo com esmaltação em gel ou decoração.', inclui: ['Preparação das unhas', 'Alongamento e formato à sua escolha', 'Esmaltação em gel ou decoração'], preparo: 'Separe fotos de referência da cor ou decoração que você gosta.', mats: { gel: 12, tips: 10, primer: 1, esmalte: 3, top: 1.5, lixa: 1 }, ativo: true },
      { id: 'manutencao', nome: 'Manutenção', cat: 'Manutenção', preco: 110, dur: 105, foto: [2, 4], desc: 'Cuidado de quem já usa alongamento, com esmaltação em gel ou sem esmaltação.', inclui: ['Reposição na área de crescimento', 'Ajuste do formato', 'Esmaltação em gel, se quiser'], preparo: 'Se alguma unha quebrou ou está faltando, avise com antecedência.', mats: { gel: 6, primer: 1, esmalte: 3, top: 1.5, lixa: 1 }, ativo: true },
      { id: 'banho-de-gel', nome: 'Banho de gel', cat: 'Esmaltação', preco: 115, dur: 90, foto: [7, 1], desc: 'Camada de gel sobre a unha natural, com esmaltação em gel ou decoração.', inclui: ['Preparação das unhas', 'Camada de gel na unha natural', 'Esmaltação em gel ou decoração'], preparo: 'Venha sem esmalte comum nas unhas.', mats: { gel: 5, primer: 1, esmalte: 3, top: 1.5, lixa: 1 }, ativo: true },
      { id: 'esmaltacao-em-gel', nome: 'Esmaltação em gel', cat: 'Esmaltação', preco: 55, dur: 60, foto: [8, 4], desc: 'Esmaltação em gel nas unhas naturais.', inclui: ['Preparação das unhas', 'Esmaltação em gel na cor escolhida'], preparo: '', mats: { primer: .5, esmalte: 3, top: 1.5, lixa: 1 }, ativo: true }
    ].map(s => ({ ...s, fotos: s.foto.map(i => FOTOS[i]) })),
    campanhas: [
      { id: 'c1', nome: 'Semana da esmaltação', de: '2026-11-16', ate: '2026-11-28', pct: 10, serv: ['esmaltacao-em-gel', 'banho-de-gel'], ativa: true },
      { id: 'c2', nome: 'Volta das festas', de: '2027-01-04', ate: '2027-01-23', pct: 15, serv: ['manutencao'], ativa: true }
    ],
    feedbacks: [
      { id: 'f1', nome: 'Cliente de exemplo', nota: 5, texto: 'Aqui aparece o comentário de uma cliente atendida, com o nome que ela autorizar.', visivel: false, exemplo: true },
      { id: 'f2', nome: 'Cliente de exemplo', nota: 5, texto: 'O studio cadastra, edita e escolhe quais comentários ficam visíveis.', visivel: false, exemplo: true }
    ],
    saidas: [], reservas: []
  };
  // Histórico de exemplo, sempre relativo ao dia em que o protótipo é aberto.
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const nomes = ['Ana Paula', 'Beatriz', 'Camila', 'Daniela', 'Elisa', 'Fernanda', 'Gabriela', 'Helena', 'Isabela', 'Juliana', 'Larissa', 'Marina', 'Natália', 'Patrícia', 'Renata', 'Sabrina', 'Tatiane', 'Vanessa'];
  // 72 clientes de exemplo: algumas voltam sempre, outras vieram poucas vezes.
  let q = 11, cAnt = -1; const sorteia = () => { q = (q * 48271) % 2147483647; let c = Math.floor((q / 2147483647) ** 1.8 * 72); if (c === cAnt) c = (c + 1) % 72; return cAnt = c; };
  const h0 = hoje(), peso = [0, 1, 1, 2, 2, 2, 3, 4, 4];
  const faz = (data, ini, sv, i, extra) => {
    const camp = base.campanhas.find(c => data >= c.de && data <= c.ate && c.serv.includes(sv.id));
    const preco = cent(sv.preco * (1 - (camp ? camp.pct : 0) / 100));
    const c = sorteia(), n = `${nomes[c * 5 % 18]} ${'SRMC'[Math.floor(c / 18)]}.`;
    return { id: 'h' + i, cod: `BA-${'ABCDEFGHJKLMNPQRSTUVWXYZ'[i % 24]}${2 + i % 8}${'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(i / 24) % 24]}${2 + Math.floor(i / 8) % 8}`, nome: n, fone: `(99) 90000-${2000 + c * 37}`, itens: [{ sid: sv.id, nome: sv.nome, preco, cheio: sv.preco, dur: sv.dur }], data, ini, dur: sv.dur, total: preco, sinal: cent(preco * .3), sinalPago: true, metodo: 'Pix', status: 'confirmado', via: i % 3 ? 'sozinha' : 'assistida', camp: camp?.id, ...extra };
  };
  let i = 0;
  const custo = sv => Object.entries(sv.mats).reduce((t, [k, q]) => t + q * base.materiais.find(m => m.id === k).custo, 0);
  const inicio = Math.round((dt(`${dt(h0).getFullYear() - 1}-01-01`) - dt(h0)) / 864e5);
  for (let d = inicio; d <= 12; d++) {
    const data = somaDias(h0, d), h = horarioDia(data, base); if (!h) continue;
    const alvo = d === 0 ? 3 : d > 0 ? 1 + Math.floor(rnd() * 3) : Math.min(4, Math.floor(rnd() * (dt(data).getFullYear() < dt(h0).getFullYear() ? 2.9 : 3.4)) + (d > -45 ? 1 : 0));
    let t = h[0] + (d > 0 && rnd() > .5 ? 60 : 0);
    for (let k = 0; k < alvo; k++) {
      const sv = base.servicos[peso[Math.floor(rnd() * peso.length)]];
      if (t + sv.dur > h[1]) break;
      const r = rnd(), feito = d < 0 || (d === 0 && k === 0 && t + sv.dur < agora());
      const st = feito ? (r > .965 ? 'faltou' : 'concluido') : (d > 0 && r > .9 ? 'pendente' : 'confirmado');
      base.reservas.push(faz(data, t, sv, i++, { status: st, sinalPago: st !== 'pendente', custo: st === 'concluido' ? cent(custo(sv)) : 0, recebido: st === 'concluido' ? ['Pix', 'Cartão', 'Dinheiro'][Math.floor(rnd() * 3)] : '' }));
      t += sv.dur + 30 * Math.floor(rnd() * 3);
    }
  }
  // Duas clientes com o mesmo final de WhatsApp, para testar a consulta pelo código.
  const fut = base.reservas.filter(r => r.data > h0 && r.status === 'confirmado');
  if (fut[0]) Object.assign(fut[0], { nome: 'Marina', fone: '(99) 90000-4821', cod: 'BA-M4R8' });
  if (fut[1]) Object.assign(fut[1], { nome: 'Camila', fone: '(99) 90000-1010', cod: 'BA-C2A5' });
  if (fut[2]) Object.assign(fut[2], { nome: 'Helena', fone: '(99) 90001-1010', cod: 'BA-H7E3' });
  base.saidas = base.reservas.filter(r => r.status === 'concluido').slice(-6).reverse().map(r => ({ id: uid(), data: r.data, tipo: 'saida', nome: r.itens[0].nome, quem: r.nome, linhas: Object.entries(base.servicos.find(s => s.id === r.itens[0].sid).mats).map(([m, q]) => ({ m, q })) }));
  return base;
}
const rascunho = () => ({ fluxo: 's', itens: [], remocao: false, quebrada: false, obs: '', data: '', ini: null, nome: '', fone: '', pag: 'pix', aceite: false, desejo: '', ultimo: '' });

// horário de funcionamento de um dia: data especial, depois temporada, depois semana
function horarioDia(d, base = db) {
  if (d in base.datas) return base.datas[d];
  const t = base.temporadas.find(t => d >= t.de && d <= t.ate);
  return t ? t.h : base.semana[dt(d).getDay()];
}
const OCUPA = ['confirmado', 'pendente', 'concluido'];
function horarios(d, duracao, ignorar) {
  const h = horarioDia(d), h0 = hoje(); if (!h || d < h0) return [];
  const oc = db.reservas.filter(r => r.data === d && r.id !== ignorar && OCUPA.includes(r.status)), out = [];
  for (let t = h[0]; t + duracao <= h[1]; t += 30) {
    if (d === h0 && t < agora() + 60) continue;
    if (oc.every(r => t + duracao <= r.ini || t >= r.ini + r.dur)) out.push(t);
  }
  return out;
}
function proximos(duracao, n = 3, ignorar) {
  const out = [];
  for (let i = 0, d = hoje(); i < 90 && out.length < n; i++, d = somaDias(d, 1)) { const h = horarios(d, duracao, ignorar); if (h.length) out.push({ d, t: h[0] }); }
  return out;
}
const servico = id => db.servicos.find(s => s.id === id);
const campanhaDe = (sid, d = hoje()) => db.campanhas.filter(c => c.ativa && d >= c.de && d <= c.ate && c.serv.includes(sid)).sort((a, b) => b.pct - a.pct)[0];
const precoDe = s => { const c = campanhaDe(s.id); return c ? cent(s.preco * (1 - c.pct / 100)) : s.preco; };
const sinalDe = total => cent(Math.min(total, db.studio.sinalTipo === 'pct' ? total * db.studio.sinalPct / 100 : total ? db.studio.sinalFixo : 0));
function conta() {
  const sv = dr.itens.map(servico).filter(s => s && s.ativo);
  const cheio = sv.reduce((t, s) => t + s.preco, 0), total = cent(sv.reduce((t, s) => t + precoDe(s), 0));
  return { sv, cheio, total, desc: cent(cheio - total), dur: sv.reduce((t, s) => t + s.dur, 0) + (dr.remocao ? 30 : 0), sinal: sinalDe(total), resto: cent(total - sinalDe(total)) };
}
// Clientes são reconhecidas pelo WhatsApp usado nas reservas.
function clientes() {
  const m = new Map();
  [...db.reservas].sort((a, b) => a.data + p2(a.ini / 60 | 0) < b.data + p2(b.ini / 60 | 0) ? 1 : -1).forEach(r => { const k = digitos(r.fone); if (!m.has(k)) m.set(k, { k, nome: r.nome, fone: r.fone, rs: [] }); m.get(k).rs.push(r); });
  return [...m.values()].map(c => { const ok = c.rs.filter(r => r.status === 'concluido'); return { ...c, visitas: ok.length, gasto: cent(ok.reduce((t, r) => t + r.total, 0)), ultima: ok[0]?.data, faltas: c.rs.filter(r => r.status === 'faltou').length, prox: c.rs.filter(r => r.data >= hoje() && ['confirmado', 'pendente'].includes(r.status)).at(-1) }; }).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}
function periodo(tipo, ref) {
  const d = dt(ref), a = d.getFullYear(), m = d.getMonth();
  if (tipo === 'dia') return { de: ref, ate: ref, nome: ref === hoje() ? 'Hoje' : cap(dataLonga(ref)), ant: somaDias(ref, -1), prox: somaDias(ref, 1) };
  if (tipo === 'quinzena') { const q1 = d.getDate() <= 15; const de = iso(new Date(a, m, q1 ? 1 : 16)), ate = iso(q1 ? new Date(a, m, 15) : new Date(a, m + 1, 0)); return { de, ate, nome: `${dt(de).getDate()} a ${dt(ate).getDate()} de ${MESES[m]}`, ant: somaDias(de, -1), prox: somaDias(ate, 1) }; }
  if (tipo === 'mes') return { de: iso(new Date(a, m, 1)), ate: iso(new Date(a, m + 1, 0)), nome: `${cap(MESES[m])} de ${a}`, ant: iso(new Date(a, m - 1, 1)), prox: iso(new Date(a, m + 1, 1)) };
  return { de: `${a}-01-01`, ate: `${a}-12-31`, nome: String(a), ant: `${a - 1}-01-01`, prox: `${a + 1}-01-01` };
}
// faturamento = atendimentos concluídos + sinais retidos de falta ou desistência (se o studio cancela, o sinal volta para a cliente)
const receita = r => r.status === 'concluido' ? r.total + (r.taxa || 0) : ['faltou', 'cancelado'].includes(r.status) && r.sinalPago && !r.devolvido ? r.sinal : 0;
function resumo(de, ate) {
  const rs = db.reservas.filter(r => r.data >= de && r.data <= ate), ok = rs.filter(r => r.status === 'concluido');
  const fat = cent(rs.reduce((t, r) => t + receita(r), 0)), custo = cent(ok.reduce((t, r) => t + (r.custo || 0), 0));
  return { rs, ok, fat, custo, n: ok.length, ticket: ok.length ? cent(ok.reduce((t, r) => t + r.total, 0) / ok.length) : 0, retido: cent(rs.filter(r => r.status !== 'concluido').reduce((t, r) => t + receita(r), 0)), aberto: cent(rs.filter(r => r.status === 'confirmado').reduce((t, r) => t + r.total - r.sinal, 0)) };
}

let db, dr;
function carregar(hot) {
  let g = hot; if (!g?.db) try { g = JSON.parse(localStorage.getItem(CHAVE)); } catch { }
  db = g?.db?.v === 1 ? g.db : sementes(); dr = { ...rascunho(), ...(g?.dr || {}) };
}
let tS;
function salvar() { clearTimeout(tS); tS = setTimeout(gravar, 200); }
function gravar() { clearTimeout(tS); try { localStorage.setItem(CHAVE, JSON.stringify({ db, dr })); } catch { } }
