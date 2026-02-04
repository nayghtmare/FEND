// heroSlider.js - Hero Slider FEND (Janeiro 2026)
export function initHeroSlider() {
  const slides = document.querySelectorAll('.tm-slide');
  if (!slides.length) return;
  
  const slider = document.getElementById('tm-slider');
  const dotsContainer = document.querySelector('.tm-slider-dots');
  const prevBtn = document.querySelector('.tm-prev');
  const nextBtn = document.querySelector('.tm-next');

  // ✅ CRIA LINHAS ANTES E DEPOIS (igual newsletter/slider)
  function createHeaderSeparator() {
    const headerSeparator = document.createElement('hr');
    headerSeparator.className = 'header-separator';
    
    Object.assign(headerSeparator.style, {
      height: '6px',
      backgroundColor: '#272726',
      border: 'none',
      width: '100%',
      margin: '0px'
    });
    
    return headerSeparator;
  }

  // Linha ANTES do hero slider
  if (slider) slider.before(createHeaderSeparator());
  
  // Linha DEPOIS do hero slider
  if (slider) slider.after(createHeaderSeparator());

  let current = 0;
  let timer;

  if (dotsContainer) {
    // Cria dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Banner ${i + 1}`);
      dot.dataset.slide = i;
      if (i === 0) dot.classList.add('active');
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('button');
    
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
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

    // Event listeners
    nextBtn?.addEventListener('click', () => { nextSlide(); startAuto(); });
    prevBtn?.addEventListener('click', () => { prevSlide(); startAuto(); });
    dotsContainer.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') {
        showSlide(parseInt(e.target.dataset.slide));
        startAuto();
      }
    });
    slider?.addEventListener('mouseenter', stopAuto);
    slider?.addEventListener('mouseleave', startAuto);

    showSlide(0);
    startAuto();
  }

  console.log('✅ Hero Slider inicializado com linhas');
}
