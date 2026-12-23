// App da cliente: entrada, catálogo, fluxo "Faço sozinha", fluxo assistido, pagamento e consulta.
const ajudaZap = () => `<a class="lk" target="_blank" rel="noopener" href="${linkZap(db.studio.whats, 'Oi! Preciso de ajuda para agendar.')}">${ic('zap')}Falar com o studio</a>`;
const preco = s => { const p = precoDe(s); return `<span class="pr">${brl0(p)}</span>${p < s.preco ? ` <s>${brl0(s.preco)}</s>` : ''}`; };
const regraSinal = () => db.studio.sinalTipo === 'pct' ? `${db.studio.sinalPct}% do valor` : brl(db.studio.sinalFixo);

const CORES = [['nude', 'Nude', '#D9B9A2'], ['lilas', 'Lilás', '#C08EF0'], ['cereja', 'Cereja', '#A31D3C'], ['cafe', 'Café', '#4A2E24']];
let giraCor;
V.entrar = () => {
  const p = proximos(60, 1)[0];
  return { t: 'dark', h: `<div class="ent">${logo()}
  <div class="palco"><div class="disco"></div><div class="mao" data-cor="lilas"><img src="img/mao.webp" alt="Mão com unhas esmaltadas"><img class="lilas" src="img/esmalte-lilas.webp" alt=""><img class="cereja" src="img/esmalte-cereja.webp" alt=""><img class="cafe" src="img/esmalte-cafe.webp" alt=""></div>
  <div class="cores vidro" role="group" aria-label="Experimente uma cor">${CORES.map(([k, n, c]) => `<button data-a="cor" data-v="${k}" style="--c:${c}" aria-label="${n}" aria-pressed="${k === 'lilas'}"></button>`).join('')}</div>
  ${p ? `<div class="flut a vidro">${ic('cal')}<span>Próximo horário livre<b>${cap(dataCurta(p.d))} às ${hm(p.t)}</b></span></div>` : ''}</div>
  <div class="baixo"><h1>Como você quer agendar?</h1>
  <button class="esc2 a" data-a="assistir">${orbe()}<span class="g"><strong>Solicitar com assistência</strong><span>Melhor para o primeiro pedido. A gente escolhe com você, passo a passo.</span></span></button>
  <button class="esc2 b" data-a="fluxo" data-v="s"><span class="rd">${ic('mao')}</span><span class="g"><strong>Faço sozinha</strong><span class="m">Já sei o que quero. Vou direto aos serviços e horários.</span></span></button>
  <div class="row sp"><a class="lk s" href="#consultar">Consultar agendamento</a><a class="lk s" href="#adm-agenda">Área do studio</a></div></div></div>`,
    on: novo => {
      if (!novo) return; clearInterval(giraCor); let i = 1; if (!calmo()) giraCor = setInterval(() => { if (!$('.mao')) return clearInterval(giraCor); pintaMao(CORES[i = (i + 1) % 4][0]); }, 3400);
      const c = $('.palco'); if (window.gsap && matchMedia('(hover:hover)').matches && !calmo()) { const x = gsap.quickTo('.mao', 'x', { duration: .9, ease: 'power3' }), y = gsap.quickTo('.mao', 'y', { duration: .9, ease: 'power3' }), r = gsap.quickTo('.mao', 'rotation', { duration: 1.1, ease: 'power3' }); c.closest('.ent').onpointermove = e => { const a = e.clientX / innerWidth - .5, b = e.clientY / innerHeight - .5; x(a * 34); y(b * 24); r(a * 5); }; }
    } };
};
const pintaMao = k => { $('.mao').dataset.cor = k; document.querySelectorAll('.cores button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k)); };
A.cor = v => { clearInterval(giraCor); pintaMao(v); };
A.fluxo = v => { dr.fluxo = v; ir(v === 'a' ? 'assistida-1' : 'procedimentos'); };
A.assistir = (v, el) => onda(el, () => A.fluxo('a'));

// A logo do studio (dourada) convive com o lilás, que segue como cor de ação.
const selinho = () => `<span class="selinho"><img src="img/espaco-nails-mono.webp" alt=""></span>`;
V.studio = () => {
  const s = db.studio, fb = s.feedback ? db.feedbacks.filter(f => f.visivel) : [], u = db.reservas.find(r => r.cod === dr.ultimo && r.data >= hoje() && OCUPA.includes(r.status)), h = horarioDia(hoje());
  return { t: 'dark', nav: 'c', h: `<div class="pg"><div class="capa"><img src="${FOTOS[6]}" alt="Unhas lilás em gel"><div class="vidro"><div>${s.logoOn === false ? `<h1>${esc(s.nome)}</h1>` : `<h1 class="marca"><img src="img/espaco-nails.webp" width="960" height="560" alt="${esc(s.nome)}"></h1>`}<p class="m" style="margin-top:12px">com ${esc(s.dona)}, atendimento individual e com hora marcada</p></div><a class="bt" href="#procedimentos">Ver serviços</a></div></div>
  ${u ? `<button class="cd li row" data-a="abrirCod" data-v="${u.cod}">${ic('cal', 1)}<span class="g"><b>Seu próximo horário</b><br><small>${cap(dataLonga(u.data))} às ${hm(u.ini)}</small></span>${ic('vai')}</button>` : ''}
  <div class="duo"><div class="cd"><span class="ic">${ic('rel')}</span><span><small class="m">Hoje</small><br><b>${h ? `${hm(h[0])} às ${hm(h[1])}` : 'Sem atendimento'}</b></span></div><a class="cd" target="_blank" rel="noopener" href="${esc(linkMapa())}"><span class="row sp"><span class="ic">${ic('pin')}</span>${ic('seta')}</span><span><small class="m">Como chegar</small><br><b>${esc(s.endereco)}</b></span></a><a class="cd" target="_blank" rel="noopener" href="${linkZap(s.whats, 'Oi! Preciso de ajuda para agendar.')}"><span class="row sp"><span class="ic">${ic('zap')}</span>${ic('seta')}</span><span><small class="m">WhatsApp</small><br><b>Falar com o studio</b></span></a><a class="cd" href="#consultar"><span class="row sp"><span class="ic">${ic('busca')}</span>${ic('vai')}</span><span><small class="m">Já reservou?</small><br><b>Consultar horário</b></span></a></div>
  <div class="col" style="gap:16px"><div class="row sp"><h2>Serviços</h2><a class="lk s" href="#procedimentos">Ver todos</a></div><div class="chips" style="gap:12px">${db.servicos.filter(x => x.ativo).map(x => cartaoServ(x, 'mini')).join('')}</div></div>
  ${s.recadoOn && s.recado.trim() ? `<div class="recado">${s.logoOn === false ? '' : `<img class="mono" src="img/espaco-nails-mono.webp" alt="">`}<p>${esc(s.recado)}</p><b>Com carinho, ${esc(s.dona)}</b></div>` : ''}
  <div class="col" style="gap:20px"><h2>Do pedido ao horário marcado</h2><div class="etapas">${[['grade', 'Escolha o procedimento', 'Com preço e duração sempre à vista'], ['cal', 'Escolha o horário', 'Só aparecem horários realmente livres'], ['cad', 'Pague o sinal', `${cap(regraSinal())}, descontado do total no dia`], ['ok', 'Receba o código', 'Com ele você consulta e remarca']].map(([i, a, b]) => `<div><span class="ic">${ic(i)}</span><span><b>${a}</b><small class="m">${b}</small></span></div>`).join('')}</div></div>
  ${fb.length ? depoimentos(fb) : ''}<div class="rodape"><span class="s m">${esc(s.insta)}</span><a class="lk s" href="#adm-agenda">Área do studio</a></div></div>` };
};
const depoimentos = fb => `<div class="col"><h2>O que dizem as clientes</h2><div class="chips">${fb.map(f => `<div class="cd col" style="flex:none;width:min(272px,78vw);align-content:start">${estrelas(f.nota)}<p>${esc(f.texto)}</p><small class="m">${esc(f.nome)}${f.exemplo ? ', texto ilustrativo' : ''}</small></div>`).join('')}</div></div>`;

const cartaoServ = (s, c = '') => { const on = dr.itens.includes(s.id), k = campanhaDe(s.id); return `<div class="sv ${c}"><img src="${s.fotos[0]}" alt="" data-foto="${s.id}"><a href="#p-${s.id}"><span class="tx vidro"><h3>${esc(s.nome)}</h3><span class="vl"><span>${preco(s)}<small>${dur(s.dur)}</small></span></span></span></a>${k ? `<span class="tag">-${k.pct}%</span>` : ''}<button class="mais ${on ? 'on' : ''}" data-a="item" data-v="${s.id}" aria-pressed="${on}" aria-label="${on ? 'Remover' : 'Adicionar'} ${esc(s.nome)}">${ic(on ? 'ok' : 'mais')}</button></div>`; };
V.procedimentos = () => {
  const at = db.servicos.filter(s => s.ativo), cats = ['Todos', ...new Set(at.map(s => s.cat))], l = at.filter(s => ui.cat === 'Todos' || s.cat === ui.cat), c = conta();
  const camp = db.campanhas.find(c => campanhaDe(c.serv[0])?.id === c.id);
  return { t: 'dark', nav: 'c', cta: c.sv.length ? `<a class="bt" href="#reserva"><span>${c.sv.length} ${c.sv.length > 1 ? 'serviços' : 'serviço'}, ${brl0(c.total)}</span><span style="margin-left:auto" class="row">Continuar ${ic('vai')}</span></a>` : '', h: `<div class="pg"><div class="row sp"><div><h1>Serviços</h1><p class="m" style="margin-top:6px">Toque na foto para ver os detalhes</p></div><a class="rd" href="#entrar" aria-label="Trocar forma de agendar">${ic('loop')}</a></div>
  <div class="chips">${cats.map(x => `<button class="chip" data-a="cat" data-v="${esc(x)}" aria-pressed="${ui.cat === x}">${esc(x)}</button>`).join('')}</div>
  ${camp ? `<div class="cd li row">${ic('tag', 1)}<div class="g"><b>${esc(camp.nome)}</b><br><small>${camp.pct}% de desconto até ${dm(camp.ate)}</small></div></div>` : ''}
  <div class="gal"><div class="eu" id="eu">${orbe()}<h3>Não sabe qual escolher?</h3><button class="bt esc min" data-a="assistir" style="width:100%">Me ajuda</button></div>${l.map(s => cartaoServ(s).replace('<div class="sv', `<div id="sv-${s.id}" class="sv`)).join('')}</div></div>` };
};
A.cat = v => { ui.cat = v; render(); };
A.item = v => { const i = dr.itens.indexOf(v); i < 0 ? dr.itens.push(v) : dr.itens.splice(i, 1); dr.ini = null; render(); };

V.p = id => {
  const s = servico(id); if (!s) { ir('procedimentos'); return; }
  const sin = sinalDe(precoDe(s)), st = db.studio, on = dr.itens.includes(s.id), fb = st.feedback ? db.feedbacks.filter(f => f.visivel) : [];
  return { cta: `<div class="row"><button class="rd" style="width:56px;height:56px" data-a="item" data-v="${s.id}" aria-pressed="${on}" aria-label="${on ? 'Remover da' : 'Adicionar à'} reserva">${ic(on ? 'ok' : 'sacola')}</button><button class="bt" data-a="reservar" data-v="${s.id}">Reservar este serviço</button></div>`,
    h: `<div class="det"><div class="galeria"><a class="rd volta vidro" href="#procedimentos" aria-label="Voltar">${ic('volta')}</a><div class="fotos" tabindex="0" aria-label="Fotos do serviço">${s.fotos.map((f, i) => `<img src="${f}" alt="Foto ${i + 1} de ${esc(s.nome)}">`).join('')}</div>${s.fotos.length > 1 ? `<div class="pts vidro">${s.fotos.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}</div>
  <div class="folha"><div class="pux"></div><div class="col" style="gap:12px;justify-items:start"><span class="tag">${esc(s.cat)}</span><h1>${esc(s.nome)}</h1><span class="m">com ${esc(st.dona)}</span></div>
  <div class="fatos"><div><small class="m">Valor</small>${preco(s)}</div><div><small class="m">Duração</small><span class="pr">${dur(s.dur)}</span></div><div><small class="m">Sinal</small><span class="pr">${brl0(sin)}</span></div></div>
  <p class="rv">${esc(s.desc)}</p>
  <div class="cd l2 rv">${info('cad', `Sinal de ${brl(sin)} para reservar`, `É ${regraSinal()}. No dia, você paga os ${brl(precoDe(s) - sin)} que faltam.`)}</div>
  ${s.inclui.length ? `<div class="col rv"><h2>O que está incluso</h2><ul class="lista">${s.inclui.map(x => `<li class="lit">${ic('ok')}<span>${esc(x)}</span></li>`).join('')}</ul></div>` : ''}
  ${s.preparo ? `<div class="col rv"><h2>Preparo</h2><p>${esc(s.preparo)}</p></div>` : ''}
  <div class="col rv"><h2>Antes de vir</h2>${antes()}</div><div class="col rv"><h2>Pontualidade e remarcação</h2>${regras()}</div>${fb.length ? `<div class="rv">${depoimentos(fb)}</div>` : ''}</div></div>`,
    on: novo => {
      const gal = $('.galeria'); window.onscroll = () => { if (!gal.isConnected) { window.onscroll = null; return; } gal.style.setProperty('--s', Math.min(1, scrollY / gal.offsetHeight).toFixed(3)); };
      const f = $('.fotos'), p = document.querySelectorAll('.pts i'); f.onscroll = () => { const n = Math.round(f.scrollLeft / f.clientWidth); p.forEach((x, i) => x.classList.toggle('on', i === n)); };
      if (!novo || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      const ob = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove('off'); ob.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('.rv').forEach(x => { if (x.getBoundingClientRect().top > innerHeight - 40) { x.classList.add('off'); ob.observe(x); } });
    } };
};
const antes = () => `<ul class="lista">${['Se tiver unha quebrada ou faltando, avise com antecedência.', 'Precisa remover extensão anterior? Avise no agendamento para reservarmos o tempo extra.', 'O atendimento é individual. Se possível, não traga acompanhantes.', 'Chegue 5 minutos antes para começarmos no horário.'].map(x => `<li class="lit">${ic('ok')}<span>${x}</span></li>`).join('')}</ul>`;
const regras = () => { const s = db.studio; return `<ul class="lista">${[['rel', `Tolerância de ${s.tolerancia} minutos. Depois disso há uma taxa de ${brl(s.taxa)}.`], ['nao', `Com mais de ${s.limite} minutos de atraso, o horário é cancelado e o sinal não é devolvido.`], ['loop', `Remarque com ${s.remarca}h de antecedência, conforme a agenda.`], ['cad', 'O sinal é descontado do valor final. Em falta, desistência ou cancelamento, ele não é reembolsado.']].map(([i, x]) => `<li class="lit">${ic(i)}<span>${x}</span></li>`).join('')}</ul>`; };
A.reservar = v => { if (!dr.itens.includes(v)) { dr.itens.push(v); dr.ini = null; } dr.fluxo = 's'; ir('reserva'); };

// ---------- Faço sozinha ----------
// No computador, o resumo da reserva acompanha a cliente em todas as etapas.
const lateral = k => { const c = conta(), s = c.sv[0], ass = k === 'assistida'; return `<aside class="lateral" aria-label="Sua reserva"><img src="${s ? s.fotos[0] : FOTOS[ass ? 7 : 6]}" alt=""><div class="vidro">${s ? `<h3>${c.sv.map(x => esc(x.nome)).join(' + ')}</h3><div style="margin-top:8px">${dr.data && dr.ini != null ? `<div class="ln"><span>${cap(dataCurta(dr.data))}</span><span>${hm(dr.ini)}</span></div>` : ''}<div class="ln"><span>Duração</span><span>${dur(c.dur)}</span></div><div class="ln"><span>Sinal</span><span>${brl(c.sinal)}</span></div><div class="ln t"><span>Total</span><span>${brl(c.total)}</span></div></div>` : `<h3>Atendimento só seu</h3><p class="s" style="margin-top:6px">${esc(db.studio.dona)} atende uma cliente por vez, com hora marcada.</p>`}</div></aside>`; };
const PS = [['reserva', 'Serviços'], ['horario', 'Horário'], ['dados', 'Dados'], ['resumo', 'Resumo'], ['pagamento', 'Sinal']];
const passos = k => { const n = PS.findIndex(p => p[0] === k); return `<div class="pass">${PS.map(([h, t], i) => i < n ? `<a class="f" href="#${h}">${t}</a>` : `<span class="${i === n ? 'on' : ''}">${t}</span>`).join('')}</div>`; };
const linhaServ = (s, dir = '') => `<div class="it"><img class="th p" src="${s.fotos[0]}" alt=""><div class="g"><b>${esc(s.nome)}</b><br><small class="m">${dur(s.dur)}</small></div><div style="text-align:right">${preco(s)}</div>${dir}</div>`;
const vazio = () => ({ nav: 'c', h: `<div class="pg"><h1>Sua reserva</h1><div class="cd col" style="justify-items:center;text-align:center;padding:44px 24px;gap:16px"><span class="ic" style="width:72px;height:72px;border-radius:26px">${ic('sacola')}</span><h2>Ainda não há serviços aqui</h2><p class="m">Escolha um ou mais e volte para marcar o horário.</p></div><a class="bt" href="#procedimentos">Ver serviços</a><button class="bt out" data-a="assistir">Quero ajuda para escolher</button></div>` });
const detalhesUnha = () => `<div class="cd ls" style="padding:6px 18px">${chave('flag', 'remocao', dr.remocao, 'Tenho extensão para remover', 'Reservamos 30 minutos a mais')}${chave('flag', 'quebrada', dr.quebrada, 'Tenho unha quebrada ou faltando', 'O studio já se prepara para o reparo')}</div>`;
A.flag = v => { dr[v] = !dr[v]; if (v === 'remocao') dr.ini = null; render(); };

V.reserva = () => {
  const c = conta(); if (!c.sv.length) return vazio();
  return { cta: `<a class="bt" href="#horario">Escolher horário</a>`, nav: 'c', h: `<div class="pg">${topo('Sua reserva', 'procedimentos')}${passos('reserva')}<div class="cd ls" style="padding:5px 18px">${c.sv.map(s => linhaServ(s, `<button class="rd" data-a="item" data-v="${s.id}" aria-label="Remover ${esc(s.nome)}">${ic('lixo')}</button>`)).join('')}</div><a class="lk" href="#procedimentos">${ic('mais')}Adicionar outro serviço</a><div class="col"><h2>Como estão suas unhas?</h2>${detalhesUnha()}</div><div class="cd c2"><div class="ln"><span>Tempo reservado</span><b>${dur(c.dur)}</b></div><div class="ln"><span>Total</span><b>${brl(c.total)}</b></div></div></div>` };
};
const podeHora = () => dr.data && dr.ini != null && horarios(dr.data, conta().dur).includes(dr.ini);
V.horario = () => {
  const c = conta(); if (!c.sv.length) return vazio();
  const ok = podeHora();
  return { cta: `<button class="bt" data-a="ir" data-v="dados" ${ok ? '' : 'disabled'}>${ok ? `Continuar com ${dataCurta(dr.data)} às ${hm(dr.ini)}` : 'Escolha dia e horário'}</button>`, h: `<div class="pg">${topo('Dia e horário', 'reserva')}${passos('horario')}<p class="m">Seu atendimento dura cerca de ${dur(c.dur)}.</p>${calendario(dr, c.dur)}</div>` };
};
const okDados = () => dr.nome.trim().length > 1 && digitos(dr.fone).length === 11;
V.dados = () => ({ cta: `<button class="bt" id="seg" data-a="irDados" data-v="resumo">Ver resumo</button>`, h: `<div class="pg">${topo('Seus dados', 'horario')}${passos('dados')}${campo('Seu nome', 'c-nome', dr.nome, 'data-d="nome" autocomplete="name" placeholder="Como podemos te chamar?"')}${campo('WhatsApp', 'c-fone', dr.fone, 'data-d="fone" inputmode="numeric" autocomplete="tel-national" placeholder="(99) 99999-9999"')}<p class="pq">${ic('cad')}<span>Usamos seu WhatsApp para confirmar e lembrar do horário. Os 4 últimos dígitos servem para consultar o agendamento.</span></p><label class="cp">Observação (opcional)<textarea id="c-obs" data-d="obs" placeholder="Cor, formato ou referência que você quer">${esc(dr.obs)}</textarea></label></div>` });
A.irDados = v => { if (dr.nome.trim().length < 2) { toast('Escreva seu nome para continuar'); $('#c-nome')?.focus(); } else if (digitos(dr.fone).length !== 11) { toast('Confira o WhatsApp: DDD e 9 dígitos'); $('#c-fone')?.focus(); } else ir(v); };

const resumoH = () => {
  const c = conta(), s = db.studio;
  return `<div class="cd"><div class="ls">${c.sv.map(x => linhaServ(x)).join('')}</div><div class="col" style="padding-top:14px;border-top:1px solid var(--ln)">${info('cal', cap(dataLonga(dr.data)), `${hm(dr.ini)} às ${hm(dr.ini + c.dur)}, cerca de ${dur(c.dur)}`)}${info('pin', esc(s.nome), esc(s.endereco))}${info('pessoa', esc(dr.nome), esc(dr.fone))}${dr.remocao || dr.quebrada ? info('aviso', 'Avisado ao studio', [dr.remocao && 'Remoção de extensão, com mais 30 min', dr.quebrada && 'Unha quebrada ou faltando'].filter(Boolean).join('. ')) : ''}</div></div>
  <div class="cd"><div class="ln"><span>Serviços</span><span class="num">${brl(c.cheio)}</span></div>${c.desc ? `<div class="ln"><span>Desconto da campanha</span><span class="num">- ${brl(c.desc)}</span></div>` : ''}<div class="ln t"><span>Total</span><span class="num">${brl(c.total)}</span></div></div>
  <div class="cd li"><div class="ln" style="font-weight:700;font-size:18px"><span>Sinal, agora</span><span class="num">${brl(c.sinal)}</span></div><div class="ln"><span>No dia, no studio</span><span class="num">${brl(c.resto)}</span></div></div>
  ${dr.remocao ? `<p class="s m">O valor da remoção é combinado com o studio e não está neste total.</p>` : ''}
  <details><summary>Ler pontualidade, remarcação e sinal</summary><div style="padding-top:8px">${regras()}</div></details><button class="it" role="checkbox" aria-checked="${dr.aceite}" data-a="aceite"><span class="ck">${ic('ok')}</span><b class="g">Li e concordo com os combinados</b></button>`;
};
A.aceite = () => { dr.aceite = !dr.aceite; render(); };
const falta = () => !conta().sv.length ? 'procedimentos' : !podeHora() ? (dr.fluxo === 'a' ? 'assistida-5' : 'horario') : !okDados() ? (dr.fluxo === 'a' ? 'assistida-7' : 'dados') : '';
V.resumo = () => { const f = falta(); if (f) { ir(f); return; } return { cta: `<button class="bt" data-a="ir" data-v="pagamento" ${dr.aceite ? '' : 'disabled'}>${dr.aceite ? `Ir para o sinal de ${brl(conta().sinal)}` : 'Marque que leu os combinados'}</button>`, h: `<div class="pg">${topo('Resumo', 'dados')}${passos('resumo')}${resumoH()}</div>` }; };

// ---------- Com assistência ----------
const DESEJOS = {
  longas: ['Unhas mais longas', 'Quero comprimento e formato', ['alongamento-esmaltacao', 'alongamento-simples'], 'Você quer comprimento. O alongamento com esmaltação já sai pronto, com cor ou decoração.'],
  cor: ['Só cor, na minha unha', 'Sem mexer no comprimento', ['esmaltacao-em-gel', 'banho-de-gel'], 'Você quer cor na unha natural. A esmaltação em gel é a opção mais rápida e simples.'],
  camada: ['Uma camada de gel na minha unha', 'Sem alongar, com cor ou decoração', ['banho-de-gel', 'esmaltacao-em-gel'], 'O banho de gel é aplicado sobre a unha natural e já inclui esmaltação ou decoração.'],
  manter: ['Cuidar do alongamento que já uso', 'Cresceu ou precisa de ajuste', ['manutencao', 'alongamento-esmaltacao'], 'Para quem já usa alongamento, a manutenção é o caminho certo.'],
  ajuda: ['Ainda não sei', 'Quero uma sugestão', ['esmaltacao-em-gel', 'banho-de-gel', 'alongamento-esmaltacao'], 'Para uma primeira vez, a esmaltação em gel é a mais rápida e a de menor valor. Você conhece o studio sem mudar o comprimento.']
};
const NP = 9;
const palavras = s => s.split(' ').map((p, i) => `<span style="--w:${i}">${p}</span>`).join(' ');
const passoA = (n, tit, corpo, cta, o = {}) => ({ h: `<div class="pg"><div class="col" style="gap:16px"><div class="row sp"><a class="rd" href="#${n === 9 ? 'assistida-8' : n > 1 ? 'assistida-' + (n - 1) : 'entrar'}" aria-label="Voltar">${ic('volta')}</a><small class="m">Passo ${n} de ${NP}</small><a class="rd" target="_blank" rel="noopener" href="${linkZap(db.studio.whats, 'Oi! Estou agendando e preciso de ajuda.')}" aria-label="Falar com o studio no WhatsApp">${ic('zap')}</a></div><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${NP}" aria-valuenow="${n}" aria-label="Progresso">${Array.from({ length: NP }, (_, i) => `<i class="${i + 1 < n ? 'f' : i + 1 === n ? 'ag f' : ''}"></i>`).join('')}</div></div><div class="fala">${orbe()}<h1>${palavras(tit)}</h1>${o.sub ? `<p class="m">${o.sub}</p>` : ''}</div>${corpo}${o.pq ? `<p class="pq">${ic(o.ic || 'aviso')}<span>${o.pq}</span></p>` : ''}</div>`, cta: cta + (n < NP ? '<small class="m">Nada é cobrado nesta etapa</small>' : '') });
const cont = (n, ok, t = 'Continuar', off = 'Escolha uma opção') => `<button class="bt" data-a="ir" data-v="assistida-${n}" ${ok ? '' : 'disabled'}>${ok ? t : off}</button>`;
const nm = () => esc(dr.nome.trim().split(' ')[0]);
V.assistida = p => {
  dr.fluxo = 'a'; const n = Math.min(8, Math.max(1, +p || 1)), c = conta(), d = DESEJOS[dr.desejo];
  if (n > 3 && !d) { ir('assistida-2'); return; } if (n > 4 && !c.sv.length) { ir('assistida-4'); return; } if (n === 8) { const f = falta(); if (f) { ir(f); return; } }
  if (n === 1) return passoA(1, 'Oi! Que bom ter você aqui. Como posso te chamar?', campo('Seu nome', 'c-nome', dr.nome, 'data-d="nome" autocomplete="name" placeholder="Seu primeiro nome já basta"'), `<button class="bt" data-a="passo1">Começar</button>`, { sub: 'Em poucos passos a gente encontra o serviço, o horário e deixa tudo combinado. Você pode voltar quando quiser.', pq: 'Você só decide no final. Antes disso, nenhum horário é reservado.', ic: 'cad' });
  if (n === 2) return passoA(2, `${nm() ? nm() + ', o' : 'O'} que você quer para as suas unhas?`, `<div class="col" role="radiogroup" aria-label="O que você quer">${Object.entries(DESEJOS).map(([k, x]) => `<button class="op" role="radio" aria-checked="${dr.desejo === k}" data-a="desejo" data-v="${k}"><span class="g"><b>${x[0]}</b><br><small class="m">${x[1]}</small></span><span class="ck">${ic('ok')}</span></button>`).join('')}</div>`, cont(3, d));
  if (n === 3) return passoA(3, 'Como estão suas unhas hoje?', detalhesUnha() + `<label class="cp">Quer contar mais alguma coisa? (opcional)<textarea id="c-obs" data-d="obs" placeholder="Cor, formato, alergia, uma ocasião especial">${esc(dr.obs)}</textarea></label>`, cont(4, true, dr.remocao || dr.quebrada ? 'Continuar' : 'Está tudo certo, continuar'), { sub: 'Marque só o que valer para você.', pq: 'Perguntamos agora para reservar o tempo certo. Assim seu atendimento não fica corrido.' });
  if (n === 4) {
    const rec = d[2].map(servico).filter(s => s?.ativo), out = ui.todos ? db.servicos.filter(s => s.ativo && !rec.includes(s)) : [], r0 = rec[0];
    const op = s => `<button class="op" role="radio" aria-checked="${dr.itens.includes(s.id)}" data-a="um" data-v="${s.id}"><img class="th p" src="${s.fotos[0]}" alt=""><span class="g"><b>${esc(s.nome)}</b><br><small class="m">${dur(s.dur)}, ${brl0(precoDe(s))}</small></span><span class="ck">${ic('ok')}</span></button>`;
    return passoA(4, r0 ? 'Esta é a minha sugestão para você' : 'Escolha o seu serviço', `${r0 ? `<button class="cd sug" role="radio" aria-checked="${dr.itens.includes(r0.id)}" data-a="um" data-v="${r0.id}"><img src="${r0.fotos[0]}" alt=""><span class="vidro"><span class="row sp"><h2>${esc(r0.nome)}</h2>${preco(r0)}</span><span class="m s">${esc(r0.desc)}</span><span class="row wrap" style="gap:8px"><span class="tag">${ic('rel')}${dur(r0.dur)}</span><span class="tag">Sinal de ${brl(sinalDe(precoDe(r0)))}</span></span></span></button>` : ''}<h3>Também combina com o que você pediu</h3><div class="col" role="radiogroup" aria-label="Outras opções">${[...rec.slice(1), ...out].map(op).join('')}</div>${ui.todos ? '' : `<button class="lk" data-a="todos">Ver todos os serviços</button>`}`, cont(5, c.sv.length, c.sv.length ? `Quero ${esc(c.sv[0].nome.toLowerCase())}` : ''), { sub: d[3] });
  }
  if (n === 5) { const ok = podeHora(); return passoA(5, 'Quando fica bom para você?', calendario(dr, c.dur), cont(6, ok, ok ? `Quero ${dataCurta(dr.data)} às ${hm(dr.ini)}` : '', 'Escolha dia e horário'), { sub: `Reserve cerca de ${dur(c.dur)}${dr.remocao ? ', já com o tempo da remoção' : ''}. O atendimento é só seu, sem pressa.` }); }
  if (n === 6) return passoA(6, 'O que é bom saber antes de vir', `${c.sv.filter(s => s.preparo).map(s => `<div class="cd l2">${info('brilho', 'Seu preparo', esc(s.preparo))}</div>`).join('')}<div class="cd">${antes()}</div><h2>Nossos combinados</h2><div class="cd">${regras()}</div>`, cont(7, true, 'Entendi, continuar'), { sub: 'Contamos tudo agora para não ter surpresa no dia.' });
  if (n === 7) return passoA(7, 'Qual é o seu WhatsApp?', `${campo('WhatsApp com DDD', 'c-fone', dr.fone, 'data-d="fone" inputmode="numeric" autocomplete="tel-national" placeholder="(99) 99999-9999"')}${dr.nome.trim().length > 1 ? '' : campo('Seu nome', 'c-nome2', dr.nome, 'data-d="nome" autocomplete="name"')}<div class="cd col">${info('ok', 'Confirmação do horário')}${info('sino', 'Lembrete antes do atendimento')}${info('busca', 'Consulta do pedido', 'Com os 4 últimos dígitos do número')}</div>`, `<button class="bt" data-a="irDados" data-v="assistida-8">Conferir meu pedido</button>`, { sub: 'Ele serve só para estas três coisas:' });
  return passoA(8, `${nm()}, confira se está tudo certo`, resumoH(), `<button class="bt" data-a="ir" data-v="pagamento" ${dr.aceite ? '' : 'disabled'}>${dr.aceite ? 'Está tudo certo' : 'Marque que leu os combinados'}</button>`, { sub: 'Se quiser mudar algo, é só voltar.' });
};
A.passo1 = () => { if (dr.nome.trim().length < 2) { toast('Me conta seu nome para começar'); $('#c-nome').focus(); } else ir('assistida-2'); };
A.desejo = v => { if (dr.desejo !== v) { dr.desejo = v; const s = DESEJOS[v][2].map(servico).find(x => x?.ativo); dr.itens = s ? [s.id] : []; dr.ini = null; ui.todos = false; } render(); };
A.um = v => { if (dr.itens[0] !== v || dr.itens.length > 1) dr.ini = null; dr.itens = [v]; render(); };
A.todos = () => { ui.todos = true; render(); };

// ---------- Pagamento do sinal ----------
V.pagamento = () => {
  const f = falta() || (dr.aceite ? '' : dr.fluxo === 'a' ? 'assistida-8' : 'resumo'); if (f) { ir(f); return; }
  const c = conta(), a = dr.fluxo === 'a', op = (v, i, t, s) => `<button class="it" role="radio" aria-checked="${dr.pag === v}" data-a="pag" data-v="${v}"><span class="ic">${ic(i)}</span><span class="g"><b>${t}</b><br><small class="m">${s}</small></span><span class="ck">${ic('ok')}</span></button>`;
  const corpo = `<div class="cd ls" style="padding:4px 18px" role="radiogroup" aria-label="Forma de pagamento">${op('pix', 'pix', 'Pix', 'Confirmação na hora')}${op('cartao', 'cartao', 'Cartão de crédito', 'Em uma vez')}</div>
  ${dr.pag === 'pix' ? `<div class="cd col" style="text-align:center"><img class="qr" src="img/qr.svg" alt="QR code de demonstração"><p class="s m">Abra o app do seu banco, escolha pagar com Pix e aponte a câmera, ou copie o código.</p><button class="bt out" data-a="copiar" data-v="PROTOTIPO-SEM-VALOR">${ic('copia')}Copiar código Pix</button></div>` : `<div class="cartao"><div class="row sp"><b>Cartão de crédito</b>${ic('cartao')}</div><span class="fd num" style="font-size:21px;letter-spacing:.08em;font:400 23px var(--fd)">0000 0000 0000 0000</span><div class="row sp s"><span>${esc(dr.nome)}</span><span>00/00</span></div></div><p class="s m">Os dados do cartão são digitados no ambiente seguro do meio de pagamento.</p>`}
  <div class="cd c2"><div class="ln"><span>Sinal de hoje</span><b>${brl(c.sinal)}</b></div><div class="ln"><span>No dia, no studio</span><span>${brl(c.resto)}</span></div></div><p class="s m" style="text-align:center">Modo de demonstração: nenhum valor é cobrado.</p>`;
  const cta = `<button class="bt" data-a="pagar">${ic('cad')}${dr.pag === 'pix' ? 'Já fiz o Pix de' : 'Pagar'} ${brl(c.sinal)}</button>`;
  return a ? { ...passoA(9, 'Falta só o sinal para garantir seu horário', corpo, cta, { sub: `Ele é parte do valor: sai do total de ${brl(c.total)} no dia.` }) } : { cta, h: `<div class="pg">${topo('Pagamento do sinal', 'resumo')}${passos('pagamento')}${corpo}</div>` };
};
A.pag = v => { dr.pag = v; render(); };
A.pagar = (v, el) => {
  el.disabled = true; el.classList.add('espera'); el.textContent = 'Confirmando';
  setTimeout(() => {
    if (rota() !== 'pagamento') return; if (!podeHora()) { toast('Esse horário acabou de ser ocupado. Escolha outro.'); ir(falta()); return; }
    const c = conta(); let cod; do cod = codigo(); while (db.reservas.some(r => r.cod === cod));
    db.reservas.push({ id: uid(), cod, nome: dr.nome.trim(), fone: dr.fone, itens: c.sv.map(s => ({ sid: s.id, nome: s.nome, preco: precoDe(s), cheio: s.preco, dur: s.dur })), data: dr.data, ini: dr.ini, dur: c.dur, total: c.total, sinal: c.sinal, sinalPago: true, metodo: dr.pag === 'pix' ? 'Pix' : 'Cartão', status: 'confirmado', via: dr.fluxo === 'a' ? 'assistida' : 'sozinha', camp: c.sv.map(s => campanhaDe(s.id)?.id).find(Boolean), remocao: dr.remocao, quebrada: dr.quebrada, obs: dr.obs.trim(), novo: true });
    dr = { ...rascunho(), nome: dr.nome, fone: dr.fone, ultimo: cod }; ui.mes = ''; ir('confirmado');
  }, 1300);
};
const linkAgenda = r => { const f = m => r.data.replace(/-/g, '') + 'T' + hm(m).replace(':', '') + '00', s = db.studio; return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: `${r.itens.map(i => i.nome).join(' + ')} - ${s.nome}`, dates: `${f(r.ini)}/${f(r.ini + r.dur)}`, location: s.endereco, details: `Código do pedido: ${r.cod}. Chegue 5 minutos antes.` }); };
function festa() {
  const c = $('.conf'); if (!window.gsap || calmo() || !c) return; const cor = ['#D5A5FF', '#19130F', '#A86BE0', '#FFFFFF', '#FFC9B3'];
  for (let i = 0; i < 34; i++) { const e = document.createElement('i'); e.style.background = cor[i % 5]; c.append(e); const a = Math.PI * 2 * i / 34 + Math.random(), d = 90 + Math.random() * 130; gsap.timeline({ delay: .45, onComplete: () => e.remove() }).fromTo(e, { x: 0, y: 0, scale: 0 }, { x: Math.cos(a) * d, y: Math.sin(a) * d * .8, scale: .6 + Math.random() * .7, rotation: Math.random() * 540, duration: .9, ease: 'power3.out' }).to(e, { y: '+=150', rotation: '+=200', opacity: 0, duration: 1.5, ease: 'power1.in' }, '-=.15'); }
}
V.confirmado = () => {
  const r = db.reservas.find(r => r.cod === dr.ultimo), s = db.studio; if (!r) { ir('consultar'); return; }
  const fb = s.feedback ? db.feedbacks.filter(f => f.visivel) : [];
  return { on: novo => novo && festa(), h: `<div class="conf"><div class="selo orb"><svg class="t" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></div><h1>Horário confirmado!</h1><p>Recebemos seu sinal, ${esc(r.nome.split(' ')[0])}. Agora é só esperar o dia.</p></div>
  <div class="pg" style="margin-top:-56px"><div class="cd col">${r.itens.map(i => `<div class="row"><img class="th p" src="${servico(i.sid)?.fotos[0] || FOTOS[0]}" alt=""><div class="g"><h3>${esc(i.nome)}</h3><small class="m">com ${esc(s.dona)}</small></div></div>`).join('')}${info('cal', cap(dataLonga(r.data)), `${hm(r.ini)} às ${hm(r.ini + r.dur)}`)}${info('cartao', `Sinal pago: ${brl(r.sinal)}`, `Falta ${brl(r.total - r.sinal)} no dia, em Pix, dinheiro ou cartão${s.taxaCartao > 0 ? ' (com a taxa da maquininha)' : ''}`)}${info('sino', 'Você vai receber um lembrete', `No WhatsApp ${esc(r.fone)}`)}</div>
  <div class="cod"><div><small>Código do pedido</small><br><b>${r.cod}</b></div><button class="rd" data-a="copiar" data-v="${r.cod}" aria-label="Copiar código">${ic('copia')}</button></div>
  <a class="bt out" target="_blank" rel="noopener" href="${esc(linkAgenda(r))}">${ic('cal')}Pôr no Google Agenda</a>
  <div class="col"><h2>Como chegar</h2><div class="cd col">${s.logoOn === false ? '' : `<div class="row">${selinho()}<b>${esc(s.nome)}</b></div>`}${info('pin', esc(s.endereco), esc(s.referencia))}<a class="bt out" target="_blank" rel="noopener" href="${esc(linkMapa())}">Abrir no Google Maps</a></div></div><div class="col"><h2>Antes de vir</h2><div class="cd">${antes()}</div></div>${fb.length ? depoimentos(fb) : ''}</div>`, cta: `<button class="bt" data-a="abrirCod" data-v="${r.cod}">Ver meu agendamento</button><a class="lk" style="justify-self:center" href="#studio">Voltar ao início</a>` };
};

// ---------- Consulta ----------
V.consultar = () => {
  const a = ui.achados;
  return { nav: 'c', h: `<div class="pg"><div><h1>Consultar agendamento</h1><p class="m" style="margin-top:8px">Digite os 4 últimos dígitos do seu WhatsApp ou o código do pedido.</p></div><form class="row" data-s="buscar"><label class="g"><span hidden>Dígitos ou código</span><input id="busca" aria-label="4 últimos dígitos do WhatsApp ou código do pedido" value="${esc(ui.busca)}" placeholder="0000 ou BA-A0A0" autocomplete="off" autocapitalize="characters" style="font:500 21px var(--fd);min-height:62px;border-radius:99px;padding-left:24px"></label><button class="rd" style="background:var(--li);width:62px;height:62px" aria-label="Buscar">${ic('busca')}</button></form>
  ${a === null ? `<div class="cd ls" style="padding:6px 20px"><div style="padding:14px 0">${info('zap', '4 últimos dígitos do WhatsApp', 'O número que você usou na reserva')}</div><div style="padding:14px 0">${info('tag', 'Ou o código do pedido', 'Ele começa com BA e está na sua confirmação')}</div></div>` : a === 'varios' ? `<div class="cd l2">${info('aviso', 'Encontramos mais de uma cliente com esse final', 'Para proteger os dados de todas, digite o código do pedido. Ele começa com BA e aparece na confirmação.')}</div>` : !a.length ? `<div class="cd col">${info('busca', 'Nenhum agendamento encontrado', 'Confira os números ou tente pelo código do pedido.')}${ajudaZap()}</div>` : a.map(id => cartaoCliente(db.reservas.find(r => r.id === id))).join('')}</div>` };
};
const horasAte = r => (dt(r.data).getTime() + r.ini * 6e4 - Date.now()) / 36e5;
const cartaoCliente = r => { const ativo = ['confirmado', 'pendente'].includes(r.status) && horasAte(r) > 0, pode = horasAte(r) >= db.studio.remarca; return `<div class="cd col"><div class="row sp">${selo(r.status)}<b>${r.cod}</b></div><h2>${r.itens.map(i => esc(i.nome)).join(' + ')}</h2>${info('cal', cap(dataLonga(r.data)), `${hm(r.ini)} às ${hm(r.ini + r.dur)}`)}${info('pin', esc(db.studio.nome), esc(db.studio.endereco))}<div class="cd c2" style="padding:10px 16px"><div class="ln"><span>${r.devolvido ? 'Sinal devolvido' : r.sinalPago ? 'Sinal pago' : 'Sinal pendente'}</span><b>${brl(r.sinal)}</b></div>${ativo ? `<div class="ln"><span>Falta no dia</span><b>${brl(r.total - (r.sinalPago ? r.sinal : 0))}</b></div>` : ''}</div>${ativo ? `${pode ? `<button class="bt" data-a="remarcar" data-v="${r.id}">Remarcar</button>` : `<p class="pq">${ic('aviso')}<span>Faltam menos de ${db.studio.remarca}h, então a remarcação é só com o studio.</span></p>`}<a class="bt out" target="_blank" rel="noopener" href="${esc(linkMapa())}">Como chegar</a><button class="lk" style="justify-self:center" data-a="folha" data-v="cancelar|${r.id}">Cancelar agendamento</button>` : ''}</div>`; };
function buscar(q) {
  ui.busca = q.trim(); const d = digitos(q), k = q.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^BA/, ''); if (!k) { ui.achados = null; return render(); }
  let l = /^\d{4}$/.test(q.trim()) ? db.reservas.filter(r => digitos(r.fone).endsWith(d)) : db.reservas.filter(r => r.cod.slice(3) === k);
  if (new Set(l.map(r => digitos(r.fone))).size > 1) ui.achados = 'varios';
  else { const f = l.filter(r => r.data >= hoje() && r.status !== 'cancelado'); ui.achados = (f.length ? f : l).sort((a, b) => a.data < b.data ? -1 : 1).slice(f.length ? 0 : -2).map(r => r.id); }
  render();
}
A.abrirCod = v => { buscar(v); ir('consultar'); };
A.remarcar = v => { ui.rm = { id: v, data: '', ini: null }; ui.mes = ''; ir('remarcar'); };
V.remarcar = () => {
  const r = db.reservas.find(r => r.id === ui.rm?.id); if (!r) { ir('consultar'); return; }
  return { cta: `<button class="bt" data-a="okRemarcar" ${ui.rm.ini == null ? 'disabled' : ''}>${ui.rm.ini == null ? 'Escolha o novo horário' : `Mudar para ${dataCurta(ui.rm.data)} às ${hm(ui.rm.ini)}`}</button>`, h: `<div class="pg">${topo('Remarcar', ui.rm.adm ? 'adm-agenda' : 'consultar')}<p>${ui.rm.adm ? `${esc(r.nome)} está marcada para` : 'Seu horário atual é'} ${dataLonga(r.data)} às ${hm(r.ini)}. O sinal continua valendo.</p>${calendario(ui.rm, r.dur, r.id)}</div>` };
};
A.okRemarcar = () => {
  const a = foto(), { id, data, ini, adm } = ui.rm, r = db.reservas.find(r => r.id === id);
  if (!horarios(data, r.dur, id).includes(ini)) { ui.rm.ini = null; render(); return toast('Esse horário acabou de ser ocupado. Escolha outro.'); }
  Object.assign(r, { data, ini }); ui.mes = ''; if (adm) ui.dia = data; ir(adm ? 'adm-agenda' : 'consultar'); ui.rm = null;
  toast('Horário remarcado', adm && a);
};
A.folha = v => { const [t, id] = v.split('|'); abrir(t, { id }); };
S.cancelar = f => { const r = db.reservas.find(r => r.id === f.id); return `<h2>Cancelar este agendamento?</h2><p>${r.sinalPago ? `O sinal de ${brl(r.sinal)} não é reembolsado em caso de cancelamento.` : 'O horário volta a ficar livre na agenda.'} ${horasAte(r) >= db.studio.remarca ? 'Se preferir, você ainda pode remarcar sem perder o sinal.' : ''}</p><button class="bt" data-a="fechar">Manter agendamento</button><button class="bt out" data-a="okCancelar" data-v="${r.id}">Cancelar agendamento</button>`; };
A.okCancelar = v => { db.reservas.find(r => r.id === v).status = 'cancelado'; A.fechar(); toast('Agendamento cancelado'); };
