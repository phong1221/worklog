/* ============================================
   MAIN.JS - Core Application Logic
   Sidebar, Navigation, Breadcrumb, Lightbox,
   Progress Bar, Code Copy, Visited Pages
   ============================================ */

(function() {
  'use strict';

  // ======== Utilities ========
  const ROOT = document.body.dataset.root || './';
  const PAGE_ID = document.body.dataset.page || '';

  function resolve(path) {
    return ROOT + path;
  }

  // ======== Reading Progress Bar ========
  function initProgressBar() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  // ======== Sidebar Render ========
  window.renderSidebar = function() {
    const container = document.getElementById('sidebar-nav');
    if (!container) return;
    const lang = window.getCurrentLang();

    function getTitle(node) {
      return lang === 'en' ? (node.titleEN || node.titleVI) : (node.titleVI || node.titleEN);
    }

    function isActive(node) { return node.id === PAGE_ID; }
    function isVisited(node) {
      try { return !!localStorage.getItem('visited_' + node.id); } catch(e) { return false; }
    }

    function hasActiveChild(node) {
      if (!node.children) return false;
      return node.children.some(c => c.id === PAGE_ID || hasActiveChild(c));
    }

    function renderItems(nodes, level) {
      const ul = document.createElement('ul');
      ul.className = 'nav-children' + (level === 0 ? ' open root-nav' : '');
      if (level === 0) ul.style.display = 'block';

      nodes.forEach((node, idx) => {
        const li = document.createElement('li');
        li.className = 'nav-item';

        if (node.children && node.children.length) {
          // Section with toggle
          const section = document.createElement('div');
          section.className = 'nav-section' + (hasActiveChild(node) ? ' has-active' : '');
          const isOpen = hasActiveChild(node) || (localStorage.getItem('open_' + node.id) === '1');
          if (isOpen) section.classList.add('open');

          section.innerHTML = `
            ${node.icon ? `<span class="nav-icon">${node.icon}</span>` : ''}
            ${level === 0 ? `<span class="nav-num">${node.titleVI.split('.')[0]}.</span>` : ''}
            <a href="${resolve(node.path)}" class="nav-section-link">${getTitle(node)}</a>
            <span class="nav-toggle-icon">▶</span>
          `;
          // Make the title link navigate
          section.querySelector('.nav-section-link').addEventListener('click', (e) => {
            e.stopPropagation();
          });
          section.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') return;
            section.classList.toggle('open');
            const children = li.querySelector('.nav-children');
            if (children) {
              children.classList.toggle('open');
              localStorage.setItem('open_' + node.id, children.classList.contains('open') ? '1' : '0');
            }
          });

          li.appendChild(section);
          const childList = renderItems(node.children, level + 1);
          if (isOpen) childList.classList.add('open');
          li.appendChild(childList);
        } else {
          // Leaf link
          const a = document.createElement('a');
          a.className = 'nav-link';
          a.href = resolve(node.path);
          if (isActive(node)) a.classList.add('active');
          if (isVisited(node) && !isActive(node)) a.classList.add('visited');

          a.innerHTML = `
            ${node.icon ? `<span class="nav-icon">${node.icon}</span>` : ''}
            ${level === 0 ? `<span class="nav-num">${idx + 1}.</span>` : ''}
            <span>${getTitle(node)}</span>
          `;
          li.appendChild(a);
        }

        ul.appendChild(li);
      });

      return ul;
    }

    container.innerHTML = '';
    const nav = renderItems(window.SITE_NAV, 0);
    nav.style.listStyle = 'none';
    nav.style.padding = '0';
    container.appendChild(nav);
  };

  // ======== Sidebar Toggle ========
  function initSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const hamburger = document.getElementById('hamburger-btn');
    const mainArea = document.querySelector('.main-area');

    if (!sidebar || !hamburger) return;

    function isMobile() { return window.innerWidth < 768; }

    function openSidebar() {
      if (isMobile()) {
        sidebar.classList.add('mobile-open');
        if (overlay) overlay.classList.add('visible');
      } else {
        sidebar.classList.remove('collapsed');
        if (mainArea) mainArea.classList.remove('sidebar-hidden');
      }
    }

    function closeSidebar() {
      if (isMobile()) {
        sidebar.classList.remove('mobile-open');
        if (overlay) overlay.classList.remove('visible');
      } else {
        sidebar.classList.add('collapsed');
        if (mainArea) mainArea.classList.add('sidebar-hidden');
      }
    }

    let sidebarOpen = true;

    hamburger.addEventListener('click', () => {
      sidebarOpen = !sidebarOpen;
      if (sidebarOpen) openSidebar(); else closeSidebar();
    });

    if (overlay) {
      overlay.addEventListener('click', () => {
        sidebarOpen = false;
        closeSidebar();
      });
    }

    // On mobile, start closed
    if (isMobile()) {
      sidebarOpen = false;
    }
  }

  // ======== Breadcrumb ========
  function renderBreadcrumb() {
    const container = document.getElementById('breadcrumb');
    if (!container) return;
    const lang = window.getCurrentLang();

    function findPath(nodes, targetId, trail) {
      for (const node of nodes) {
        const newTrail = [...trail, node];
        if (node.id === targetId) return newTrail;
        if (node.children) {
          const found = findPath(node.children, targetId, newTrail);
          if (found) return found;
        }
      }
      return null;
    }

    const trail = findPath(window.SITE_NAV, PAGE_ID, []) || [];
    const homeNode = window.SITE_NAV[0];

    let html = `<a href="${resolve(homeNode.path)}">${lang === 'en' ? 'Home' : 'Trang chủ'}</a>`;

    trail.forEach((node, i) => {
      if (node.id === 'home') return;
      html += `<span class="sep">›</span>`;
      if (i < trail.length - 1) {
        const title = lang === 'en' ? (node.titleEN || node.titleVI) : (node.titleVI || node.titleEN);
        html += `<a href="${resolve(node.path)}">${title}</a>`;
      } else {
        const title = lang === 'en' ? (node.titleEN || node.titleVI) : (node.titleVI || node.titleEN);
        html += `<span class="current">${title}</span>`;
      }
    });

    container.innerHTML = html;
  }

  // ======== Prev / Next Navigation ========
  function renderBottomNav() {
    const container = document.getElementById('bottom-nav');
    if (!container) return;
    const lang = window.getCurrentLang();

    const pages = window.FLAT_PAGES;
    const idx = pages.findIndex(p => p.id === PAGE_ID);
    const prev = idx > 0 ? pages[idx - 1] : null;
    const next = idx < pages.length - 1 ? pages[idx + 1] : null;

    function getTitle(node) {
      return lang === 'en' ? (node.titleEN || node.titleVI) : (node.titleVI || node.titleEN);
    }

    let html = '';
    if (prev) {
      html += `<a href="${resolve(prev.path)}" class="nav-prev">
        <span class="nav-arrow">←</span>
        <div class="nav-info">
          <div class="nav-label">${lang === 'en' ? 'Previous' : 'Trang trước'}</div>
          <div class="nav-title">${getTitle(prev)}</div>
        </div>
      </a>`;
    } else {
      html += '<div class="bottom-nav-placeholder"></div>';
    }

    if (next) {
      html += `<a href="${resolve(next.path)}" class="nav-next">
        <div class="nav-info" style="text-align:right">
          <div class="nav-label">${lang === 'en' ? 'Next' : 'Trang tiếp theo'}</div>
          <div class="nav-title">${getTitle(next)}</div>
        </div>
        <span class="nav-arrow">→</span>
      </a>`;
    }

    container.innerHTML = html;
  }

  // ======== Mark Visited ========
  function markVisited() {
    if (!PAGE_ID) return;
    try { localStorage.setItem('visited_' + PAGE_ID, '1'); } catch(e) {}
  }

  // ======== Language Toggle ========
  function initLangToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.setLang(btn.dataset.lang);
        renderBreadcrumb();
        renderBottomNav();
      });
    });
    // Set active state
    const lang = window.getCurrentLang();
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  // ======== Code Copy Buttons ========
  function initCodeBlocks() {
    document.querySelectorAll('pre code').forEach(codeEl => {
      const pre = codeEl.closest('pre');
      if (!pre || pre.closest('.code-wrapper')) return;

      // Detect language
      const lang = [...(codeEl.classList)].find(c => c.startsWith('language-'));
      const langName = lang ? lang.replace('language-', '') : 'code';

      const wrapper = document.createElement('div');
      wrapper.className = 'code-wrapper';

      const header = document.createElement('div');
      header.className = 'code-header';
      header.innerHTML = `
        <span class="code-lang">${langName}</span>
        <button class="copy-btn" title="Copy code">
          <span>📋</span> Copy
        </button>
      `;

      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);

      header.querySelector('.copy-btn').addEventListener('click', function() {
        const text = codeEl.innerText;
        navigator.clipboard.writeText(text).then(() => {
          this.innerHTML = '<span>✅</span> Copied!';
          this.classList.add('copied');
          setTimeout(() => {
            this.innerHTML = '<span>📋</span> Copy';
            this.classList.remove('copied');
          }, 2000);
        }).catch(() => {
          // Fallback
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          this.innerHTML = '<span>✅</span> Copied!';
          this.classList.add('copied');
          setTimeout(() => {
            this.innerHTML = '<span>📋</span> Copy';
            this.classList.remove('copied');
          }, 2000);
        });
      });
    });

    // Wrap tables
    document.querySelectorAll('.content-area table:not(.table-wrapper table)').forEach(table => {
      if (!table.closest('.table-wrapper')) {
        const wrapper = document.createElement('div');
        wrapper.className = 'table-wrapper';
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
      }
    });
  }

  // ======== Image Lightbox ========
  function initLightbox() {
    const overlay = document.getElementById('lightbox-overlay');
    if (!overlay) return;
    const img = overlay.querySelector('img');

    document.querySelectorAll('.content-area img, img.lightbox-trigger, figure img').forEach(el => {
      el.classList.add('lightbox-trigger');
      el.addEventListener('click', () => {
        img.src = el.src;
        img.alt = el.alt;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    overlay.addEventListener('click', (e) => {
      if (e.target !== img) closeLightbox();
    });
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

    function closeLightbox() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // ======== Smooth Scroll for Anchors ========
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ======== Skill bars animation ========
  function initSkillBars() {
    const bars = document.querySelectorAll('.skill-fill');
    if (!bars.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
        }
      });
    }, { threshold: 0.5 });
    bars.forEach(bar => {
      const width = bar.style.width;
      bar.style.width = '0%';
      bar.dataset.width = width;
      observer.observe(bar);
    });
  }

  // ======== Init ========
  document.addEventListener('DOMContentLoaded', () => {
    // Apply language
    document.documentElement.lang = window.getCurrentLang() === 'en' ? 'en' : 'vi';
    window.applyTranslations();

    // Render sidebar
    window.renderSidebar();

    // Init components
    initProgressBar();
    initSidebar();
    renderBreadcrumb();
    renderBottomNav();
    markVisited();
    initLangToggle();
    initCodeBlocks();
    initLightbox();
    initSmoothScroll();
    initSkillBars();

    // Highlight.js
    if (typeof hljs !== 'undefined') {
      hljs.highlightAll();
      // Re-wrap after highlighting
      setTimeout(initCodeBlocks, 100);
    }
  });

})();
