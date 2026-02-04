export async function initFooter(containerSelector = '#footer-container') {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn('❌ Container #footer-container não encontrado');
    return;
  }

  // Detecta basePath
  const pathLevels = window.location.pathname.split('/').filter(Boolean).length;
  const basePath = pathLevels === 0 ? '' : '../'.repeat(pathLevels);

  // Loading acessível
  container.innerHTML = `
    <div role="status" aria-live="polite" style="text-align:center;padding:20px;">
      Carregando rodapé...
    </div>
  `;

  try {
    container.innerHTML = `
      <footer class="tm-footer" role="contentinfo" aria-label="Rodapé FEND">
        <!-- Skip to top link -->
        <a href="#main-content" class="skip-link sr-only">Voltar ao topo</a>

        <!-- Forma cinza - Menu principal -->
        <div class="tm-footer-gray">
          <div class="tm-footer-content">
            <nav class="tm-footer-columns" aria-label="Navegação do rodapé">
              
              <!-- COLUNA 1 – INSTITUCIONAL -->
              <section class="tm-footer-column" aria-labelledby="institucional-title">
                <h3 id="institucional-title" class="tm-footer-section-title">INSTITUCIONAL</h3>
                <nav aria-label="Links institucionais">
                  <a href="/institucional.html" class="tm-footer-link">Sobre a FEND</a>
                </nav>
              </section>

              <!-- COLUNA 2 – POLÍTICAS -->
              <section class="tm-footer-column" aria-labelledby="politicas-title">
                <h3 id="politicas-title" class="tm-footer-section-title">POLÍTICAS</h3>
                <nav aria-label="Políticas do site">
                  <a href="#" class="tm-footer-link" rel="nofollow">Política de Privacidade</a>
                  <a href="#" class="tm-footer-link" rel="nofollow">Política de Cookies</a>
                </nav>
              </section>

              <!-- COLUNA 3 – NOSSA ESTRUTURA -->
              <section class="tm-footer-column" aria-labelledby="estrutura-title">
                <h3 id="estrutura-title" class="tm-footer-section-title">NOSSA ESTRUTURA</h3>
                <ul aria-label="Estrutura da empresa">
                  <li><a href="#" class="tm-footer-link">Lojas Físicas</a></li>
                  <li><a href="#" class="tm-footer-link">Distribuição</a></li>
                </ul>
              </section>

              <!-- COLUNA 4 – ATENDIMENTO -->
              <section class="tm-footer-column" aria-labelledby="atendimento-title">
                <h3 id="atendimento-title" class="tm-footer-section-title">ATENDIMENTO</h3>
                <nav aria-label="Assistência técnica">
                  <a href="#" 
                     class="tm-footer-link" 
                     rel="noopener noreferrer"
                     aria-label="Assistência técnica autorizada FEND">Assistência Técnica</a>
                </nav>
              </section>
            </nav>
          </div>
        </div>

        <!-- Forma Laranja - Logo + Redes Sociais -->
        <div class="tm-footer-orange">
          <div class="tm-footer-orange-content">
            <!-- Logo -->
            <a href="/index.html" aria-label="Página inicial FEND">
              <img src="${basePath}images/footer/logo_branco.png" 
                   alt="Logo FEND branco" 
                   class="tm-footer-logo-rodape"
                   loading="lazy"
                   width="200" 
                   height="70">
            </a>

            <!-- Redes Sociais -->
            <nav class="tm-footer-social" aria-label="Redes sociais FEND">
              <a href="https://www.instagram.com/FENDferramentas/" 
                 class="tm-social-link" 
                 rel="noopener noreferrer"
                 aria-label="Instagram FEND Ferramentas"
                 tabindex="0">
                <img src="${basePath}images/footer/instagram_branco.svg" 
                     alt="Ícone Instagram FEND" 
                     class="tm-social-icon"
                     loading="lazy"
                     width="55" height="55">
              </a>
              
              <a href="https://web.facebook.com/FENDferramentas" 
                 class="tm-social-link" 
                 rel="noopener noreferrer"
                 aria-label="Facebook FEND Ferramentas"
                 tabindex="0">
                <img src="${basePath}images/footer/facebook_branco.svg" 
                     alt="Ícone Facebook FEND" 
                     class="tm-social-icon"
                     loading="lazy"
                     width="55" height="55">
              </a>
              
              <a href="https://www.tiktok.com/@FENDferramentas" 
                 class="tm-social-link" 
                 rel="noopener noreferrer"
                 aria-label="TikTok FEND Ferramentas"
                 tabindex="0">
                <img src="${basePath}images/footer/tiktok_branco.svg" 
                     alt="Ícone TikTok FEND" 
                     class="tm-social-icon"
                     loading="lazy"
                     width="55" height="55">
              </a>
              
              <a href="https://www.youtube.com/@FENDferramentas" 
                 class="tm-social-link" 
                 rel="noopener noreferrer"
                 aria-label="YouTube FEND Ferramentas"
                 tabindex="0">
                <img src="../../images/footer/youtube_branco.svg" 
                alt="Ícone YouTube FEND" 
                class="tm-social-icon"
                loading="lazy"
                width="55" height="55">
              </a>
            </nav>
          </div>
        </div>

        <!-- Direitos Reservados -->
        <div class="tm-footer-bottom" role="contentinfo">
          <p>© Nayghtmare. Todos os direitos reservados. <time datetime="2026">2026</time></p>
          <span class="sr-only">Direitos reservados</span>
        </div>
      </footer>
    `;

    // Anúncio de carregamento
    const status = container.querySelector('[aria-live="polite"]');
    if (status) {
      setTimeout(() => {
        status.textContent = 'Rodapé carregado: 4 seções de navegação, logo e redes sociais.';
        setTimeout(() => status.remove(), 2000);
      }, 500);
    }

    // Teclado: G para ir ao topo
    container.addEventListener('keydown', (e) => {
      if (e.key === 'G' && e.ctrlKey) {
        document.querySelector('#main-content')?.focus();
      }
    });

    console.log('✅ Footer carregado com acessibilidade!');
    
  } catch (e) {
    container.innerHTML = `
      <div role="alert" style="text-align:center;padding:20px;color:#d00;">
        Erro ao carregar rodapé
      </div>
    `;
    console.error('Footer erro:', e);
  }
}