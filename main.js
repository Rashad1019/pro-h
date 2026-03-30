// ================================================
// FOR MISTER FRANK — Tab Navigation & UI Logic
// ================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- DOM References (declared first to avoid temporal dead zone) ----
  const tabBtns      = document.querySelectorAll('.tab-btn');
  const panels       = document.querySelectorAll('.article-panel');
  const hamburger    = document.getElementById('hamburger-btn');
  const mobileNav    = document.getElementById('mobile-nav');
  const crosslinkBtn = document.getElementById('crosslink-btn');

  // ---- Tab Switching ----
  function activateTab(tabId) {
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
      btn.setAttribute('aria-selected', btn.dataset.tab === tabId);
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === tabId);
    });
    if (mobileNav) mobileNav.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Default: open on Helium Crisis & AI
  activateTab('tab-article-2');

  // ---- Crosslink Button (Article 2 → Article 1) ----
  if (crosslinkBtn) {
    crosslinkBtn.addEventListener('click', () => {
      activateTab(crosslinkBtn.dataset.tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Hamburger (Mobile Nav) ----
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });
  }

  // ---- Scroll-reveal for article sections ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.article-body h2, .article-body h3, .article-body table').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

});
