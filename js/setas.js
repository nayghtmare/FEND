// setas.js - Controle de Setas PDP Carrossel

const LARGURA_THUMB = 120; // largura da miniatura (tem que bater com o CSS)
const GAP_THUMB = 30;      // gap entre as miniaturas (tem que bater com o CSS)

let currentIndex = 0;      // índice da imagem principal
let miniaturaIndex = 0;    // índice da primeira miniatura visível (à esquerda)

// Move o carrossel visual (imagens principais)
function atualizarCarrossel() {
  const lista = document.querySelector('.pdp-carrossel-lista');
  const janela = document.querySelector('.pdp-carrossel-janela');
  if (!lista || !janela) return;

  const largura = janela.offsetWidth;
  lista.style.transform = `translateX(-${currentIndex * largura}px)`;

  atualizarMiniaturaAtiva();
}

// Atualiza a miniatura ativa com borda
function atualizarMiniaturaAtiva() {
  const miniaturas = document.querySelectorAll('.pdp-miniatura');
  miniaturas.forEach(min => min.classList.remove('pdp-miniatura-ativa'));

  if (miniaturas[currentIndex]) {
    miniaturas[currentIndex].classList.add('pdp-miniatura-ativa');
  }
}

// Move o carrossel das miniaturas com base em miniaturaIndex
function atualizarMiniaturasCarrossel() {
  const faixa = document.querySelector('.pdp-miniaturas-imagens');
  const miniaturas = document.querySelectorAll('.pdp-miniatura');
  const janela = document.querySelector('.pdp-miniaturas-janela');

  if (!faixa || !janela || !miniaturas.length) return;

  const larguraPorItem = LARGURA_THUMB + GAP_THUMB;
  const deslocamento = miniaturaIndex * larguraPorItem;
  faixa.style.transform = `translateX(-${deslocamento}px)`;
}

// Garante que a miniatura da imagem atual fique centralizada
function garantirMiniaturaVisivel() {
  const janela = document.querySelector('.pdp-miniaturas-janela');
  const miniaturas = document.querySelectorAll('.pdp-miniatura');
  if (!janela || !miniaturas.length) return;

  const totalThumbs = miniaturas.length;
  const larguraPorItem = LARGURA_THUMB + GAP_THUMB;
  const larguraVisivel = janela.offsetWidth;
  const itensVisiveis = Math.max(1, Math.floor(larguraVisivel / larguraPorItem));

  // Centraliza a currentIndex
  let novoMiniaturaIndex = currentIndex - Math.floor(itensVisiveis / 2);

  // Limites
  if (novoMiniaturaIndex < 0) {
    novoMiniaturaIndex = 0;
  }

  const maxIndex = Math.max(0, totalThumbs - itensVisiveis);
  if (novoMiniaturaIndex > maxIndex) {
    novoMiniaturaIndex = maxIndex;
  }

  miniaturaIndex = novoMiniaturaIndex;
  atualizarMiniaturasCarrossel();
}

// Cria uma miniatura para uma imagem
function criarMiniatura(img, index) {
  const mini = document.createElement('img');
  mini.src = img.src;
  mini.alt = img.alt;
  mini.classList.add('pdp-miniatura');

  mini.addEventListener('click', () => {
    currentIndex = index;
    atualizarCarrossel();
    garantirMiniaturaVisivel();
  });

  return mini;
}

// Gera miniaturas automaticamente
function gerarMiniaturas() {
  const listaImagens = document.querySelectorAll('.pdp-carrossel-imagem');
  const miniContainer = document.querySelector('.pdp-miniaturas-imagens');
  if (!miniContainer || !listaImagens.length) return;

  listaImagens.forEach((img, index) => {
    const mini = criarMiniatura(img, index);
    miniContainer.appendChild(mini);
  });

  // Estado inicial
  currentIndex = 0;
  miniaturaIndex = 0;
  atualizarCarrossel();
  garantirMiniaturaVisivel();
}

// Avançar imagem principal (loop infinito)
function avancarImagem() {
  const total = document.querySelectorAll('.pdp-carrossel-imagem').length;
  if (!total) return;

  currentIndex = (currentIndex + 1) % total;
  atualizarCarrossel();
  garantirMiniaturaVisivel();
}

// Voltar imagem principal (loop infinito)
function voltarImagem() {
  const total = document.querySelectorAll('.pdp-carrossel-imagem').length;
  if (!total) return;

  currentIndex = (currentIndex - 1 + total) % total;
  atualizarCarrossel();
  garantirMiniaturaVisivel();
}

// Avançar miniaturas
function avancarMiniaturas() {
  const total = document.querySelectorAll('.pdp-miniatura').length;
  if (!total) return;

  currentIndex = (currentIndex + 1) % total;
  atualizarCarrossel();
  garantirMiniaturaVisivel();
}

// Voltar miniaturas
function voltarMiniaturas() {
  const total = document.querySelectorAll('.pdp-miniatura').length;
  if (!total) return;

  currentIndex = (currentIndex - 1 + total) % total;
  atualizarCarrossel();
  garantirMiniaturaVisivel();
}

// 🔥 FUNÇÃO PRINCIPAL DE EXPORTAÇÃO
export function initSetasPDP() {
  // Gera miniaturas automaticamente
  gerarMiniaturas();

  // Setas carrossel principal
  const setaEsq = document.querySelector('.pdp-carrossel-seta-esquerda');
  const setaDir = document.querySelector('.pdp-carrossel-seta-direita');

  if (setaEsq) setaEsq.addEventListener('click', voltarImagem);
  if (setaDir) setaDir.addEventListener('click', avancarImagem);

  // Setas miniaturas
  const setaMiniEsq = document.querySelector('.pdp-miniaturas-seta-esquerda');
  const setaMiniDir = document.querySelector('.pdp-miniaturas-seta-direita');

  if (setaMiniEsq) setaMiniEsq.addEventListener('click', voltarMiniaturas);
  if (setaMiniDir) setaMiniDir.addEventListener('click', avancarMiniaturas);

  // Resize handler
  window.addEventListener('resize', () => {
    atualizarCarrossel();
    garantirMiniaturaVisivel();
  });

  console.log('✅ Setas PDP (carrossel + miniaturas) inicializado');
}

// Inicialização automática (fallback)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSetasPDP);
} else {
  initSetasPDP();
}
