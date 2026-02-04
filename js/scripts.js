// js/main.js - Inicializador Principal (Janeiro 2026)
export async function initMain() {
  // Lista de módulos disponíveis
  const modulos = {
    initHeader: () => import('./header.js'),
    initCards: () => import('./cards.js'),
    initLancamentos: () => import('./lancamentos.js'),
    initInfo: () => import('./info.js'),
    initNewsletter: () => import('./newsletter.js'),
    initFooter: () => import('./footer.js'),
    initTituloAutomatico: () => import('./tituloautomatico.js'),
    initSliderInstitucional: () => import('./sliderInstitucional.js'),
    initHeroSlider: () => import('./heroSlider.js')
  };

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      console.log('🚀 Iniciando carregamento...');
      
      // 1. Header (sempre carrega)
      const { initHeader } = await modulos.initHeader();
      await initHeader('#header-container');
      
      // 2. Conteúdo (só se containers existirem)
      const containers = {
        '.tm-cards': modulos.initCards,
        '.tm-carousel-container': modulos.initLancamentos,
        '.tm-infos-gerais': modulos.initInfo,
        '.tm-newsletter': modulos.initNewsletter,
        '#tm-slider': modulos.initSliderInstitucional
      };

      for (const [selector, moduloFn] of Object.entries(containers)) {
        if (document.querySelector(selector)) {
          const { [Object.keys(moduloFn()).then(m => Object.keys(m)[0])]: initFn } = await moduloFn();
          await initFn(selector);
        }
      }

      // 3. HeroSlider (se existir tm-slider-home)
      if (document.getElementById('tm-slider-home')) {
        const { initHeroSlider } = await modulos.initHeroSlider();
        await initHeroSlider();
      }

      // 4. Título automático
      const { initTituloAutomatico } = await modulos.initTituloAutomatico();
      initTituloAutomatico();

      // 5. Footer (se existir)
      if (document.getElementById('footer-container')) {
        const { initFooter } = await modulos.initFooter();
        await initFooter('#footer-container');
      }

      // Foco acessibilidade
      document.getElementById('main-content')?.focus();
      
      console.log('✅ TODOS módulos carregados!');
    } catch (error) {
      console.error('❌ Erro:', error);
    }
  });
}

// Executa automaticamente
initMain();
