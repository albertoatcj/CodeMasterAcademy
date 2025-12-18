(function () {
  // ===== Analytics fictício (apenas console, sem coleta real) =====
  window.CodeMasterAnalytics = {
    events: [],
    track(event, payload = {}) {
      const entry = { event, payload, ts: new Date().toISOString() };
      this.events.push(entry);
      // Log amigável no console
      console.log('[Analytics]', event, payload);
    }
  };

  // Page view
  window.CodeMasterAnalytics.track('page_view', { page: 'landing_introducao_programacao' });

  // ===== Contador de vagas (somente visual) =====
  let seatsLeft = 30; // valor inicial demonstrativo
  const seatsEl = document.getElementById('seatsCount');
  const updateSeats = () => { if (seatsEl) seatsEl.textContent = String(seatsLeft); };
  updateSeats();

  // ===== CTA: rolar até inscrição =====
  const ctaBtn = document.getElementById('ctaBtn');
  const emailForm = document.getElementById('emailForm');
  const emailInput = document.getElementById('email');
  const emailFeedback = document.getElementById('emailFeedback');

  ctaBtn.addEventListener('click', () => {
    const target = document.getElementById('inscricao');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => emailInput && emailInput.focus(), 400);
    window.CodeMasterAnalytics.track('cta_click', { target: 'inscricao' });
  });

  // ===== Validação simples do e-mail + atualização do contador =====
  emailForm.addEventListener('submit', (e) => {
    e.preventDefault();
    emailFeedback.textContent = '';
    emailFeedback.className = 'feedback';

    const value = (emailInput.value || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(value)) {
      emailFeedback.classList.add('error');
      emailFeedback.textContent = '⚠️ Informe um e-mail válido.';
      emailInput.focus();
      window.CodeMasterAnalytics.track('email_submit_error', { reason: 'invalid_email' });
      return;
    }

    // Sucesso visual
    emailFeedback.classList.add('success');
    emailFeedback.textContent = '✅ Pronto! Você entrou na lista de interesse.';
    window.CodeMasterAnalytics.track('email_submit_success', {});

    // Decrementa vagas de forma responsável (apenas ao sucesso)
    if (seatsLeft > 0) {
      seatsLeft -= 1;
      updateSeats();
      window.CodeMasterAnalytics.track('seats_decrement', { remaining: seatsLeft });
    }

    emailForm.reset();
  });
})();
