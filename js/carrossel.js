// carrossel.js - Carrossel PDP DINÂMICO (Janeiro 2026) - MÁX 5 MINIATURAS
class ProductCarousel {
  constructor(container = '.carousel-container') {
    this.container = typeof container === 'string' ? document.querySelector(container) : container;
    this.currentIndex = 0;
    this.images = [];
    this.sku = '';
    this.productFolder = '';

    if (!this.container) {
      console.log('ℹ️ Carrossel PDP não encontrado na página');
      return;
    }

    this.init();
  }

  init() {
    this.getProductInfo();
    if (!this.sku) {
      console.warn('⚠️ SKU não encontrado para carrossel PDP');
      return;
    }

    this.loadThumbnails();
    this.bindEvents();
  }

  getProductInfo() {
    const skuElement = document.querySelector('.pdp-sku');
    this.sku = skuElement ? skuElement.textContent.trim() : '';

    const currentPath = window.location.pathname;
    const pathParts = currentPath.split('/').filter(Boolean);
    this.productFolder = pathParts[pathParts.length - 1].replace('.html', '');

    // Todos os PDP estão em produtos/lancamentos → tudo é "produto normal"
    this.imageBasePath = 'produtos';

    console.log(`🎯 PDP: pasta="${this.productFolder}" | imagens="${this.imageBasePath}" | sku="${this.sku}"`);
  }

  async loadThumbnails() {
    this.images = [];

    // 🎯 PRODUTOS NORMAIS (todos os PDP)
    const baseImagePath = `/images/${this.imageBasePath}/${this.productFolder}/${this.sku}`;
    const extensions = ['jpg']; // só .jpg

    console.log(`🔍 Produtos normais em: ${baseImagePath}`);

    // Mercado 3, 2, 1 (ordem decrescente)
    for (let i = 3; i >= 1; i--) {
      for (const ext of extensions) {
        this.images.push(`${baseImagePath}_mercado_${i}.${ext}`);
      }
    }
    // Acessórios 1, 2, 3
    for (let i = 1; i <= 3; i++) {
      for (const ext of extensions) {
        this.images.push(`${baseImagePath}_acessorios_${i}.${ext}`);
      }
    }

    // ✅ Testa todas as imagens possíveis, sem limitar a 6
    this.images = await this.filterExistingImages(this.images);
    // ✅ LIMITA A 5 IMAGENS MÁXIMO
    this.images = this.images.slice(0, 5);

    if (this.images.length === 0) {
      console.warn(`❌ Nenhuma imagem para SKU ${this.sku}`);
      return;
    }

    console.log(`✅ ${this.images.length} imagens OK! (máx 5)`);
    this.renderThumbnails();
    this.showImage(0);
  }

  async filterExistingImages(imagePaths) {
    const validImages = [];
    const promises = imagePaths.map(path =>
      this.testImage(path).then(exists => ({ path, exists }))
    );

    const results = await Promise.all(promises);
    results.forEach(({ path, exists }) => {
      if (exists) {
        console.log(`✅ ${path.split('/').pop()}`);
        validImages.push(path);
      }
    });

    return validImages;
  }

  testImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  }

  renderThumbnails() {
    const container = this.container.querySelector('#thumbnailsContainer');
    if (!container) return;

    container.innerHTML = '';
    // ✅ RENDERIZA NO MÁXIMO 5 MINIATURAS
    this.images.slice(0, 5).forEach((imgSrc, index) => {
      const thumb = document.createElement('img');
      thumb.src = imgSrc;
      thumb.className = 'thumbnail';
      thumb.alt = `Imagem ${index + 1}`;
      thumb.dataset.index = index;
      thumb.loading = 'lazy';
      container.appendChild(thumb);
    });
  }

  showImage(index) {
    if (this.images.length === 0) return;
    this.currentIndex = ((index % this.images.length) + this.images.length) % this.images.length;

    const mainImg = this.container.querySelector('#mainImage');
    if (mainImg) {
      mainImg.src = this.images[this.currentIndex];
      mainImg.alt = `Produto - Imagem ${this.currentIndex + 1}`;
    }

    this.container.querySelectorAll('.thumbnail').forEach((thumb, i) => {
      thumb.classList.toggle('active', i === this.currentIndex);
    });
  }

  next() { this.showImage(this.currentIndex + 1); }
  prev() { this.showImage(this.currentIndex - 1); }

  bindEvents() {
    const prevBtn = this.container.querySelector('#prevBtn');
    const nextBtn = this.container.querySelector('#nextBtn');

    if (prevBtn) prevBtn.addEventListener('click', () => this.prev());
    if (nextBtn) nextBtn.addEventListener('click', () => this.next());

    const thumbsContainer = this.container.querySelector('#thumbnailsContainer');
    if (thumbsContainer) {
      thumbsContainer.addEventListener('click', (e) => {
        const thumb = e.target.closest('.thumbnail');
        if (thumb?.dataset.index) {
          this.showImage(parseInt(thumb.dataset.index));
        }
      });
    }

    const mainArea = this.container.querySelector('.carousel-main');
    if (mainArea) {
      let startX = 0;
      mainArea.addEventListener('touchstart', (e) => startX = e.touches[0].clientX);
      mainArea.addEventListener('touchend', (e) => {
        if (!startX) return;
        const endX = e.changedTouches[0].clientX;
        if (Math.abs(startX - endX) > 50) {
          startX > endX ? this.next() : this.prev();
        }
        startX = 0;
      });
    }
  }
}

export function initCarrosselPDP() {
  if (document.querySelector('.carousel-container')) {
    console.log('🚀 Carrossel PDP - MÁXIMO 5 MINIATURAS!');
    new ProductCarousel('.carousel-container');
  } else {
    console.log('ℹ️ Página não é PDP');
  }
}
