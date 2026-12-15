const cForm = document.getElementById('contactForm');
    const fields = {
      name: {
        el: document.getElementById('cName'),
        err: document.getElementById('errName'),
        validate: v => !v ? 'Escreve o teu nome.' : v.length < 2 ? 'Mínimo 2 caracteres.' : ''
      },
      email: {
        el: document.getElementById('cEmail'),
        err: document.getElementById('errEmail'),
        validate: v => !v ? 'Escreve o teu e-mail.'
          : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'E-mail inválido.' : ''
      },
      subject: {
        el: document.getElementById('cSubject'),
        err: document.getElementById('errSubject'),
        validate: v => !v ? 'Indica o assunto.' : ''
      },
      message: {
        el: document.getElementById('cMessage'),
        err: document.getElementById('errMessage'),
        validate: v => !v ? 'Escreve uma mensagem.' : v.length < 10 ? 'Escreve pelo menos 10 caracteres.' : ''
      }
    };
    const statusEl = document.getElementById('contactStatus');

    function checkField(key) {
      const { el, err, validate } = fields[key];
      const msg = validate(el.value.trim());
      err.textContent = msg;
      el.classList.toggle('input-error', !!msg);
      return !msg;
    }

    Object.keys(fields).forEach(key => {
      fields[key].el.addEventListener('blur', () => checkField(key));
      fields[key].el.addEventListener('input', () => {
        if (fields[key].el.classList.contains('input-error')) checkField(key);
        statusEl.textContent = '';
      });
    });

    cForm.addEventListener('submit', e => {
      e.preventDefault();
      const allValid = Object.keys(fields).map(checkField).every(Boolean);
      if (allValid) {
        statusEl.textContent = 'Mensagem enviada com sucesso! Obrigado pelo contacto.';
        statusEl.className = 'contact-status ok';
        cForm.reset();
        Object.values(fields).forEach(f => f.el.classList.remove('input-error'));
      } else {
        statusEl.textContent = 'Verifica os campos assinalados antes de enviar.';
        statusEl.className = 'contact-status fail';
        const firstInvalid = Object.keys(fields).find(k => fields[k].el.classList.contains('input-error'));
        if (firstInvalid) fields[firstInvalid].el.focus();
      }
    });
