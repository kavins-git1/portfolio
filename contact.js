(() => {
  const form = document.querySelector('.contact-form');
  const status = document.querySelector('#contact-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = String(fields.get('name') || '').trim().replace(/[\r\n]+/g, ' ');
    const email = String(fields.get('email') || '').trim();
    const message = String(fields.get('message') || '').trim();
    if (!name || !message) {
      status.hidden = false;
      status.textContent = 'Enter your name and a message to continue.';
      document.getElementById(!name ? 'contact-name' : 'contact-message').focus();
      return;
    }
    const body = 'Name: ' + name + '\r\nEmail: ' + email + '\r\n\r\n' + message.replace(/\r?\n/g, '\r\n');
    const draft = form.getAttribute('action') + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' + encodeURIComponent(body);
    status.hidden = false;
    status.textContent = 'If your email app didn’t open, you can reach me through LinkedIn.';
    window.location.href = draft;
  });
})();
