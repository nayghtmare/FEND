// lancamentos.js - ACESSÓRIOS QUALQUER NÍVEL (29-01)
export async function initLancamentos(containerSelector = '.tm-carousel-container') {
  const container = document.querySelector(containerSelector);
  if (!container) {
    console.warn('❌ Container .tm-carousel-container não encontrado');
    return;
  }

  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Lançamentos FEND');
  container.innerHTML = `
    <div role="status" aria-live="polite" class="tm-loading">
      Carregando lançamentos FEND...
    </div>
  `;

  try {
    const pathLevels = window.location.pathname.split('/').filter(Boolean).length;
    const basePath = pathLevels === 0 ? '' : '../'.repeat(pathLevels);

    const response = await fetch(`${basePath}data/lancamentos.json`);
    const data = await response.json();

    const produtosPromises = data.lancamentos.map(async (item) => {
      const nomeArquivo = item.arquivo.replace('.html', '');
      let tituloProduto = nomeArquivo.replace('_cambio', '').toUpperCase();
      let imgUrl = `${basePath}images/no-image.jpg`;

      try {
        const produtoResponse = await fetch(`${basePath}${item.pasta}/${item.arquivo}`);
        const html = await produtoResponse.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // 🔍 SKU LIMPO
        const skuElement = doc.querySelector('.pdp-sku');
        let sku = skuElement ? skuElement.textContent.trim() : '';
        sku = sku.replace(/^SKU\s+/i, '').trim();

        // 🔍 É ACESSÓRIO? (agora tudo é "produto", mas usamos _cambio como indicador)
        const isAccessory = nomeArquivo.includes('_cambio');

        if (isAccessory && sku) {
          console.log(`🔍 ACESSÓRIO: SKU="${sku}"`);

          // ✅ Agora só testa .jpg
          const extensions = ['jpg'];

          // ✅ Define a pasta com base no SKU (independente de estar em /lancamentos ou não)
          let pastaBase;
          if (sku === '1211969') {
            pastaBase = '/images/produtos/pft020';
          } else if (sku === '1211967') {
            pastaBase = '/images/produtos/pft012';
          } else if (sku === '1213216') {
            pastaBase = '/images/produtos/pft012_cambio';
          } else if (sku === '1213219') {
            pastaBase = '/images/produtos/pft020_cambio';
          } else {
            pastaBase = '/images/produtos/pft012'; // fallback padrão
          }

          // ✅ Lista de imagens específicas para cada SKU
          let imagensPadrao = [];

          if (sku === '1211969' || sku === '1211967') {
            imagensPadrao = [
              `${pastaBase}/${sku}_acessorios_1`,
              `${pastaBase}/${sku}_acessorios_2`,
              `${pastaBase}/${sku}_acessorios_3`,
              `${pastaBase}/${sku}_mercado_1`,
              `${pastaBase}/${sku}_mercado_2`,
              `${pastaBase}/${sku}_mercado_3`,
              `${pastaBase}/${sku}_principal`
            ];
          } else if (sku === '1213216' || sku === '1213219') {
            imagensPadrao = [
              `${pastaBase}/${sku}_secundaria`,
              `${pastaBase}/${sku}_principal`
            ];
          } else {
            // fallback genérico (opcional)
            imagensPadrao = [
              `${pastaBase}/${sku}_principal`,
              `${pastaBase}/${sku}_secundaria`
            ];
          }

          // 🔍 TESTA TODOS OS CAMINHOS (só .jpg)
          for (const pathBase of imagensPadrao) {
            for (const ext of extensions) {
              const fullPath = `${pathBase}.${ext}`;
              if (await testImageUrl(fullPath)) {
                // Se for a imagem principal, prioriza como `imgUrl`
                if (pathBase.endsWith('_principal')) {
                  imgUrl = fullPath;
                  console.log(`✅ ACESSÓRIO ENCONTRADO (principal): ${imgUrl}`);
                  break;
                }
                // Se ainda não tiver imagem principal, guarda a primeira que encontrar
                if (!imgUrl || !imgUrl.includes('_principal')) {
                  imgUrl = fullPath;
                  console.log(`✅ ACESSÓRIO ENCONTRADO: ${imgUrl}`);
                }
              }
            }
            // Se já encontrou a principal, pode parar
            if (imgUrl.includes(`${sku}_principal`)) break;
          }

          // Se não encontrou a principal, avisa
          if (!imgUrl.includes(`${sku}_principal`)) {
            console.warn(`❌ ${sku}_principal não encontrada em ${pastaBase}`);
          }
        } else {
          // PRODUTOS NORMAIS
          const primeiraImg = doc.querySelector('.pdp-carrossel-lista .pdp-carrossel-imagem');
          if (primeiraImg) {
            imgUrl = primeiraImg.src.replace(/\\/g, '/');
            if (!imgUrl.startsWith('http') && !imgUrl.startsWith('/')) {
              imgUrl = `${basePath}${imgUrl}`;
            }
            console.log(`✅ CARROSSEL NORMAL: ${nomeArquivo} → ${imgUrl}`);
          }
        }

        const tituloElement = doc.querySelector('h2.pdp-texto-produto');
        tituloProduto = tituloElement?.textContent.trim() || tituloProduto;
      } catch (e) {
        console.warn(`PDP falhou (${item.arquivo}):`, e.message);
      }

      return {
        href: `${basePath}${item.pasta}/${item.arquivo}`,
        titulo: tituloProduto,
        img: imgUrl
      };
    });

    const produtos = await Promise.all(produtosPromises);
    console.log('📦 PRODUTOS:', produtos);

    // ✅ FILTRA SÓ OS QUE TÊM FOTO (e não usam a no-image.jpg)
    const produtosComFoto = produtos;

    // Se não houver nenhum com foto, mostra mensagem ou deixa vazio
    if (produtosComFoto.length === 0) {
      container.innerHTML = `
        <div class="tm-lancamentos-header">
          <h2 class="sr-only">Lançamentos</h2>
          <div class="tm-lancamentos-count sr-only">0 produtos</div>
        </div>
        <p class="tm-no-products">Nenhum lançamento com foto disponível.</p>
      `;
      console.log('❌ Nenhum lançamento com foto encontrado.');
      return;
    }

    // Gera HTML dos cards só dos produtos com foto
    container.innerHTML = `
      <div class="tm-lancamentos-header">
        <h2 class="sr-only">Lançamentos</h2>
        <div class="tm-lancamentos-count sr-only">${produtosComFoto.length} produtos</div>
      </div>
    `;

    produtosComFoto.forEach((produto) => {
      container.insertAdjacentHTML('beforeend', `
        <article class="tm-launch-card" tabindex="0">
          <a href="${produto.href}" class="tm-launch-link" aria-label="Confira ${produto.titulo}, Lançamento">
            <div class="tm-label" aria-hidden="true">Lançamento</div>
            <div class="tm-launch-image-container">
              <img src="${produto.img}" alt="${produto.titulo}, Lançamento" 
                   class="tm-launch-card-img" loading="lazy" decoding="async" width="300" height="300">
            </div>
            <div class="tm-launch-content">
              <h3 class="tm-product-title">${produto.titulo}</h3>
              <button class="tm-product-button" aria-label="Ver detalhes de ${produto.titulo}">
                CONFIRA
              </button>
            </div>
          </a>
        </article>
      `);
    });

    console.log(`✅ ${produtosComFoto.length} lançamentos com foto exibidos!`);
  } catch (e) {
    container.innerHTML = `
      <div role="alert" class="tm-error">
        <h2>Erro nos lançamentos</h2>
        <p>Não foi possível carregar os produtos.</p>
      </div>
    `;
    console.error('Lançamentos erro:', e);
  }
}

