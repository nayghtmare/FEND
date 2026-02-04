// main.js - FEND Global Scripts (COMPLETO - Janeiro 2026)
import { initHamburgerMenu } from './hamburger.js';
import { initLikeButtons } from './likes.js';
import { initSlider } from './slider.js';
import { initCarrosselPDP } from './carrossel.js';
import { initCards } from './cards.js';
import { initNewsletter } from './newsletter.js';
import { initSetasPDP } from './setas.js';

// ✅ CORRIGIDO: CAMINHOS ABSOLUTOS
async function carregarComponentesHTML() {
  try {
    if (document.getElementById('header-container')) {
      const headerResponse = await fetch('/components/header.html');  // ← ABSOLUTO
      const headerHTML = await headerResponse.text();
      document.getElementById('header-container').innerHTML = headerHTML;
    }

    if (document.getElementById('info-container')) {
      const infoResponse = await fetch('/components/info.html');      // ← ABSOLUTO
      const infoHTML = await infoResponse.text();
      document.getElementById('info-container').innerHTML = infoHTML;
    }

    if (document.getElementById('tm-newsletter')) {
      const newsletterResponse = await fetch('/components/newsletter.html');  // ← ABSOLUTO
      const newsletterHTML = await newsletterResponse.text();
      document.getElementById('tm-newsletter').innerHTML = newsletterHTML;
    }

    if (document.getElementById('footer-container')) {
      const footerResponse = await fetch('/components/footer.html');  // ← ABSOLUTO
      const footerHTML = await footerResponse.text();
      document.getElementById('footer-container').innerHTML = footerHTML;
    }

    console.log('✅ Todos os componentes HTML carregados!');
  } catch (error) {
    console.error('❌ Erro ao carregar componentes:', error);
  }
}

// resto da função inicializarModulosEspecificos() permanece IGUAL...
function inicializarModulosEspecificos() {
  // Cards
  if (document.querySelector('.tm-cards')) initCards('.tm-cards');
  
  // Slider institucional
  const sliderInstitucional = document.getElementById('tm-slider-institucional');
  if (sliderInstitucional) {
    console.log('🎯 #tm-slider-institucional encontrado!');
    import('./sliderInstitucional.js').then(({ initSliderInstitucional }) => {
      initSliderInstitucional('#tm-slider-institucional');
      console.log('✅ sliderInstitucional.js carregado!');
    }).catch(err => console.error('❌ sliderInstitucional.js ERRO:', err));
  }

  // 360° Viewer
  if (document.getElementById('viewer')) {
    import('./360.js').then(({ init360 }) => {
      init360('#viewer');
    }).catch(err => console.warn('360° falhou:', err));
  }
  
  // Lançamentos
  if (document.querySelector('.tm-carousel-container')) {
    import('./lancamentos.js').then(({ initLancamentos }) => {
      initLancamentos('.tm-carousel-container');
    }).catch(err => console.warn('Lançamentos falhou:', err));
  }
  
  // Info gerais
  if (document.querySelector('.tm-infos-gerais')) {
    import('./info.js').then(({ initInfo }) => {
      initInfo('.tm-infos-gerais');
    });
  }
  
  // Título automático
  if (document.querySelector('.title-banner-h1')) {
    import('./tituloautomatico.js').then(({ initTituloAutomatico }) => {
      initTituloAutomatico();
    });
  }
  
  // Hero Slider (home)
  if (document.getElementById('tm-slider-home')) {
    import('./heroSlider.js').then(({ initHeroSlider }) => {
      initHeroSlider();
    });
  }
}

function init() {
  carregarComponentesHTML().then(() => {
    inicializarModulosEspecificos();
    
    // Módulos já importados
    initSlider();
    initCarrosselPDP();
    initHamburgerMenu();
    initLikeButtons();
    initSetasPDP();
    initNewsletter();
    
    console.log('✅ TODOS os 12+ módulos carregados!');
  });

  initLikeButtons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
