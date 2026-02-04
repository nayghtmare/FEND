// hamburger.js - Menu Hambúrguer Mobile

export function initHamburgerMenu() {
  const hamburger = document.querySelector('.tm-nav__hamburger');
  const navListMobile = document.querySelector('.tm-nav__list--mobile');
  
  if (!hamburger || !navListMobile) {
    console.log('❌ Hamburguer ou lista não encontrados');
    return;
  }

  // Função toggle menu
  function toggleMenu() {
    const isActive = hamburger.classList.contains('active');
    
    hamburger.classList.toggle('active');
    navListMobile.classList.toggle('active');
    
    // Bloqueio de scroll
    if (!isActive) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }

  // 1. Clique no hambúrguer
  hamburger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleMenu();
  });

  // 2. Fechar clicando nos links do menu
  const menuLinks = navListMobile.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navListMobile.classList.remove('active');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    });
  });

  // 3. Fechar clicando fora do menu
  document.addEventListener('click', (e) => {
    if (hamburger.classList.contains('active') && 
        !hamburger.contains(e.target) && 
        !navListMobile.contains(e.target)) {
      hamburger.classList.remove('active');
      navListMobile.classList.remove('active');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  });

  // 4. Fechar com tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('active')) {
      hamburger.classList.remove('active');
      navListMobile.classList.remove('active');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  });

  // 5. Fechar ao redimensionar para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      hamburger.classList.remove('active');
      navListMobile.classList.remove('active');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  });

  console.log('✅ Hamburguer mobile COMPLETO inicializado');
}
