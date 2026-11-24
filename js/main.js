/**
 * ====================================================================
 * ABASS SHABAN - MAIN PORTFOLIO CONTROLLER
 * ====================================================================
 * Coordinates:
 * - Boot loader & terminal initialization sequence
 * - Custom cyber cursor with reactive magnetic glow
 * - Typewriter effect for engineering roles
 * - Dynamic rendering of projects, skills, services & social links from config
 * - Category filtering for projects
 * - 3D card tilt & glare physics
 * - Smooth navigation & active scroll spy
 * - Mobile responsive drawer menu
 * - Back to top button with circular scroll progress indicator
 * - Project modal preview
 * ====================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.PORTFOLIO_CONFIG || {};

  // 1. Terminal / Preloader Animation
  initPreloader();

  // 2. Custom Cyber Cursor (Desktop only)
  initCustomCursor();

  // 3. Navigation & Mobile Menu
  initNavigation();

  // 4. Hero Section Typewriter & Particles
  initTypewriter();

  // 5. Dynamic Rendering from config.js
  renderSocialLinks();
  renderExpertiseCards();
  renderSkills();
  renderProjects();
  renderServices();
  renderTimeline();
  updateDynamicYear();

  // 6. Interactive 3D Card Tilt
  initCardTilt();

  // 7. Scroll Reveal & Scroll Spy
  initScrollSpyAndAnimations();

  // 8. Back to Top Button
  initBackToTop();

  // 9. Project Modal
  initProjectModal();
});

/**
 * ====================================================================
 * 1. PRELOADER & BOOT SEQUENCE
 * ====================================================================
 */
function initPreloader() {
  const preloader = document.getElementById("cyber-preloader");
  const progressText = document.getElementById("loader-progress");
  const progressBar = document.getElementById("loader-progress-bar");
  const bootStatus = document.getElementById("loader-status-text");

  if (!preloader) return;

  const bootMessages = [
    "INITIALIZING SECURE PROTOCOLS...",
    "CONNECTING TO NEURAL NETWORKS...",
    "CALIBRATING 3D SHADERS & PARTICLES...",
    "LOADING CYBERTECH INTERFACE...",
    "SYSTEM SECURE. ACCESS GRANTED."
  ];

  let currentPercent = 0;
  let messageIndex = 0;

  const interval = setInterval(() => {
    currentPercent += Math.floor(Math.random() * 8) + 4;
    if (currentPercent > 100) currentPercent = 100;

    if (progressText) progressText.textContent = `${currentPercent}%`;
    if (progressBar) progressBar.style.width = `${currentPercent}%`;

    // Rotate status messages at milestones
    const targetMsgIndex = Math.min(
      Math.floor((currentPercent / 100) * bootMessages.length),
      bootMessages.length - 1
    );
    if (targetMsgIndex !== messageIndex && bootStatus) {
      messageIndex = targetMsgIndex;
      bootStatus.textContent = bootMessages[messageIndex];
    }

    if (currentPercent >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add("loaded");
        document.body.classList.remove("no-scroll");
        triggerHeroEnterAnimations();
      }, 350);
    }
  }, 35);
}

function triggerHeroEnterAnimations() {
  // GSAP animations for hero entrance if GSAP is available
  if (typeof gsap !== "undefined") {
    gsap.from(".hero-badge", { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" });
    gsap.from(".hero-title", { y: 30, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
    gsap.from(".hero-typewriter-wrapper", { y: 20, opacity: 0, duration: 0.8, delay: 0.4, ease: "power3.out" });
    gsap.from(".hero-intro", { y: 20, opacity: 0, duration: 0.8, delay: 0.6, ease: "power3.out" });
    gsap.from(".hero-cta-group", { y: 20, opacity: 0, duration: 0.8, delay: 0.8, ease: "power3.out" });
    gsap.from(".hero-avatar-wrapper", { scale: 0.9, opacity: 0, duration: 1, delay: 0.5, ease: "power3.out" });
  }
}

/**
 * ====================================================================
 * 2. CUSTOM CYBER CURSOR (Desktop Only)
 * ====================================================================
 */
function initCustomCursor() {
  // Check if pointer is fine (mouse) and not touch
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  if (!cursorDot || !cursorRing) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener(
    "mousemove",
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    },
    { passive: true }
  );

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;

    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  // Hover states on interactive targets
  const interactiveSelectors = 'a, button, input, textarea, .glass-card, .skill-badge, .project-card, .filter-btn, [role="button"]';

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursorRing.classList.add("cursor-hover");
      cursorDot.classList.add("cursor-hover");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(interactiveSelectors)) {
      cursorRing.classList.remove("cursor-hover");
      cursorDot.classList.remove("cursor-hover");
    }
  });

  document.addEventListener("mousedown", () => {
    cursorRing.classList.add("cursor-active");
  });

  document.addEventListener("mouseup", () => {
    cursorRing.classList.remove("cursor-active");
  });
}

