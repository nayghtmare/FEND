// newsletter.js - Newsletter FEND (Janeiro 2026)
export function initNewsletter() {
  const newsletterContainer = document.querySelector('.tm-newsletter');
  const form = document.querySelector('.tm-newsletter__form');

  // ✅ linha
  if (newsletterContainer) {
    const headerSeparator = document.createElement('hr');
    headerSeparator.className = 'header-separator';

    Object.assign(headerSeparator.style, {
      height: '3px',
      backgroundColor: '#272726',
      border: 'none',
      width: '100%',
      margin: '0px'
    });

    newsletterContainer.before(headerSeparator);
  }

  const consentCheckbox = document.querySelector('.tm-consent input[type="checkbox"]');
  const submitBtn = document.querySelector('.tm-newsletter__submit');

  // Verifica se elementos existem
  if (!form || !consentCheckbox || !submitBtn) {
    console.log('❌ Formulário newsletter não encontrado');
    return; // sai da função se não tiver formulário
  }

  // Loading state
  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.textContent = loading ? 'Enviando...' : 'Inscrever-se';
  }

  // Validação em tempo real
  function validateForm() {
    const email = form.querySelector('input[type="email"]').value;
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isConsentChecked = consentCheckbox.checked;

    submitBtn.disabled = !(isValidEmail && isConsentChecked);
  }

  // Event listeners para validação
  const emailInput = form.querySelector('input[type="email"]');
  emailInput.addEventListener('input', validateForm);
  consentCheckbox.addEventListener('change', validateForm);

  // Submit do formulário
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validações finais
    const email = emailInput.value;
    if (!consentCheckbox.checked) {
      mostrarErro('❌ Você deve aceitar os termos para continuar.');
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mostrarErro('❌ Por favor, insira um email válido.');
      return;
    }

    setLoading(true);

    try {
      // Coleta dados do formulário
      const formData = new FormData(form);
      const dados = Object.fromEntries(formData);

      // Simula envio (substitua por sua API)
      console.log('📧 Enviando newsletter:', dados);

      // Mock API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Sucesso
      mostrarSucesso('✅ Inscrito com sucesso! Você receberá novidades em breve.');
      form.reset();
      submitBtn.disabled = false;

    } catch (error) {
      console.error('❌ Erro newsletter:', error);
      mostrarErro('❌ Erro ao enviar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  });

  // Validação inicial
  validateForm();

  console.log('✅ Newsletter inicializado');
}

// Funções auxiliares de feedback
function mostrarSucesso(mensagem) {
  criarNotificacao(mensagem, 'success');
}

function mostrarErro(mensagem) {
  criarNotificacao(mensagem, 'error');
}

function criarNotificacao(mensagem, tipo = 'info') {
  // Remove notificações anteriores
  document.querySelectorAll('.tm-notificacao').forEach(n => n.remove());

  const notificacao = document.createElement('div');
  notificacao.className = `tm-notificacao tm-notificacao--${tipo}`;

  const bgColor = tipo === 'success' ? '#4CAF50' : tipo === 'error' ? '#f44336' : '#2196F3';

  notificacao.innerHTML = `
    <div style="
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${bgColor};
      color: var(--tm-white);
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.2);
      z-index: 10000;
      font-family: 'Montserrat', sans-serif;
      font-weight: 600;
      font-size: 16px;
      max-width: 350px;
      transform: translateX(400px);
      transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    ">
      ${mensagem}
    </div>
  `;

  document.body.appendChild(notificacao);

  // Animação entrada
  requestAnimationFrame(() => {
    notificacao.firstChild.style.transform = 'translateX(0)';
  });

  // Remove após 4s
  setTimeout(() => {
    notificacao.firstChild.style.transform = 'translateX(400px)';
    setTimeout(() => notificacao.remove(), 400);
  }, 4000);
}

// Inicialização automática (fallback)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNewsletter);
} else {
  initNewsletter();
}
