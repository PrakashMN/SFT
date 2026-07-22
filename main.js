/* ==========================================================================
   S F TOWERS - MAIN JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // --- 1. HEADER SCROLL EFFECT ---
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }


  // --- 2. HERO ENTRANCE ANIMATION ---
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const heroTl = gsap.timeline({ delay: 0.3 });
    const heroChildren = heroContent.children;

    heroTl
      .to(heroChildren[0], { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
      .to(heroChildren[1], { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.3")
      .to(heroChildren[2], { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
      .to(heroChildren[3], { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, "-=0.3")
      .to(heroChildren[4], { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.2");

    // Hero background subtle zoom
    gsap.fromTo('.hero-bg',
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.8, ease: "power2.out" }
    );
  }

  // Scroll indicator fade out
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    gsap.to(scrollIndicator, {
      opacity: 1,
      duration: 0.8,
      delay: 2,
      ease: "power2.out"
    });
    gsap.to(scrollIndicator, {
      opacity: 0,
      scrollTrigger: {
        trigger: '.hero',
        start: "top top",
        end: "20% top",
        scrub: true
      }
    });
  }


  // --- 2. SMOOTH ANCHOR SCROLL ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // --- 3. ACTIVE NAV LINK ON SCROLL ---
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    if (section.id) observer.observe(section);
  });


  // --- 4. FLOOR PLAN TABS ---
  const tabs = document.querySelectorAll('.plan-tab');
  const contents = document.querySelectorAll('.plan-content');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.target).classList.add('active');
      ScrollTrigger.refresh();
    });
  });


  // --- 5. GSAP SCROLL ANIMATIONS ---

  // Fade up generic elements
  const revealUpElements = document.querySelectorAll('.gs-reveal-up');
  revealUpElements.forEach(el => {
    gsap.fromTo(el,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        }
      }
    );
  });

  // Staggered lists (e.g. amenities, specs)
  const staggerContainers = document.querySelectorAll('.gs-stagger-container');
  staggerContainers.forEach(container => {
    const items = container.querySelectorAll('.gs-stagger-item');
    gsap.fromTo(items,
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        }
      }
    );
  });

  // Image Zoom Reveals
  const revealImages = document.querySelectorAll('.reveal-img');
  revealImages.forEach(container => {
    const img = container.querySelector('img');
    if (!img) return;

    gsap.fromTo(img,
      { scale: 1.2 },
      {
        scale: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        }
      }
    );
  });


  // --- 6. PARALLAX IMAGES ---
  const parallaxImages = document.querySelectorAll('.gs-parallax');
  parallaxImages.forEach(img => {
    gsap.to(img, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: img.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  });


  // --- 7. MAGNETIC BUTTONS ---
  const magneticButtons = document.querySelectorAll('.btn-magnetic');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const h = rect.width / 2;
      const x = e.clientX - rect.left - h;
      const y = e.clientY - rect.top - h;

      gsap.to(btn, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.4,
        ease: "power2.out"
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.3)"
      });
    });
  });


  // --- 8. MOBILE MENU TOGGLE ---
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mobileNav.classList.toggle('active');
      mobileNav.setAttribute('aria-hidden', !mobileNav.classList.contains('active'));
      document.body.classList.toggle('menu-open');
    });

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        mobileNav.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('menu-open');
      });
    });
  }


  // --- 9. ENQUIRY FORM HANDLER ---
  const form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const phone = form.querySelector('input[type="tel"]');
      const email = form.querySelector('input[type="email"]');

      if (phone && phone.value) {
        const phoneDigits = phone.value.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
          phone.style.borderBottomColor = '#e74c3c';
          phone.focus();
          return;
        }
      }

      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderBottomColor = '#e74c3c';
        email.focus();
        return;
      }

      // Success animation
      gsap.to(form, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          form.innerHTML = `
            <div class="form-success">
              <h3>Thank you.</h3>
              <p>Our team will contact you shortly to arrange<br>your private viewing.</p>
            </div>
          `;
          gsap.fromTo(form,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
          );
        }
      });
    });

    // Reset input border on focus
    form.querySelectorAll('input').forEach(input => {
      input.addEventListener('focus', () => {
        input.style.borderBottomColor = '';
      });
    });
  }

});
