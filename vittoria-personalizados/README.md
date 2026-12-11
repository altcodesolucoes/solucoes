# Vittoria · Papelaria Afetiva — Protótipo

Protótipo de catálogo + e-commerce mobile-first da **Vittoria Personalizados**.

Arquivo único (`index.html`), HTML/CSS/JS puros, imagens embutidas — basta abrir no navegador.

## Fluxo
1. Catálogo (busca, categorias, favoritos)
2. Detalhe do produto com quantidade, tema e personalização → **Adicionar** ou **Comprar agora**
3. Carrinho (arraste para a esquerda para remover)
4. Formulário: nome, telefone, data de entrega, entrega/retirada
5. Resumo do pedido
6. Pagamento: **WhatsApp**, **Cartão** ou **Pix** (5% OFF)

## Configuração
No início do `<script>`, objeto `CONFIG`: número do WhatsApp, taxa de entrega, desconto Pix, antecedência mínima e parcelas.
Produtos e preços ficam em `PRODUCTS`.

> Pix e cartão são simulados neste protótipo — a versão final precisa de um gateway de pagamento.
