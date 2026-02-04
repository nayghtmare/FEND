// likes.js - Botões Like

export function initLikeButtons() {
  document.querySelectorAll('.like-btn[data-product-like]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('liked');
      console.log('❤️ Produto curtido!');
    });
  });
}