/**
 * ====================================================================
 * 3. NAVIGATION & MOBILE DRAWER
 * ====================================================================
 */
function initNavigation() {
  const navbar = document.getElementById("main-nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.getElementById("nav-links-container");
  const navLinks = document.querySelectorAll(".nav-link");

  // Sticky transparent glass effect on scroll
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 40) {
        navbar.classList.add("nav-scrolled");
      } else {
        navbar.classList.remove("nav-scrolled");
      }
    },
    { passive: true }
  );

  // Mobile menu toggle
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("nav-open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen);
      document.body.classList.toggle("no-scroll", isOpen);
    });

    // Close when clicking nav link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("nav-open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      });
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (
        navLinksContainer.classList.contains("nav-open") &&
        !navLinksContainer.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navLinksContainer.classList.remove("nav-open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      }
    });
  }

  // Smooth scroll with offset for sticky navbar
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId.startsWith("#project-")) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight + 2;

        window.scrollTo({
          top: targetPos,
          behavior: "smooth"
        });
      }
    });
  });
}

/**
 * ====================================================================
 * 4. TYPEWRITER EFFECT
 * ====================================================================
 */
function initTypewriter() {
  const typewriterEl = document.getElementById("typewriter-text");
  if (!typewriterEl) return;

  const roles = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.personal && window.PORTFOLIO_CONFIG.personal.roles) || [
    "Software Engineer",
    "Cybersecurity Enthusiast",
    "Machine Learning Practitioner",
    "Web Developer"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 40;
  const pauseTime = 1800;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typewriterEl.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      typewriterEl.textContent = currentRole.substring(0, charIndex);
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/**
 * ====================================================================
 * 5. DYNAMIC DATA RENDERING (FROM config.js)
 * ====================================================================
 */

// Generate WhatsApp Link
function getWhatsAppUrl(waConfig) {
  if (!waConfig) return "#";
  if (waConfig.channelUrl) return waConfig.channelUrl;
  if (waConfig.url) return waConfig.url;
  const digits = waConfig.phoneNumberDigits || "1234567890";
  const message = encodeURIComponent(waConfig.defaultMessage || "Hello Abass, I would like to connect!");
  return `https://wa.me/${digits}?text=${message}`;
}

// Render Social Links across the page
function renderSocialLinks() {
  const config = window.PORTFOLIO_CONFIG || {};
  const social = config.social || {};

  const waUrl = getWhatsAppUrl(social.whatsapp);
  const emailUrl = social.email || "mailto:abassshaban9@gmail.com";

  // Dedicated Social Connect Grid
  const socialGrid = document.getElementById("social-connect-grid");
  if (socialGrid) {
    const socialPlatforms = [
      {
        name: "WhatsApp Channel",
        icon: "fa-brands fa-whatsapp",
        color: "#25D366",
        url: waUrl,
        desc: "Official Tech Community & Updates",
        isConfigured: true,
        badge: "Join Channel"
      },
      {
        name: "LinkedIn",
        icon: "fa-brands fa-linkedin-in",
        color: "#0a66c2",
        url: social.linkedin || "#",
        desc: "Abass Shaban on LinkedIn",
        badge: "Connect"
      },
      {
        name: "GitHub",
        icon: "fa-brands fa-github",
        color: "#e6e6fa",
        url: social.github || "#",
        desc: "@Abass-Shaban",
        badge: "Follow Code"
      },
      {
        name: "X (Twitter)",
        icon: "fa-brands fa-x-twitter",
        color: "#ffffff",
        url: social.twitter || "#",
        desc: "@AbassShaban_25",
        badge: "Follow"
      },
      {
        name: "Instagram",
        icon: "fa-brands fa-instagram",
        color: "#E1306C",
        url: social.instagram || "#",
        desc: "@shaba_abass",
        badge: "Follow"
      },
      {
        name: "Facebook",
        icon: "fa-brands fa-facebook-f",
        color: "#1877F2",
        url: social.facebook || "#",
        desc: "Community & Tech Connections",
        badge: "Connect"
      },
      {
        name: "Email",
        icon: "fa-solid fa-envelope",
        color: "#9d4edd",
        url: emailUrl,
        desc: "abassshaban9@gmail.com",
        badge: "Direct Mail"
      }
    ];

    socialGrid.innerHTML = socialPlatforms
      .map(
        (item) => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="social-channel-card glass-card" data-platform="${item.name.toLowerCase()}">
          <div class="social-card-inner">
            <div class="social-icon-box" style="--accent-color: ${item.color}">
              <i class="${item.icon}"></i>
            </div>
            <div class="social-card-info">
              <div class="social-card-header">
                <h4 class="social-title">${item.name}</h4>
                <span class="social-badge">${item.badge}</span>
              </div>
              <p class="social-desc">${item.desc}</p>
            </div>
            <div class="social-arrow">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </div>
          </div>
        </a>
      `
      )
      .join("");
  }

  // Footer Social Icon Links
  const footerSocials = document.getElementById("footer-social-icons");
  if (footerSocials) {
    footerSocials.innerHTML = `
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="social-round-btn" title="WhatsApp Channel" aria-label="WhatsApp Channel"><i class="fa-brands fa-whatsapp"></i></a>
      <a href="${social.linkedin || "#"}" target="_blank" rel="noopener noreferrer" class="social-round-btn" title="LinkedIn" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
      <a href="${social.github || "#"}" target="_blank" rel="noopener noreferrer" class="social-round-btn" title="GitHub" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
      <a href="${social.twitter || "#"}" target="_blank" rel="noopener noreferrer" class="social-round-btn" title="X (Twitter)" aria-label="X (Twitter)"><i class="fa-brands fa-x-twitter"></i></a>
      <a href="${social.instagram || "#"}" target="_blank" rel="noopener noreferrer" class="social-round-btn" title="Instagram" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
      <a href="${social.facebook || "#"}" target="_blank" rel="noopener noreferrer" class="social-round-btn" title="Facebook" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
      <a href="${emailUrl}" class="social-round-btn" title="Email Abass" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
    `;
  }
}

// Render 3 Pillars of Expertise
function renderExpertiseCards() {
  const container = document.getElementById("expertise-cards-grid");
  const expertise = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.expertise) || [];
  if (!container || expertise.length === 0) return;

  container.innerHTML = expertise
    .map(
      (item) => `
      <div class="glass-card expertise-card" data-tilt>
        <div class="card-glow-overlay"></div>
        <div class="expertise-header">
          <div class="expertise-icon-wrapper">
            <i class="${item.icon}"></i>
          </div>
          <span class="cyber-chip">${item.badge}</span>
        </div>
        <h3 class="expertise-title">${item.title}</h3>
        <p class="expertise-desc">${item.description}</p>
        <ul class="expertise-points">
          ${item.points
            .map(
              (pt) => `
            <li>
              <i class="fa-solid fa-check cyber-bullet"></i>
              <span>${pt}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

// Render Skills Categories
function renderSkills() {
  const container = document.getElementById("skills-categories-grid");
  const categories = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.skills && window.PORTFOLIO_CONFIG.skills.categories) || [];
  if (!container || categories.length === 0) return;

  container.innerHTML = categories
    .map(
      (cat) => `
      <div class="glass-card skill-category-card">
        <div class="category-header">
          <div class="cat-icon-box">
            <i class="${cat.icon}"></i>
          </div>
          <div>
            <h3 class="cat-title">${cat.title}</h3>
            <p class="cat-subtitle">${cat.description}</p>
          </div>
        </div>

        <div class="skills-badges-wrapper">
          ${cat.skillsList
            .map(
              (skill) => `
            <div class="skill-badge" tabindex="0">
              <span class="skill-icon"><i class="${skill.icon}"></i></span>
              <span class="skill-name">${skill.name}</span>
              <span class="skill-level-tag">${skill.level}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

// Render Projects Showcase
function renderProjects(filter = "all") {
  const container = document.getElementById("projects-grid");
  const allProjects = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.projects) || [];
  if (!container) return;

  const filtered =
    filter === "all" ? allProjects : allProjects.filter((p) => p.category === filter);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-filter-state">No projects found in this category yet.</div>`;
    return;
  }

  container.innerHTML = filtered
    .map((project) => {
      // SVG Cyber Graphic Placeholder based on category
      const svgGraphic = getProjectGraphic(project.imageType, project.title);

      return `
        <article class="glass-card project-card" data-category="${project.category}" data-tilt>
          <div class="project-media open-modal-trigger" data-project-id="${project.id}" role="button" tabindex="0" title="Click to preview project architecture">
            ${svgGraphic}
            <div class="project-media-overlay">
              <span class="cyber-chip category-badge">${project.categoryLabel}</span>
              ${project.isSample ? '<span class="cyber-chip sample-badge" title="Easily editable in js/config.js">Sample Project</span>' : '<span class="cyber-chip" style="background: rgba(16, 185, 129, 0.25); border-color: #10b981; color: #6ee7b7;"><i class="fa-solid fa-code-commit"></i> Active Repo</span>'}
            </div>
          </div>

          <div class="project-body">
            <h3 class="project-title open-modal-trigger" data-project-id="${project.id}" role="button" tabindex="0" title="Click to preview project architecture">${project.title}</h3>
            <p class="project-desc">${project.description}</p>

            <div class="project-tech-tags">
              ${project.technologies
                .map((tech) => `<span class="tech-pill">${tech}</span>`)
                .join("")}
            </div>

            <div class="project-actions">
              <a href="${project.liveUrl || project.githubUrl}" class="cyber-btn cyber-btn-primary cyber-btn-sm view-project-btn" target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> View Project
              </a>
              <a href="${project.githubUrl}" class="cyber-btn cyber-btn-outline cyber-btn-sm project-github-btn" target="_blank" rel="noopener noreferrer" data-is-sample="${project.isSample}">
                <i class="fa-brands fa-github"></i> GitHub
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Re-attach Tilt & View buttons
  initCardTilt();
  setupProjectButtons();
}

// Generate Cyber SVG Graphic for project cards
function getProjectGraphic(type, title) {
  let icon = "fa-laptop-code";
  let gradientId = "grad-purple";
  let secondaryIcon = "fa-shield-halved";

  if (type === "cyber") {
    icon = "fa-shield-halved";
    secondaryIcon = "fa-terminal";
    gradientId = "grad-cyber";
  } else if (type === "ml") {
    icon = "fa-brain";
    secondaryIcon = "fa-chart-network";
    gradientId = "grad-ml";
  }

  return `
    <div class="project-svg-container" style="background: linear-gradient(145deg, #0d0818, #180f2c); position:relative; overflow:hidden; aspect-ratio: 16/9; display:flex; align-items:center; justify-content:center;">
      <svg width="100%" height="100%" viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:absolute; inset:0; opacity:0.35;">
        <defs>
          <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4b0082" />
            <stop offset="50%" stop-color="#8a2be2" />
            <stop offset="100%" stop-color="#9d4edd" />
          </linearGradient>
          <pattern id="grid-pattern-${type}" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(230, 230, 250, 0.08)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-${type})" />
        <circle cx="200" cy="112" r="70" stroke="url(#${gradientId})" stroke-width="1.5" stroke-dasharray="4 4" />
        <circle cx="200" cy="112" r="95" stroke="rgba(157, 78, 221, 0.2)" stroke-width="1" />
        <path d="M 50 112 H 350" stroke="rgba(138, 43, 226, 0.15)" stroke-width="1"/>
        <path d="M 200 20 V 205" stroke="rgba(138, 43, 226, 0.15)" stroke-width="1"/>
      </svg>
      <div class="project-graphic-icon-box">
        <i class="fa-solid ${icon}"></i>
      </div>
    </div>
  `;
}

// Project category filter tabs
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.getAttribute("data-filter");
    renderProjects(category);
  });
});

// Render Services
function renderServices() {
  const container = document.getElementById("services-grid");
  const services = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.services) || [];
  if (!container || services.length === 0) return;

  container.innerHTML = services
    .map(
      (srv) => `
      <div class="glass-card service-card" data-tilt>
        <div class="service-glow-edge"></div>
        <div class="service-icon-box">
          <i class="${srv.icon}"></i>
        </div>
        <h3 class="service-title">${srv.title}</h3>
        <p class="service-desc">${srv.description}</p>
        <ul class="service-features-list">
          ${srv.features
            .map(
              (f) => `
            <li>
              <i class="fa-solid fa-angle-right cyber-arrow"></i>
              <span>${f}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

// Render Timeline
function renderTimeline() {
  const container = document.getElementById("timeline-entries-container");
  const exp = window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.experience;
  if (!container || !exp || !exp.timeline) return;

  container.innerHTML = exp.timeline
    .map(
      (entry, idx) => `
      <div class="timeline-item">
        <div class="timeline-marker">
          <div class="marker-dot"></div>
          <div class="marker-line"></div>
        </div>
        <div class="timeline-content glass-card">
          <div class="timeline-meta">
            <span class="cyber-chip period-chip">${entry.period}</span>
            <span class="timeline-scope">${entry.scope}</span>
          </div>
          <h3 class="timeline-role">${entry.role}</h3>
          <p class="timeline-desc">${entry.description}</p>
          <ul class="timeline-highlights">
            ${entry.highlights
              .map(
                (h) => `
              <li>
                <i class="fa-solid fa-circle-check cyber-bullet"></i>
                <span>${h}</span>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      </div>
    `
    )
    .join("");
}

// Update Year in Footer
function updateDynamicYear() {
  const yearEl = document.getElementById("dynamic-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * ====================================================================
 * 6. 3D CARD TILT INTERACTION
 * ====================================================================
 */
function initCardTilt() {
  // Check if touch device
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const tiltCards = document.querySelectorAll("[data-tilt]");

  tiltCards.forEach((card) => {
    // Avoid double attaching
    if (card._tiltAttached) return;
    card._tiltAttached = true;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

      // Dynamic sheen reflection
      const sheenX = (x / rect.width) * 100;
      const sheenY = (y / rect.height) * 100;
      card.style.setProperty("--sheen-x", `${sheenX}%`);
      card.style.setProperty("--sheen-y", `${sheenY}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      card.style.transition = "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)";
    });

    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.1s ease-out";
    });
  });
}

/**
 * ====================================================================
 * 7. SCROLL SPY & REVEAL ANIMATIONS
 * ====================================================================
 */
function initScrollSpyAndAnimations() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    const scrollPos = window.scrollY + 160;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll reveal with IntersectionObserver
  if ("IntersectionObserver" in window) {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  }
}

/**
 * ====================================================================
 * 8. BACK TO TOP BUTTON WITH SCROLL PROGRESS
 * ====================================================================
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  const progressPath = document.querySelector(".progress-ring__circle");

  if (!backToTopBtn) return;

  const pathLength = 2 * Math.PI * 22; // r=22 -> ~138.2
  if (progressPath) {
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = `${pathLength}`;
  }

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;

      if (scrollTop > 350) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }

      if (progressPath) {
        const offset = pathLength - scrollPercent * pathLength;
        progressPath.style.strokeDashoffset = `${offset}`;
      }
    },
    { passive: true }
  );

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/**
 * ====================================================================
 * 9. PROJECT PREVIEW MODAL
 * ====================================================================
 */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close-btn");

  if (!modal) return;

  function closeModal() {
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

function setupProjectButtons() {
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-project-title");
  const modalDesc = document.getElementById("modal-project-desc");
  const modalTech = document.getElementById("modal-project-tech");
  const modalGithubLink = document.getElementById("modal-github-link");
  const modalNotice = document.getElementById("modal-sample-notice");

  const modalTriggers = document.querySelectorAll(".open-modal-trigger");
  const allProjects = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.projects) || [];

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const pId = trigger.getAttribute("data-project-id");
      const project = allProjects.find((p) => p.id === pId);
      if (!project || !modal) return;

      if (modalTitle) modalTitle.textContent = project.title;
      if (modalDesc) modalDesc.textContent = project.description;

      if (modalTech) {
        modalTech.innerHTML = project.technologies
          .map((t) => `<span class="tech-pill">${t}</span>`)
          .join("");
      }

      if (modalGithubLink) {
        modalGithubLink.href = project.githubUrl;
      }

      if (modalNotice) {
        if (project.isSample) {
          modalNotice.style.display = "block";
          modalNotice.innerHTML = `
            <div class="cyber-alert-box">
              <i class="fa-solid fa-code"></i>
              <span><strong>Sample Placeholder:</strong> Easily update this project in <code>js/config.js</code>.</span>
            </div>
          `;
        } else {
          modalNotice.style.display = "block";
          modalNotice.innerHTML = `
            <div class="cyber-alert-box" style="border-color: rgba(16, 185, 129, 0.4); background: rgba(16, 185, 129, 0.15); color: #a7f3d0;">
              <i class="fa-solid fa-code-branch"></i>
              <span><strong>Active GitHub Repository:</strong> Codebase verified at <code>${project.githubUrl}</code>.</span>
            </div>
          `;
        }
      }

      modal.classList.add("open");
      document.body.classList.add("no-scroll");
    });
  });
}