// Função para carregar TODAS as imagens de uma pasta (pft012, pft020, etc.)
async function carregarTodasImagensDaPasta(pasta, sku = null) {
  const basePath = `/images/produtos/${pasta}`;
  const extensions = ['jpg']; // agora só .jpg
  const allImages = [];

  // Se não passar SKU, busca TODOS os arquivos da pasta
  if (!sku) {
    // Aqui você pode gerar nomes possíveis (ex.: 1211967_mercado_3, 1211967_acessorios_1, etc.)
    const patterns = [
      `${basePath}/1211967_mercado_3`,
      `${basePath}/1211967_mercado_2`,
      `${basePath}/1211967_mercado_1`,
      `${basePath}/1211967_acessorios_1`,
      `${basePath}/1211967_acessorios_2`,
      `${basePath}/1211967_acessorios_3`
      // Adicione outros padrões que você usa
    ];

    for (const pattern of patterns) {
      for (const ext of extensions) {
        const fullPath = `${pattern}.${ext}`;
        if (await testImageUrl(fullPath)) {
          allImages.push(fullPath);
        }
      }
    }
  } else {
    // Se passar SKU, busca imagens específicas desse SKU
    const patterns = [
      `${basePath}/${sku}_mercado_3`,
      `${basePath}/${sku}_mercado_2`,
      `${basePath}/${sku}_mercado_1`,
      `${basePath}/${sku}_acessorios_1`,
      `${basePath}/${sku}_acessorios_2`,
      `${basePath}/${sku}_acessorios_3`
    ];

    for (const pattern of patterns) {
      for (const ext of extensions) {
        const fullPath = `${pattern}.${ext}`;
        if (await testImageUrl(fullPath)) {
          allImages.push(fullPath);
        }
      }
    }
  }

  return allImages;
}

async function testImageUrl(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}
