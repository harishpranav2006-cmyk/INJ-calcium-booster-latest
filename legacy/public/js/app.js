/**
 * Centralized Site Configuration & Reusable Layout Renderer
 * Keeps Header design/nav/colours/alignment unchanged and updates clean URLs + corporate footer tagline.
 */
window.INJ_CONFIG = {
  brand: {
    productName: "INJ CALCIUM BOOSTER",
    parentCompany: "INJ EXPORTS",
    parentSubtitle: "GLOBAL BUSINESS & DEVELOPMENT GROUP",
    tagline: "Global Quality. Global Trust.",
    motto: "Creating Opportunities. Growing Together.",
    logoPath: "/assets/inj-exports-logo.webp"
  },
  product: {
    id: "inj-calcium-booster-250g",
    name: "INJ Calcium Booster",
    displayTitle: "INJ CALCIUM BOOSTER",
    subtitle: "Natural nutritional supplement",
    formula: "Calcium + D3 + K2 + Mg + Minerals",
    netWeight: "250 gm",
    price: 499,
    currency: "₹",
    image: "/assets/inj-product.webp",
    prepImage: "/assets/preparation-nutrition.webp",
    benefitsImage: "/assets/nutrition-facts.webp",
    freeShippingThreshold: 998
  },
  contact: {
    phoneDisplay: "+91 XXXXX XXXXX",
    phoneHref: "#contact-phone-pending",
    emailDisplay: "academykingspark@gmail.com",
    emailAddress: "academykingspark@gmail.com",
    whatsappDisplay: "+91 XXXXX XXXXX",
    whatsappNumber: "",
    addressShort: "1st Floor, Guna Topview Complex, M.C. Road, Sathiyamangalam Village & Post, Anaicut Block, Vellore, Tamil Nadu – 632114.",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1st+Floor,+Guna+Topview+Complex,+M.C.+Road,+Sathiyamangalam,+Anaicut+Block,+Vellore,+Tamil+Nadu+632114"
  },
  navLinks: [
    { label: "Home", href: "#home", key: "home" },
    { label: "Our Divisions", href: "#divisions", key: "divisions" },
    { label: "About Us", href: "#about", key: "about" },
    { label: "Gallery", href: "#gallery", key: "gallery" },
    { label: "Contact Us", href: "#contact", key: "contact" }
  ]
};

(function initLayoutAndMotion() {
  const activeKey = document.body.dataset.page || "home";
  const cfg = window.INJ_CONFIG;

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;

    const navHtml = cfg.navLinks
      .map(
        (item) =>
          `<a class="nav-link ${item.key === activeKey ? "is-active" : ""}" href="${item.href}">${item.label}</a>`
      )
      .join("");

    const mobileNavHtml = cfg.navLinks
      .map(
        (item) =>
          `<a class="nav-link ${item.key === activeKey ? "is-active" : ""}" href="${item.href}">${item.label}</a>`
      )
      .join("");

    mount.innerHTML = `
      <div class="page-loader" aria-hidden="true"></div>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="#home" class="brand-link" aria-label="INJ EXPORTS Home">
            <img src="${cfg.brand.logoPath}" alt="INJ EXPORTS Logo" class="brand-logo" />
            <div class="brand-text">
              <span class="brand-title">INJ EXPORTS</span>
              <span class="brand-sub">INJ CALCIUM BOOSTER</span>
            </div>
          </a>

          <nav class="main-nav" aria-label="Primary Navigation">
            ${navHtml}
          </nav>

          <div class="header-actions">
            <button type="button" class="btn-cart-icon" id="header-cart-btn" aria-label="Open shopping cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span class="cart-badge" id="header-cart-count">0</span>
            </button>
            <a href="/customer-login" class="btn-login-customer">Customer Login</a>
            <a href="/admin-login" class="btn-login-admin">Admin Login</a>
            <button type="button" class="mobile-toggle" id="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
        <div class="mobile-drawer" id="mobile-drawer">
          <nav class="mobile-nav-list" aria-label="Mobile Navigation">
            ${mobileNavHtml}
          </nav>
          <div class="mobile-auth-row">
            <a href="/customer-login" class="btn-login-customer" style="justify-content:center;">Customer Login</a>
            <a href="/admin-login" class="btn-login-admin" style="justify-content:center;">Admin Login</a>
          </div>
        </div>
      </header>
    `;

    const header = document.getElementById("site-header");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 12) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    });

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileDrawer.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
    }

    const cartBtn = document.getElementById("header-cart-btn");
    if (cartBtn) {
      cartBtn.addEventListener("click", () => {
        if (window.INJ_CART) window.INJ_CART.open();
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const year = new Date().getFullYear();
    const phoneLink = cfg.contact.phoneDisplay.includes("X")
      ? `/contact#contact-info`
      : `tel:${cfg.contact.phoneDisplay.replace(/\s+/g, "")}`;
    const emailLink = cfg.contact.emailAddress
      ? `mailto:${cfg.contact.emailAddress}`
      : `/contact#contact-info`;
    const waLink = cfg.contact.whatsappNumber
      ? `https://wa.me/${cfg.contact.whatsappNumber}`
      : `/contact#contact-info`;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="footer-brand-row">
                <img src="${cfg.brand.logoPath}" alt="INJ EXPORTS Logo" class="footer-logo" />
                <div>
                  <div style="font-weight:900;font-size:1.1rem;letter-spacing:0.04em;">INJ EXPORTS</div>
                  <div style="font-size:0.74rem;color:var(--light-green);font-weight:700;">Global Quality, Global Trust</div>
                </div>
              </div>
              <p style="margin:0 0 12px;color:var(--light-green);font-weight:700;">${cfg.brand.motto}</p>
              <p style="margin:0;font-size:0.9rem;color:var(--text-on-dark-muted);line-height:1.6;">
                1st Floor, Guna Topview Complex,<br/>
                M.C. Road, Sathiyamangalam Village &amp; Post,<br/>
                Anaicut Block, Vellore,<br/>
                Tamil Nadu – 632114.
              </p>
            </div>

            <div class="footer-col">
              <h3>Quick Links</h3>
              <ul class="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#divisions">Our Divisions</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Our Divisions</h3>
              <ul class="footer-links">
                <li><a href="/divisions/calcium-booster">INJ Calcium Booster</a></li>
                <li><a href="/divisions/apparels">INJ Apparels</a></li>
                <li><a href="/divisions/education">INJ Education</a></li>
                <li><a href="/divisions/leadership">INJ Leadership</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Connect With Us</h3>
              <ul class="footer-links">
                <li><a href="${phoneLink}">Phone: ${cfg.contact.phoneDisplay}</a></li>
                <li><a href="${emailLink}">Email: ${cfg.contact.emailDisplay}</a></li>
                <li><a href="${waLink}" ${cfg.contact.whatsappNumber ? 'target="_blank" rel="noopener"' : ''}>WhatsApp: ${cfg.contact.whatsappDisplay}</a></li>
                <li><a href="${cfg.contact.mapUrl}" target="_blank" rel="noopener">View Office Location on Map</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <div class="footer-taglines">
              <strong>INJ EXPORTS – Global Quality, Global Trust.</strong> &nbsp;|&nbsp; ${cfg.brand.motto}
            </div>
            <div>&copy; ${year} INJ EXPORTS. All rights reserved.</div>
          </div>
        </div>
      </footer>
    `;
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;
    const animateCount = (el) => {
      const target = Number(el.dataset.counter || 0);
      const suffix = el.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = val + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCount(e.target);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animateCount);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initScrollReveal();
    initCounters();
  });
})();
