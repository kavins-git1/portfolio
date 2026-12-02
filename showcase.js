(() => {
  document.querySelectorAll('.orbit-badge[data-skill-filter]').forEach(link => {
    link.addEventListener('click', () => {
      const filter = Array.from(document.querySelectorAll('#skills [data-filter]'))
        .find(button => button.dataset.filter === link.dataset.skillFilter);
      filter?.click();
    });
  });
  document.querySelectorAll('[data-stagger-list] .category-icons').forEach(group => {
    Array.from(group.children).forEach((tile, index) => tile.style.setProperty('--slot', index));
  });

  const status = document.querySelector('#project-copy-status');
  document.querySelectorAll('.project-copy-details').forEach(button => {
    button.hidden = false;
    let resetTimer;
    button.addEventListener('click', async () => {
      const card = button.closest('.project');
      const title = card.querySelector('h3').textContent.trim();
      const summary = card.querySelector('.project-summary').textContent.trim();
      const stack = Array.from(card.querySelectorAll('.tags li'), li => li.textContent.trim()).join(', ');
      const links = Array.from(card.querySelectorAll('.actions a'), a => a.textContent.trim() + ': ' + a.href);
      const copy = [title, summary, 'Stack: ' + stack, ...links].join('\n');
      try {
        await navigator.clipboard.writeText(copy);
        button.textContent = 'Copied';
        button.dataset.copied = '';
        status.textContent = title + ' details copied.';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          button.textContent = 'Copy details';
          delete button.dataset.copied;
        }, 1900);
      } catch {
        let field = card.querySelector('.copy-fallback');
        if (!field) {
          field = document.createElement('textarea');
          field.className = 'copy-fallback';
          field.readOnly = true;
          field.setAttribute('aria-label', title + ' details to copy');
          button.closest('.actions').after(field);
        }
        field.value = copy;
        field.focus();
        field.select();
        status.textContent = 'Details selected. Copy them using your device’s copy command.';
      }
    });
  });
})();
