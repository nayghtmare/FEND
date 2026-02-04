// cards.js - Carrega TODAS imagens de images/cards/ CENTRALIZADAS E ACESSÍVEIS
export async function initCards(containerSelector = '.tm-cards') {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn('❌ Container .tm-cards não encontrado');
    return;
  }

  // 1️⃣ Detecta basePath
  const pathLevels = window.location.pathname.split('/').filter(Boolean).length;
  const basePath = pathLevels === 0 ? '' : '../'.repeat(pathLevels);
  console.log(`🎯 Cards basePath: "${basePath}"`);

  // 2️⃣ Loading ACESSÍVEL
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Galeria de banners');
  container.innerHTML = `
    <div role="status" aria-live="polite" class="tm-cards-loading">
      <span>🔍</span> Carregando ${20} banners promocionais...
    </div>
  `;

  try {
    // 3️⃣ Testa imagens (seu código original)
    const imagensValidas = [];
    console.log('🔍 Testando images/cards/');
    
    for (let i = 1; i <= 20; i++) {
      const imgName = `banners_mosaico_${i.toString().padStart(2, '0')}`;
      
      const pngUrl = `${basePath}images/cards/${imgName}.png`;
      if (await imagemExisteRapido(pngUrl)) {
        imagensValidas.push(pngUrl);
        console.log(`✅ PNG: ${pngUrl}`);
        continue;
      }
      
      const jpgUrl = `${basePath}images/cards/${imgName}.jpg`;
      if (await imagemExisteRapido(jpgUrl)) {
        imagensValidas.push(jpgUrl);
        console.log(`✅ JPG: ${jpgUrl}`);
      }
    }

    // 4️⃣ Renderiza ACESSÍVEL
    container.innerHTML = '';

    if (imagensValidas.length === 0) {
      container.innerHTML = `
        <div role="alert" class="tm-cards-empty">
          <h2>Nenhum banner encontrado</h2>
          <p>Pasta images/cards/ está vazia ou não existe.</p>
        </div>
      `;
      console.warn('❌ NENHUMA imagem em images/cards/');
      return;
    }

    // Header da galeria
    const totalBanners = imagensValidas.length;
    container.innerHTML = `
      <div class="tm-cards-header">
      <h2 class="sr-only">Galeria de Banners Promocionais</h2>
      <span class="sr-only">${totalBanners} banners carregados</span>
      </div>
    `;

    // Cards individuais
    imagensValidas.forEach((imgSrc, index) => {
      const numeroCard = index + 1;
      const altText = `Banner promocional FEND número ${numeroCard}`;
      
      const cardHTML = `
        <article class="tm-card" 
                 tabindex="0"
                 role="img"
                 aria-label="${altText}">
          <img src="${imgSrc}" 
               alt="${altText}" 
               class="tm-card-img"
               loading="lazy"
               decoding="async"
               width="400"
               height="225">
          <div class="tm-card-description sr-only">
            Banner ${numeroCard} de ${totalBanners}
          </div>
        </article>
      `;
      container.insertAdjacentHTML('beforeend', cardHTML);
    });

    // Anúncio final para screen readers
    announceCardsLoaded(container, totalBanners);

    console.log(`✅ ${totalBanners} cards carregados com acessibilidade!`);

  } catch (e) {
    container.innerHTML = `
      <div role="alert" class="tm-cards-error">
        <h2>Erro ao carregar banners</h2>
        <p>Não foi possível carregar a galeria. Tente novamente.</p>
      </div>
    `;
    console.error('Cards erro:', e);
  }
}

// Anúncio acessível após carregamento
function announceCardsLoaded(container, total) {
  const status = container.querySelector('[role="status"]') || document.createElement('div');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.textContent = `${total} Banners carregados com sucesso.`;
  
  container.appendChild(status);
  
  // Remove após ser lido
  setTimeout(() => {
    if (status.parentNode) {
      status.remove();
    }
  }, 3000);
}

// Função auxiliar (mantida)
async function imagemExisteRapido(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url + '?t=' + Date.now();
  });
}