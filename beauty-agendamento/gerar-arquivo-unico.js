// Junta CSS, JS e imagens em um só HTML, fácil de enviar e abrir no celular.
// Uso: node gerar-arquivo-unico.js  (o app não depende deste passo)
const fs = require('fs'), path = require('path'), ler = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const tipo = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml' };
const imgs = {};
for (const f of fs.readdirSync(path.join(__dirname, 'img'))) imgs['img/' + f] = `data:${tipo[f.split('.').pop()]};base64,${fs.readFileSync(path.join(__dirname, 'img', f)).toString('base64')}`;
// As fotos viram uma tabela única, para cada imagem entrar uma vez só no arquivo.
const troca = js => js.replace(/src="(img\/[\w-]+\.\w+)"/g, (_, f) => `src="\${IMG['${f}']}"`).replace("map(n => `img/${n}.jpg`)", "map(n => IMG[`img/${n}.jpg`])");
let h = ler('index.html').replace('<link rel="stylesheet" href="css/app.css">', () => `<style>\n${ler('css/app.css').replace(/url\(\.\.\/(img\/[\w-]+\.\w+)\)/g, (_, f) => `url(${imgs[f]})`)}</style>`).replace(/(src|href)="(img\/[\w-]+\.\w+)"/g, (_, a, f) => `${a}="${imgs[f]}"`);
let um = true;
h = h.replace(/<script src="(js\/[\w-]+\.js)"><\/script>/g, (_, f) => { const c = `<script>\n${um ? `const IMG = ${JSON.stringify(imgs)};\n` : ''}${troca(ler(f))}</script>`; um = false; return c; });
fs.writeFileSync(path.join(__dirname, 'beauty-agendamento.html'), h);
console.log('beauty-agendamento.html', Math.round(h.length / 1024) + ' KB');
