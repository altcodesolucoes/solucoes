# Beauty Agendamento · Espaço Nails MJ — Protótipo

Protótipo de agendamento online para studio de unhas, com o **Espaço Nails MJ** como referência. Site responsivo: a cliente reserva pelo celular ou computador, e o studio administra tudo em um painel.

HTML/CSS/JS puros, sem instalação: basta abrir o `index.html` no navegador. Fontes e animações (GSAP e morphdom) vêm por CDN; sem internet o site continua funcionando.

## Fluxo da cliente
1. Entrada: **Solicitar com assistência** (passo a passo) ou **Faço sozinha**
2. Serviços com fotos, duração, preço e sinal
3. Dia e horário, só com vagas realmente livres
4. Nome e WhatsApp
5. Resumo e sinal: **Pix** ou **Cartão**
6. Confirmação com código, endereço e Google Maps
7. Consulta, remarcação e cancelamento pelo código ou pelos 4 últimos dígitos do WhatsApp

## Painel do studio
Link **Área do studio**, na tela de entrada (`index.html#adm-agenda`): agenda, financeiro (dia, quinzena, mês e ano), clientes, serviços, materiais com baixa automática, campanhas, horários, comentários, sinal e dados do studio.

## Para testar
Em **Consultar**, use `4821`, `1010` ou `BA-C2A5`. Para voltar aos dados iniciais: painel → Studio → Recomeçar com os dados de exemplo.

## Estrutura
- `js/dados.js`: regras de negócio e dados iniciais (serviços, preços, horários, studio)
- `js/base.js`: renderização, navegação e componentes
- `js/cliente.js`: telas da cliente
- `js/studio.js`: painel
- `js/app.js`: eventos e inicialização
- `js/icones.js`: ícones [Phosphor](https://phosphoricons.com) (MIT)
- `gerar-arquivo-unico.js`: `node gerar-arquivo-unico.js` junta tudo em `beauty-agendamento.html`, fácil de enviar

> Pagamento e lembrete por WhatsApp são simulados, e os dados ficam só no navegador de quem usa. O painel não tem login. A versão final precisa de servidor, autenticação e gateway de pagamento. Clientes, telefones, endereço e chave Pix são fictícios.
