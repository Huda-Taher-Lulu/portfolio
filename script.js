(() => {
  const menu = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (menu && links) {
    const close = () => {
      links.classList.remove('is-open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
    };
    menu.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', e => { if (!links.contains(e.target) && !menu.contains(e.target)) close(); });
  }

  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      const topic = String(values.get('topic') || 'General enquiry');
      const name = String(values.get('name') || '');
      const email = String(values.get('email') || '');
      const message = String(values.get('message') || '');
      const body = `Hello Huda,\n\n${message}\n\nBest,\n${name}\n${email}`;
      const draft = `mailto:hudatlulu@gmail.com?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
      document.querySelector('#form-status').textContent = 'Opening your email app with a draft. Review it before sending.';
      window.location.href = draft;
    });
  }
})();
