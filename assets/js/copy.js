(function () {
  const triggers = document.querySelectorAll('.copy-trigger');
  if (!triggers.length) {
    return;
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', async () => {
      const targetId = trigger.getAttribute('data-copy-target');
      if (!targetId) {
        return;
      }

      const target = document.getElementById(targetId);
      if (!target) {
        return;
      }

      const value = (target.dataset.copyValue || target.textContent || '').trim();
      if (!value) {
        showFeedback(targetId, false);
        return;
      }

      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(value);
          copied = true;
        } catch (error) {
          copied = fallbackCopy(value);
        }
      } else {
        copied = fallbackCopy(value);
      }

      showFeedback(targetId, copied);
      trigger.blur();
    });
  });

  function fallbackCopy(text) {
    try {
      const tempTextArea = document.createElement('textarea');
      tempTextArea.value = text;
      tempTextArea.setAttribute('readonly', '');
      tempTextArea.style.position = 'absolute';
      tempTextArea.style.left = '-9999px';
      document.body.appendChild(tempTextArea);
      tempTextArea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(tempTextArea);
      return succeeded;
    } catch (error) {
      return false;
    }
  }

  function showFeedback(targetId, success) {
    const feedback = document.querySelector(`[data-feedback-for="${targetId}"]`);
    if (!feedback) {
      return;
    }

    const copiedText = (window.SiteI18n && window.SiteI18n.t('contact.copied')) || 'Copied to clipboard!';
    const unavailableText = (window.SiteI18n && window.SiteI18n.t('contact.copyUnavailable')) || 'Copy is not available on this browser';
    feedback.textContent = success ? copiedText : unavailableText;
    feedback.classList.add('is-visible');
    setTimeout(() => {
      feedback.classList.remove('is-visible');
      feedback.textContent = '';
    }, 2000);
  }
})();