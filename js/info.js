export async function initInfo(containerSelector = '.tm-infos-gerais') {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn('❌ Container .tm-infos-gerais não encontrado');
    return;
  }

  // Detecta basePath
  const pathLevels = window.location.pathname.split('/').filter(Boolean).length;
  const basePath = pathLevels === 0 ? '' : '../'.repeat(pathLevels);

  // ARIA region e loading acessível
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Informações de contato e lojas FEND');
  
  container.innerHTML = `
    <div role="status" aria-live="polite" style="text-align:center;padding:40px;">
      Carregando informações...
    </div>
  `;

  try {
    // Conteúdo acessível completo
    container.innerHTML = `
      <div class="tm-infos-wrapper">
        <!-- Skip link interno -->
        <a href="#main-content" class="skip-link sr-only">Ir para conteúdo principal</a>

        <!-- Bloco 1 – ONDE COMPRAR -->
        <article class="tm-info-card" id="onde-comprar" tabindex="0" role="group" aria-labelledby="title-onde-comprar">
          <img src="${basePath}images/infos/onde_encontrar.svg" 
               alt="Ícone de localização das lojas FEND" 
               class="tm-info-icon-onde-comprar"
               loading="lazy"
               width="35" 
               height="35">
          
          <h3 id="title-onde-comprar" class="tm-info-title">ONDE COMPRAR</h3>
          
          <p class="tm-info-text">
            Os produtos e acessórios FEND estão disponíveis em todas as lojas físicas
            e também no site oficial da Ferramentas Gerais.
            <span class="sr-only">Link para encontrar lojas físicas.</span>
          </p>
          
          <a href="#" 
             class="tm-info-btn" 
             aria-label="Confira lojas físicas FEND">
            Confira
          </a>
        </article>

        <!-- Bloco 2 – ENTRE EM CONTATO -->
        <article class="tm-info-card" tabindex="0" role="group" aria-labelledby="title-contato">
          <img src="${basePath}images/infos/duvidas.svg" 
               alt="Ícone de assistente de dúvidas FEND" 
               class="tm-info-icon-contato"
               loading="lazy"
               width="50" 
               height="50">
          
          <h3 id="title-contato" class="tm-info-title">ENTRE EM CONTATO</h3>
          
          <p class="tm-info-text">
            Dúvidas sobre os produtos FEND? Entre em contato com a nossa Assistência Técnica!
            <span class="sr-only">Link para assistência técnica autorizada.</span>
          </p>
          
          <a href="#" 
             class="tm-info-btn" 
             aria-label="Fale com assistência técnica FEND">
            Fale conosco
          </a>
        </article>
      </div>
    `;

    // Anúncio de carregamento concluído
    announceInfoLoaded(container);

    console.log('✅ Info cards carregados com acessibilidade!');

  } catch (e) {
    container.innerHTML = `
      <div role="alert" style="text-align:center;padding:40px;color:#d00;">
        <h2>Erro ao carregar informações</h2>
        <p>Não foi possível carregar os contatos. Tente novamente.</p>
      </div>
    `;
    console.error('Info erro:', e);
  }
}

// Anúncio para screen readers
function announceInfoLoaded(container) {
  const status = document.createElement('div');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.className = 'sr-only';
  status.textContent = 'Dois blocos de informação carregados: Onde comprar e Entre em contato.';
  
  container.appendChild(status);
  setTimeout(() => status.remove(), 3000);
}