// js/360.js - Visualizador 360° PROPORÇÃO CORRIGIDA (Janeiro 2026)
export function init360(containerSelector = '#viewer') {
  const viewer = document.querySelector(containerSelector);
  if (!viewer) {
    console.warn('❌ Container #viewer não encontrado');
    return;
  }

  // ✅ CORRIGIDO: CAMINHO ABSOLUTO
  const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
  const imagePath = `/images/produtos/${currentPage}/360/${currentPage}_360.gif`;
  
  console.log('🎯 PNG 36 frames:', imagePath);

  // Container responsivo
  function setContainer() {
    let width, height;
    
    if (window.innerWidth < 479) {
      width = window.innerWidth * 0.9;
      height = window.innerHeight * 0.45;
      height = Math.min(height, width);
    } else {
      const size = Math.min(window.innerWidth * 0.9, 500);
      width = height = size;
    }
    
    viewer.style.width = `${width}px`;
    viewer.style.height = `${height}px`;
    viewer.style.margin = '15px auto';
    viewer.style.background = '#fff';
    viewer.style.borderRadius = '12px';
    viewer.style.overflow = 'hidden';
    viewer.style.cursor = 'grab';
    viewer.style.display = 'flex';
    viewer.style.alignItems = 'center';
    viewer.style.justifyContent = 'center';
    viewer.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    viewer.style.userSelect = 'none';
  }

  let imgDiv = viewer.querySelector('.img360');
  if (!imgDiv) {
    imgDiv = document.createElement('div');
    imgDiv.className = 'img360';
    viewer.appendChild(imgDiv);
  }

  const totalFrames = 36;
  let currentFrame = 0;
  let isDragging = false;
  let startX = 0;
  let hasInstructions = false;

  // Background-size proporção 1:1
  function updateBackgroundSize() {
    const containerSize = viewer.offsetWidth;
    imgDiv.style.backgroundSize = `${totalFrames * containerSize}px ${containerSize}px`;
    console.log(`📐 Container ${containerSize}px → BG ${totalFrames * containerSize}px²`);
  }

  // Carrega PNG
  const img = new Image();
  img.onload = () => {
    console.log(`✅ PNG: ${img.naturalWidth}x${img.naturalHeight}`);
    setContainer();
    updateBackgroundSize();
    
    imgDiv.style.cssText = `
      width: 100%; height: 100%;
      background: url(${imagePath}) no-repeat;
      background-position: center center;
    `;
    
    goToFrame(0);
    createInstructions();
  };
  img.onerror = () => {
    imgDiv.innerHTML = 'Sprite PNG 360° não encontrado';
    console.warn(`❌ Arquivo não encontrado: ${imagePath}`);
  };
  img.src = imagePath;

  function goToFrame(frame) {
    currentFrame = ((frame % totalFrames) + totalFrames) % totalFrames;
    const containerSize = viewer.offsetWidth;
    const frameOffset = currentFrame * containerSize;
    imgDiv.style.backgroundPosition = `-${frameOffset}px center`;
  }

  function createInstructions() {
    if (hasInstructions || document.querySelector('.tm-instructions')) return;
    
    const instructions = document.createElement('div');
    instructions.className = 'tm-instructions';
    instructions.innerHTML = '🖱️📱 Arraste | ⬅➡ Setas';
    instructions.style.cssText = 'text-align:center;color:#666;margin:10px auto;font-size:clamp(12px,4vw,14px);padding:8px;background:#f8f9fa;border-radius:6px;max-width:500px;';
    viewer.parentNode.insertBefore(instructions, viewer.nextSibling);
    hasInstructions = true;
  }

  // Controles teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToFrame(currentFrame + 1);
    if (e.key === 'ArrowRight') goToFrame(currentFrame - 1);
  });

  // Mouse drag
  viewer.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isDragging = true;
    startX = e.clientX;
    viewer.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const deltaX = e.clientX - startX;
    const framesToMove = Math.round(deltaX / 50);
    goToFrame(currentFrame + framesToMove);
    startX = e.clientX;
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      viewer.style.cursor = 'grab';
    }
  });

  // Touch drag
  viewer.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
  }, { passive: false });

  document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const deltaX = e.touches[0].clientX - startX;
    const framesToMove = Math.round(deltaX / 50);
    goToFrame(currentFrame + framesToMove);
    startX = e.touches[0].clientX;
  }, { passive: false });

  document.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('resize', () => {
    setContainer();
    updateBackgroundSize();
    goToFrame(currentFrame);
  });
}
