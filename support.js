(() => {
  const byId = (name) => document.getElementById(name);
  const isSuggestion = new URLSearchParams(window.location.search).get('type') === 'suggestion';
  const title = isSuggestion ? 'Send a suggestion' : 'Report a problem';
  const subject = isSuggestion ? 'echo. — Suggestion' : 'echo. — Problem report';
  const address = byId('support-address').textContent.trim();
  const message = byId('support-message');
  const status = byId('support-status');
  const fallback = byId('support-fallback');
  const copyText = byId('support-copy-text');

  document.title = title + ' — echo. extension';
  byId('support-title').textContent = title;
  byId(isSuggestion ? 'support-suggestion' : 'support-problem').setAttribute('aria-current', 'page');
  if (isSuggestion) {
    byId('support-prompt').textContent = 'What would you like the extension to do? Tell us where you’d use it.';
    byId('support-example').textContent = '“I’d like to sort my saved discussions by the site they came from.”';
  }
  byId('support-tools').hidden = false;

  byId('support-gmail').addEventListener('click', () => {
    const compose = new URL('https://mail.google.com/mail/');
    compose.search = new URLSearchParams({
      view: 'cm', fs: '1', to: address, su: subject, body: message.value.trim()
    }).toString();
    window.open(compose.href, '_blank', 'noopener,noreferrer');
  });

  byId('support-outlook').addEventListener('click', () => {
    const compose = new URL('https://outlook.live.com/mail/0/deeplink/compose');
    compose.search = new URLSearchParams({
      to: address, subject, body: message.value.trim()
    }).toString();
    window.open(compose.href, '_blank', 'noopener,noreferrer');
  });

  async function copy(value, confirmation) {
    try {
      await navigator.clipboard.writeText(value);
      fallback.hidden = true;
      copyText.value = '';
      status.textContent = confirmation;
    } catch {
      copyText.value = value;
      fallback.hidden = false;
      status.textContent = 'Select and copy the text below.';
      copyText.focus();
      copyText.select();
    }
  }

  byId('support-copy-address').addEventListener('click', () => {
    void copy(address, 'Email address copied.');
  });

  byId('support-copy-details').addEventListener('click', () => {
    const details = `To: ${address}\nSubject: ${subject}\n\n${message.value.trim()}`;
    void copy(details.trimEnd(), 'Email details copied.');
  });
})();
