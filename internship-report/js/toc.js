/* ============================================
   TOC.JS - Right Table of Contents
   Auto-generates from H2/H3, scroll spy
   ============================================ */

(function() {
  'use strict';

  function initTOC() {
    const toc = document.getElementById('toc-list');
    const tocPanel = document.querySelector('.right-toc');
    if (!toc) return;

    const content = document.querySelector('.content-area');
    if (!content) return;

    const headings = content.querySelectorAll('h2, h3');
    if (headings.length === 0) {
      if (tocPanel) tocPanel.style.display = 'none';
      return;
    }

    // Build TOC
    const fragment = document.createDocumentFragment();
    headings.forEach((h, i) => {
      // Ensure heading has id
      if (!h.id) {
        h.id = 'heading-' + i + '-' + h.textContent.trim().toLowerCase()
          .replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-').slice(0, 40);
      }

      const li = document.createElement('li');
      li.className = h.tagName === 'H3' ? 'toc-h3' : 'toc-h2';
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      li.appendChild(a);
      fragment.appendChild(li);
    });
    toc.innerHTML = '';
    toc.appendChild(fragment);

    // Scroll spy
    const tocLinks = toc.querySelectorAll('a');

    function updateActive() {
      const scrollY = window.scrollY + 100;
      let activeIdx = 0;
      headings.forEach((h, i) => {
        if (h.offsetTop <= scrollY) activeIdx = i;
      });
      tocLinks.forEach((a, i) => {
        a.classList.toggle('active', i === activeIdx);
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  // Update TOC title based on language
  function updateTOCTitle() {
    const title = document.querySelector('.toc-title');
    if (title) {
      title.setAttribute('data-i18n', 'toc.title');
      title.textContent = window.t('toc.title');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTOC();
    updateTOCTitle();
  });
})();
