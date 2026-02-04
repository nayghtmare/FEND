// sliderInstitucional.js - SEM header-separator duplicados
export async function initSliderInstitucional(containerSelector = '#tm-slider-institucional') {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn('❌ Container #tm-slider não encontrado');
    return;
  }

  // ✅ CORRIGE POSICIONAMENTO
  Object.assign(container.style, {
    position: 'relative !important',
    zIndex: '2 !important',
    width: '100%',
    maxWidth: '1200px',
    margin: '20px auto',
    clear: 'both'
  });

  // Cria seção wrapper
  if (!container.parentElement.classList.contains('tm-slider-section')) {
    const section = document.createElement('section');
    section.className = 'tm-slider-section';
    container.parentNode.insertBefore(section, container);
    section.appendChild(container);
  }

  // ✅ DETECTA TELA DESKTOP OU MOBILE
  const isDesktop = window.innerWidth > 768;
  const tipoTela = isDesktop ? 'DESKTOP' : 'MOBILE';

  // Detecta basePath
  const pathLevels = window.location.pathname.split('/').filter(Boolean).length;
  const basePath = pathLevels === 0 ? '' : '../'.repeat(pathLevels);
  const bannersPath = `${basePath}images/banners/institucional/`;


  // Loading
  container.innerHTML = `
    <div class="tm-slide active" role="status" aria-live="polite">
      <div style="text-align:center;padding:100px;color:#666;">
        Carregando banners institucionais ${tipoTela.toLowerCase()}...
      </div>
    </div>
  `;


  // ✅ CARREGA até 2 banners institucionais por tela
  const imagens = [];
  const extensao = isDesktop ? '_desk.png' : '_mobile.png';

  for (let i = 1; i <= 2; i++) {  // 👈 limitado a 2 imagens
    const numero = i.toString().padStart(2, '0');
    const nome = `institucional_${numero}${extensao}`;
    const img = new Image();
    img.src = bannersPath + nome;

    try {
      await new Promise((resolve) => {
        img.onload = () => {
          imagens.push({
            src: bannersPath + nome,
            alt: `Banner institucional FEND ${i} (${tipoTela})`
          });
          resolve();
        };
        img.onerror = resolve;
      });
    } catch (e) {}
  }


  if (imagens.length === 0) {
    container.innerHTML = '<p>Nenhum banner institucional encontrado</p>';
    return;
  }


  console.log(`✅ ${imagens.length} banners institucionais ${tipoTela} carregados`);


  // ✅ GERA SLIDES SEM LINHAS DUPLICADAS
  container.innerHTML = imagens.map((img, i) => `
    <div class="tm-slide ${i === 0 ? 'active' : ''}"
         role="img" aria-label="${img.alt}" tabindex="0">
      <img src="${img.src}" alt="${img.alt}"
           loading="${i === 0 ? 'eager' : 'lazy'}" width="1200" height="400">
    </div>
  `).join('') +
  `<button class="tm-prev" style="position:absolute;left:20px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.5);color:white;border:none;padding:10px;cursor:pointer;z-index:10;font-size:20px;">❮</button>
   <button class="tm-next" style="position:absolute;right:20px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.5);color:white;border:none;padding:10px;cursor:pointer;z-index:10;font-size:20px;">❯</button>
   <div class="tm-slider-dots" style="text-align:center;margin-top:20px;"></div>`;


  // CONTROLES DO SLIDER
  const slides = container.querySelectorAll('.tm-slide');
  const dotsContainer = container.querySelector('.tm-slider-dots');
  const prevBtn = container.querySelector('.tm-prev');
  const nextBtn = container.querySelector('.tm-next');

  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.style.cssText = 'width:12px;height:12px;border-radius:50%;border:none;margin:0 5px;background:#ccc;cursor:pointer;transition:background 0.3s;';
    dot.className = i === 0 ? 'active' : '';
    dot.setAttribute('aria-label', `Banner institucional ${i + 1}`);
    dot.dataset.slide = i;
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('button');

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.style.background = i === current ? '#272726' : '#ccc';
    });
  }

  function nextSlide() { showSlide(current + 1); }
  function prevSlide() { showSlide(current - 1); }

  function startAuto() {
    if (timer) clearInterval(timer);
    timer = setInterval(nextSlide, 5000);
  }
  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  nextBtn?.addEventListener('click', () => { nextSlide(); startAuto(); });
  prevBtn?.addEventListener('click', () => { prevSlide(); startAuto(); });

  dotsContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      showSlide(parseInt(e.target.dataset.slide));
      startAuto();
    }
  });

  container.addEventListener('mouseenter', stopAuto);
  container.addEventListener('mouseleave', startAuto);

  showSlide(0);
  startAuto();

  console.log(`✅ Slider institucional RESPONSIVO ${tipoTela} funcionando perfeitamente!`);
}
