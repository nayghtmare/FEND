export async function initHeader(containerSelector = '#header-container') {
    const container = document.querySelector(containerSelector);
    if (!container) {
        console.warn('❌ Container #header-container não encontrado');
        return;
    }

    // Detecta basePath (igual ao cards.js)
    const pathLevels = window.location.pathname.split('/').filter(Boolean).length;
    const basePath = pathLevels === 0 ? '' : '../'.repeat(pathLevels);

    // Loading acessível
    container.innerHTML = `
        <div role="status" aria-live="polite" style="text-align:center;padding:20px;">
            Carregando cabeçalho...
        </div>
    `;

    try {
        // Header completo com acessibilidade
        container.innerHTML = `
            <!-- Skip link -->
            <a href="#main-content" class="skip-link sr-only">Ir para conteúdo principal</a>

            <!-- Menu Mobile PRIMEIRO (order: 1) -->
            <div class="tm-header-bottom" style="order: 1;">
                <nav class="tm-nav" aria-label="Menu principal" role="navigation">
                    <!-- Botão Sanduíche APRIMORADO -->
                    <button class="tm-nav__hamburger" 
                            aria-label="Abrir menu de navegação" 
                            aria-expanded="false"
                            aria-controls="nav-mobile">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span class="sr-only">Menu</span>
                    </button>

                    <!-- Lista Desktop -->
                    <ul class="tm-nav__list tm-nav__list--desktop" role="list" style="order: 2;">
                        <li role="listitem"><a href="/institucional.html">Institucional</a></li>
                        <li role="listitem"><a href="/produtos.html">Produtos e Acessórios</a></li>
                        <li role="listitem"><a href="/lancamentos.html">Lançamentos</a></li>
                        <li role="listitem"><a href="/saldos.html">Saldos</a></li>
                        <li role="listitem"><a href="/lojas.html">Contato</a></li>
                        <li role="listitem">
                            <a href="http://orahml.ovd.net:7077/assistenciatecnica/pages/pesquisa/listaAssistencias.xhtml?marca=06" 
                               aria-label="Assistência técnica autorizada FEND">Atendimento</a>
                        </li>
                    </ul>

                    <!-- Lista Mobile -->
                    <ul class="tm-nav__list tm-nav__list--mobile" id="nav-mobile" role="list" hidden>
                        <li role="listitem"><a href="/institucional.html">Institucional</a></li>
                        <li role="listitem"><a href="/produtos.html">Produtos e Acessórios</a></li>
                        <li role="listitem"><a href="/lancamentos.html">Lançamentos</a></li>
                        <li role="listitem"><a href="/saldos.html">Saldos</a></li>
                        <li role="listitem"><a href="/lojas.html">Contato</a></li>
                        <li role="listitem">
                            <a href="http://orahml.ovd.net:7077/assistenciatecnica/pages/pesquisa/listaAssistencias.xhtml?marca=06" 
                               aria-label="Assistência técnica autorizada FEND">Atendimento</a>
                        </li>
                    </ul>
                </nav>
            </div>

            <!-- Logo -->
            <div class="tm-header-shape" style="order: 2;">
                <a href="/index.html" aria-label="Página inicial FEND">
                    <img src="${basePath}images/header/logo.png" 
                         alt="Logo FEND" 
                         class="tm-logo"
                         loading="lazy"
                         width="200" 
                         height="60">
                </a>
            </div>

            <!-- Faixa Laranja -->
            <div class="tm-header-top" style="order: 3;">
                <div class="tm-header-top-content">
                    <p class="tm-header-slogan">
                        AGORA NO BRASIL!.<br/>
                        <span>CONHEÇA A FEND</span>
                    </p>
                    <a href="#" class="tm-btn" aria-label="Encontre lojas FEND">Onde Comprar</a>
                </div>
            </div>

            <hr class="header-separator">
        `;

        // Configura menu hamburguer acessível
        setupHamburgerMenu(container);

        // Anúncio de carregamento concluído
        const status = container.querySelector('[aria-live="polite"]');
        if (status) {
            setTimeout(() => {
                status.textContent = 'Cabeçalho carregado com sucesso.';
                setTimeout(() => status.remove(), 1500);
            }, 500);
        }

        console.log('✅ Header carregado com acessibilidade!');

    } catch (e) {
        container.innerHTML = `
            <div role="alert" style="text-align:center;padding:20px;color:#d00;">
                Erro ao carregar cabeçalho. Recarregue a página.
            </div>
        `;
        console.error('Header erro:', e);
    }
}

function setupHamburgerMenu(container) {
    const hamburger = container.querySelector('.tm-nav__hamburger');
    const mobileMenu = container.querySelector('.tm-nav__list--mobile');
    
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        
        hamburger.setAttribute('aria-expanded', !isExpanded);
        mobileMenu.hidden = isExpanded;
        
        // Anúncio para screen readers
        const srSpan = hamburger.querySelector('.sr-only');
        if (srSpan) {
            srSpan.textContent = isExpanded ? 'Menu fechado' : 'Menu aberto';
        }
    });

    // Fecha menu ao clicar em link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.hidden = true;
        });
    });

    // Teclado ESC fecha menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.hidden) {
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.hidden = true;
            hamburger.focus();
        }
    });
}