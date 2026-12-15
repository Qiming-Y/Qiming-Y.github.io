// Navigation is optional. Both languages contain the complete profile in HTML.
(() => {
  'use strict';
  const header = document.querySelector('header');
  const language = document.querySelector('.language');
  const alternate = language.getAttribute('href');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  let lastId;
  let scheduled = false;

  function updateLocation() {
    scheduled = false;
    const edge = header.offsetHeight + 52;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= edge) current = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      current = sections[sections.length - 1];
    }
    if (current.id === lastId) return;
    lastId = current.id;
    for (const link of links) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    language.href = alternate + (current.id === 'about' ? '' : '#' + current.id);
  }

  function scheduleUpdate() {
    if (!scheduled) requestAnimationFrame(updateLocation);
    scheduled = true;
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  updateLocation();

  const feedback = document.getElementById('feedback');
  const zh = document.documentElement.lang.startsWith('zh');
  if (!navigator.clipboard) return;
  document.querySelectorAll('.copy-email').forEach(button => {
    const address = button.previousElementSibling;
    button.hidden = false;
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent);
        button.classList.add('copied');
        feedback.textContent = (zh ? '已复制 ' : 'Copied ') + address.textContent;
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove('copied');
          feedback.textContent = '';
        }, 2200);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent = zh ? '已选中邮箱地址，请手动复制' : 'Email selected. Copy the address manually.';
      }
    });
  });
})();
