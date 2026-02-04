// tituloAutomatico.js - Detecta index.html e usa título fixo
export function initTituloAutomatico() {
  console.log('🔧 Iniciando initTituloAutomatico...');
  
  // 1️⃣ Detecta se é index.html (não precisa h1.sr-only)
  const isIndexPage = window.location.pathname.includes('index.html') || 
                      window.location.pathname === '/';
  
  let titulo;
  
  if (isIndexPage) {
    // INDEX: Título fixo "LANÇAMENTOS"
    titulo = 'LANÇAMENTOS';
    console.log('🏠 Index detectado - usando título fixo');
  } else {
    // OUTRAS PÁGINAS: Pega do h1.sr-only
    const h1Titulo = document.querySelector('h1.sr-only');
    if (!h1Titulo) {
      console.error('❌ h1.sr-only não encontrado (não-index)');
      return false;
    }
    titulo = h1Titulo.textContent.trim();
  }
  
  // 2️⃣ Busca h2 e container
  const h2Banner = document.querySelector('h2.title-banner-h1');
  const container = document.querySelector('.title-banner');
  
  if (!h2Banner || !container) {
    console.error('❌ h2.title-banner-h1 ou .title-banner não encontrados');
    return false;
  }
  
  // 3️⃣ Remove HRs duplicados
  const hrsExistentes = container.querySelectorAll('hr.horizontal-line');
  hrsExistentes.forEach(hr => hr.remove());
  
  
  // 5️⃣ Define título
  h2Banner.textContent = titulo;
  
  console.log(`✅ HR + Título "${titulo}" inseridos!`);
  return true;
}