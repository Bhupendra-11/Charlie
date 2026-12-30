// Portfolio JavaScript extracted from the original HTML.

// Theme initialization
// Immediate Theme Check before first paint to prevent any flicker
    (function () {
      const savedTheme = localStorage.getItem('bv_portfolio_theme') ||
        (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      document.documentElement.setAttribute('data-theme', savedTheme);
    })();

    (function () {
      const savedStyle = localStorage.getItem('bv_portfolio_style') || 'clay';
      document.documentElement.setAttribute('data-style', savedStyle);
    })();

// Main portfolio interactions
/* =========================================================
       LIGHTWEIGHT HIGH-PERFORMANCE JS LOGIC
       - 0ms instant startup (Zero artificial delay)
       - Dark & Light Theme Switcher with persistence & sync
       - RAF throttled cursor
       - IntersectionObserver throttled particle canvas
       ========================================================= */

    // 1. Theme Variables & Dynamic Particle Colors
    let particleFillStyle = 'rgba(139,92,246,0.65)';
    let particleStrokePrefix = 'rgba(6,182,212,';

    function updateParticleThemeColors(theme) {
      if (theme === 'light') {
        particleFillStyle = 'rgba(124,58,237,0.55)';
        particleStrokePrefix = 'rgba(8,145,178,';
      } else {
        particleFillStyle = 'rgba(139,92,246,0.65)';
        particleStrokePrefix = 'rgba(6,182,212,';
      }
    }

    // 2. Theme Switcher System
    const themeToggle = document.getElementById('themeToggle');
    const mobileThemeToggle = document.getElementById('mobileThemeToggle');

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('bv_portfolio_theme', theme);

      // Update button labels
      const labelText = theme === 'dark' ? 'Dark' : 'Light';
      document.querySelectorAll('.theme-toggle-label').forEach(el => {
        el.textContent = labelText;
      });

      // Update particle colors based on active theme
      updateParticleThemeColors(theme);
    }

    // Initialize toggle buttons
    const activeInitialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(activeInitialTheme);

    function toggleThemeAction() {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    }

    if (themeToggle) themeToggle.addEventListener('click', toggleThemeAction);
    if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleThemeAction);

    // 2a. Independent visual-style selector
    const styleControl = document.querySelector('.style-control');
    const styleToggle = document.getElementById('styleToggle');
    const styleMenu = document.getElementById('styleMenu');
    const activeStyleName = document.getElementById('activeStyleName');
    const styleOptions = document.querySelectorAll('[data-style-choice]');
    const styleLabels = {
      clay: 'Clay',
      glass: 'Glass',
      neumorphism: 'Neumorphism',
      aurora: 'Aurora'
    };

    function closeStyleMenu() {
      if (!styleMenu || !styleToggle) return;
      styleMenu.classList.remove('open');
      styleToggle.setAttribute('aria-expanded', 'false');
    }

    function applyVisualStyle(style) {
      const nextStyle = Object.prototype.hasOwnProperty.call(styleLabels, style) ? style : 'clay';
      document.documentElement.setAttribute('data-style', nextStyle);
      localStorage.setItem('bv_portfolio_style', nextStyle);
      if (activeStyleName) activeStyleName.textContent = styleLabels[nextStyle];
      styleOptions.forEach(option => {
        const isActive = option.getAttribute('data-style-choice') === nextStyle;
        option.classList.toggle('active', isActive);
        option.setAttribute('aria-checked', String(isActive));
      });
      closeStyleMenu();
    }

    applyVisualStyle(localStorage.getItem('bv_portfolio_style') || 'clay');

    if (styleToggle && styleMenu) {
      styleToggle.addEventListener('click', () => {
        const isOpen = styleToggle.getAttribute('aria-expanded') === 'true';
        styleToggle.setAttribute('aria-expanded', String(!isOpen));
        styleMenu.classList.toggle('open', !isOpen);
      });

      styleOptions.forEach(option => {
        option.addEventListener('click', () => applyVisualStyle(option.getAttribute('data-style-choice')));
      });

      document.addEventListener('click', event => {
        if (styleControl && !styleControl.contains(event.target)) closeStyleMenu();
      });

      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && styleToggle.getAttribute('aria-expanded') === 'true') {
          closeStyleMenu();
          styleToggle.focus();
        }
      });
    }

    // 3. Hardware-accelerated RAF Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;

    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
    });

    function renderCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate3d(${ringX - 17}px, ${ringY - 17}px, 0)`;
      requestAnimationFrame(renderCursor);
    }
    renderCursor();

    document.querySelectorAll('a, button, .pro-card, .certificate-trigger, .filter-btn, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // 4. Ultra-Optimized Particle Network
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let isCanvasVisible = true;

    function setupCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }
    setupCanvas();
    window.addEventListener('resize', () => { setupCanvas(); initNodes(); });

    class NodeParticle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
      }
      move() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      render() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = particleFillStyle;
        ctx.fill();
      }
    }

    function initNodes() {
      particles = [];
      for (let i = 0; i < 28; i++) {
        particles.push(new NodeParticle());
      }
    }
    initNodes();

    function loopParticles() {
      if (isCanvasVisible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
          particles[i].move();
          particles[i].render();
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 14400) { // 120px squared
              ctx.beginPath();
              ctx.strokeStyle = `${particleStrokePrefix}${(1 - distSq / 14400) * 0.35})`;
              ctx.lineWidth = 0.6;
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(loopParticles);
    }
    loopParticles();

    // Pause canvas completely when hero is scrolled out of view
    const heroObserver = new IntersectionObserver((entries) => {
      isCanvasVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    heroObserver.observe(document.getElementById('home'));

    // 4. Role Typing Animation
    const rolesList = [
      "Aspiring Software Developer",
      "AI & Data Science Student",
      "Web Application Builder",
      "AI, ML & Automation Enthusiast",
      "Project Team Lead"
    ];
    let rIdx = 0, cIdx = 0, del = false;
    const typedNode = document.getElementById('typed-text');
    function handleTyping() {
      const curr = rolesList[rIdx];
      if (del) {
        typedNode.textContent = curr.substring(0, cIdx - 1);
        cIdx--;
      } else {
        typedNode.textContent = curr.substring(0, cIdx + 1);
        cIdx++;
      }
      let pause = del ? 35 : 75;
      if (!del && cIdx === curr.length) { pause = 1600; del = true; }
      else if (del && cIdx === 0) { del = false; rIdx = (rIdx + 1) % rolesList.length; pause = 250; }
      setTimeout(handleTyping, pause);
    }
    handleTyping();

    // 5. Stat Counter Animation
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = +el.getAttribute('data-target');
          let current = 0;
          const step = Math.max(target / 30, 0.5);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target;
              clearInterval(timer);
            } else {
              el.textContent = Math.ceil(current);
            }
          }, 30);
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(c => statObserver.observe(c));

    // 6. Navbar Scroll & Back-to-Top
    const navbar = document.querySelector('.navbar');
    const btt = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 40);
      btt.classList.toggle('show', y > 400);

      let curSection = '';
      document.querySelectorAll('section[id]').forEach(sec => {
        if (y >= sec.offsetTop - 140) curSection = sec.id;
      });
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + curSection);
      });
    }, { passive: true });

    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 7. Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(l => {
      l.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });

    // 8. Project Category Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.pro-card');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // 8a. Certificate image preview slider
    const certificateImageSets = {
      'python-essentials': [
        'images/certificates/python-essentials-1.jpg',
        'images/certificates/python-essentials-2.jpg'
      ],
      'intro-data-science': ['images/certificates/introduction-to-data-science.jpg'],
      'modern-ai': ['images/certificates/introduction-to-modern-ai.jpg'],
      'apply-ai-reviews': ['images/certificates/apply-ai-customer-reviews.jpg'],
      'ieee-summer-school': ['images/certificates/ieee-summer-school.jpg'],
      'google-skill-badges': ['images/certificates/google-skill-badges.jpg'],
      'gfg-python': ['images/certificates/geeksforgeeks-python.jpg'],
      'saksham-app-dev': ['images/certificates/saksham-app-development.jpg'],
      'ncvet-training': ['images/certificates/ncvet-customer-care-600-hours.jpg']
    };

    const certificateSection = document.getElementById('certifications');
    const certificatePreview = document.getElementById('certificatePreview');
    const certificatePreviewTitle = document.getElementById('certificatePreviewTitle');
    const certificatePreviewImage = document.getElementById('certificatePreviewImage');
    const certificatePreviewEmpty = document.getElementById('certificatePreviewEmpty');
    const certificateSlideStatus = document.getElementById('certificateSlideStatus');
    const certificatePrev = document.getElementById('certificatePrev');
    const certificateNext = document.getElementById('certificateNext');
    const certificatePreviewClose = document.getElementById('certificatePreviewClose');
    const certificateCards = document.querySelectorAll('.certificate-trigger');
    let currentCertificateImages = [];
    let currentCertificateIndex = 0;

    function renderCertificateSlide() {
      if (!certificatePreviewImage || !certificatePreviewEmpty || !certificateSlideStatus) return;
      const total = currentCertificateImages.length;
      const slidePath = currentCertificateImages[currentCertificateIndex];

      if (!total) {
        certificatePreviewImage.style.display = 'none';
        certificatePreviewEmpty.style.display = 'block';
        certificatePreviewEmpty.textContent = 'Add this certificate image to images/certificates/ and add its path to certificateImageSets in script.js.';
        certificateSlideStatus.textContent = '0 / 0';
        if (certificatePrev) certificatePrev.disabled = true;
        if (certificateNext) certificateNext.disabled = true;
        return;
      }

      certificateSlideStatus.textContent = `${currentCertificateIndex + 1} / ${total}`;
      if (certificatePrev) certificatePrev.disabled = total < 2;
      if (certificateNext) certificateNext.disabled = total < 2;
      certificatePreviewImage.alt = `${certificatePreviewTitle.textContent}, image ${currentCertificateIndex + 1} of ${total}`;
      certificatePreviewImage.dataset.sourcePath = slidePath;
      certificatePreviewImage.onload = () => {
        if (certificatePreviewImage.dataset.sourcePath !== slidePath) return;
        certificatePreviewImage.style.display = 'block';
        certificatePreviewEmpty.style.display = 'none';
      };
      certificatePreviewImage.onerror = () => {
        if (certificatePreviewImage.dataset.sourcePath !== slidePath) return;
        certificatePreviewImage.style.display = 'none';
        certificatePreviewEmpty.style.display = 'block';
        certificatePreviewEmpty.textContent = `Image not found: ${slidePath}. Add the file to that path or change its name in certificateImageSets.`;
      };
      certificatePreviewImage.style.display = 'none';
      certificatePreviewEmpty.style.display = 'block';
      certificatePreviewEmpty.textContent = 'Loading certificate image...';
      certificatePreviewImage.src = slidePath;
    }

    function showCertificatePreview(card) {
      if (!certificatePreview || !certificatePreviewTitle) return;
      const certificateKey = card.getAttribute('data-certificate');
      currentCertificateImages = certificateImageSets[certificateKey] || [];
      currentCertificateIndex = 0;
      certificatePreviewTitle.textContent = card.querySelector('h4')?.textContent || 'Certificate';
      certificatePreview.classList.add('active');
      certificatePreview.setAttribute('aria-hidden', 'false');
      renderCertificateSlide();
    }

    function hideCertificatePreview() {
      if (!certificatePreview) return;
      certificatePreview.classList.remove('active');
      certificatePreview.setAttribute('aria-hidden', 'true');
    }

    certificateCards.forEach(card => {
      card.addEventListener('mouseenter', () => showCertificatePreview(card));
      card.addEventListener('click', () => showCertificatePreview(card));
    });

    if (certificateSection) {
      certificateSection.addEventListener('focusin', event => {
        const card = event.target.closest('.certificate-trigger');
        if (card) showCertificatePreview(card);
      });
      certificateSection.addEventListener('mouseleave', hideCertificatePreview);
      certificateSection.addEventListener('focusout', event => {
        if (!certificateSection.contains(event.relatedTarget)) hideCertificatePreview();
      });
    }

    if (certificatePrev) {
      certificatePrev.addEventListener('click', () => {
        if (currentCertificateImages.length < 2) return;
        currentCertificateIndex = (currentCertificateIndex - 1 + currentCertificateImages.length) % currentCertificateImages.length;
        renderCertificateSlide();
      });
    }

    if (certificateNext) {
      certificateNext.addEventListener('click', () => {
        if (currentCertificateImages.length < 2) return;
        currentCertificateIndex = (currentCertificateIndex + 1) % currentCertificateImages.length;
        renderCertificateSlide();
      });
    }

    if (certificatePreviewClose) {
      certificatePreviewClose.addEventListener('click', () => {
        hideCertificatePreview();
        certificatePreviewClose.blur();
      });
    }

    // 9. Architecture Details Modal
    const projectArchitectureData = {
      portfolio: {
        title: "Personal Portfolio Website",
        category: "HTML · CSS · JavaScript · UI",
        icon: "fa-palette",
        desc: "A responsive portfolio website for profile, skills, projects, and certificates, with separate Dark/Light and visual-style controls.",
        points: [
          "Built with HTML, CSS, and JavaScript",
          "Includes independent Dark/Light and visual-style controls",
          "Offers Claymorphism, Glassmorphism, Neumorphism, and Aurora styles",
          "Certificate cards open an image slider that supports multiple images"
        ]
      },
      agrohub: {
        title: "AgroHub",
        category: "Flask · HTML · CSS · JavaScript · Render",
        icon: "fa-seedling",
        desc: "A farmer-to-consumer marketplace for direct agricultural commerce. Bhupendra led a team of five and developed frontend and backend modules.",
        points: [
          "Built to connect farmers directly with consumers",
          "Led a five-member project team",
          "Developed frontend and backend modules",
          "Deployed the application on Render"
        ]
      },
      vidyasarthi: {
        title: "VidyaSarthi",
        category: "Flutter · Dart · Supabase · Vercel",
        icon: "fa-graduation-cap",
        desc: "An AI-based student-parent monitoring app focused on student progress insights and parent-student communication. Bhupendra led a team of four.",
        points: [
          "Developed as a student-parent monitoring application",
          "Led a four-member project team",
          "Built features for educational insights",
          "Supported communication between parents and students"
        ]
      },
      lapmate: {
        title: "LapMate",
        category: "Django · MySQL · HTML · CSS · JavaScript",
        icon: "fa-laptop",
        desc: "A web-based laptop recommendation system. Bhupendra led a team of four in its design and development.",
        points: [
          "Designed as a web-based laptop recommendation system",
          "Led a four-member project team",
          "Built with Django and MySQL",
          "Used HTML, CSS, and JavaScript for the web application"
        ]
      }
    };

    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDesc = document.getElementById('modalDesc');
    const modalPoints = document.getElementById('modalPoints');
    const modalIcon = document.getElementById('modalIcon');

    document.querySelectorAll('.open-details-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        const data = projectArchitectureData[key];
        if (!data) return;
        modalTitle.textContent = data.title;
        modalCategory.textContent = data.category;
        modalDesc.textContent = data.desc;
        modalIcon.innerHTML = `<i class="fas ${data.icon}"></i>`;
        modalPoints.innerHTML = data.points.map(p => `<li><i class="fas fa-check-circle"></i><span>${p}</span></li>`).join('');
        modal.classList.add('active');
      });
    });

    [modalClose, modalCloseBtn, modal].forEach(el => {
      el.addEventListener('click', e => {
        if (e.target === el || el === modalClose || el === modalCloseBtn) {
          modal.classList.remove('active');
        }
      });
    });

    // 10. Contact Form Demo
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const oldText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
        form.reset();
        setTimeout(() => {
          btn.innerHTML = oldText;
          btn.disabled = false;
        }, 2500);
      }, 1000);
    });

    // 11. Minecraft 5-Second Preloader Controller
    (function () {
      const preloader = document.getElementById('minecraft-preloader');
      if (!preloader) return;

      const bar = document.getElementById('mc-xp-fill');
      const levelText = document.getElementById('mc-xp-val');
      const statusText = document.getElementById('mc-status-text');
      const splashText = document.getElementById('mc-splash-text');
      const skipBtn = document.getElementById('mc-skip-btn');

      const splashes = [
        "Mining AI & ML Models!",
        "Crafting Claymorphism UI!",
        "Brewing React Potions!",
        "Smelting Django Backend!",
        "Connecting MySQL Redstone!",
        "Enchanting Glassmorphism!",
        "Spawning Bhupendra..."
      ];

      const DURATION = 5000; // Exactly 5.0 seconds
      const startTime = performance.now();
      let finished = false;

      // Cycle humorous Minecraft splash text
      let splashIdx = 0;
      const splashInterval = setInterval(() => {
        splashIdx = (splashIdx + 1) % splashes.length;
        if (splashText) splashText.textContent = splashes[splashIdx];
      }, 750);

      function updateProgress(currentTime) {
        if (finished) return;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        const pct = Math.floor(progress * 100);

        if (bar) bar.style.width = pct + '%';
        if (levelText) levelText.textContent = pct + '%';

        if (statusText) {
          if (pct < 20) statusText.textContent = "Loading terrain & biomes...";
          else if (pct < 45) statusText.textContent = "Mining datasets & training neural weights...";
          else if (pct < 70) statusText.textContent = "Brewing React components & Django REST APIs...";
          else if (pct < 95) statusText.textContent = "Applying Glassmorphic enchantment...";
          else statusText.textContent = "World Loaded! Welcome to Bhupendra's Realm!";
        }

        if (progress < 1) {
          requestAnimationFrame(updateProgress);
        } else {
          finishPreloader();
        }
      }

      function playLevelUpChime() {
        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (!AudioContext) return;
          const ctx = new AudioContext();
          const now = ctx.currentTime;

          // Retro 8-bit XP level up double chime (E5 -> A5)
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(659.25, now);
          osc.frequency.setValueAtTime(880, now + 0.12);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.38);
        } catch (e) {
          // Safe fallback
        }
      }

      function finishPreloader() {
        if (finished) return;
        finished = true;
        clearInterval(splashInterval);
        if (bar) bar.style.width = '100%';
        if (levelText) levelText.textContent = '100%';
        if (statusText) statusText.textContent = "Ready! Entering World...";

        playLevelUpChime();

        setTimeout(() => {
          preloader.classList.add('mc-fade-out');
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 650);
        }, 300);
      }

      if (skipBtn) {
        skipBtn.addEventListener('click', finishPreloader);
      }

      window.addEventListener('keydown', e => {
        if (e.code === 'Space' && !finished) {
          finishPreloader();
        }
      });

      requestAnimationFrame(updateProgress);
    })();
