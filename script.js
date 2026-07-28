/* =========================================
   FULL SOUL – Main JavaScript (FINAL FIXED)
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     NAVBAR SCROLL EFFECT
     =============================== */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 60);
    }
  });

  /* ===============================
     HAMBURGER / MOBILE MENU
     =============================== */
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const body = document.body;

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
    body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
  });

  mobileMenu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
      body.style.overflow = "";
    });
  });

  /* ===============================
     NAVBAR DROPDOWN (CLICK FIX)
     =============================== */
  const dropdownToggle = document.querySelector(".dropdown-toggle");
  const dropdownMenu = document.querySelector(".dropdown-menu");

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      dropdownMenu.classList.toggle("show");
    });

    document.addEventListener("click", () => {
      dropdownMenu.classList.remove("show");
    });
  }

  /* ===============================
     HERO CAROUSEL (STABLE FIX)
     =============================== */
  const carousel = document.querySelector(".hero-carousel");

  if (carousel) {
    const slidesWrapper = carousel.querySelector(".carousel-slides");
    const slides = carousel.querySelectorAll(".carousel-slide");
    const dots = carousel.querySelectorAll(".dot");
    const nextBtn = carousel.querySelector(".carousel-next");
    const prevBtn = carousel.querySelector(".carousel-prev");

    let current = 0;
    let timer = null;
    const total = slides.length;

    // ✅ CRITICAL FIXES
    slidesWrapper.style.display = "flex";
    slidesWrapper.style.transition = "transform 0.6s ease";
    slides.forEach(slide => {
      slide.style.flex = "0 0 100%";
    });

    function goTo(index) {
      current = (index + total) % total;
      slidesWrapper.style.transform = `translateX(-${current * 100}%)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
      });
    }

    function next() {
      goTo(current + 1);
    }

    function prev() {
      goTo(current - 1);
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(next, 5000);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
    }

    nextBtn?.addEventListener("click", () => {
      stopAuto();
      next();
      startAuto();
    });

    prevBtn?.addEventListener("click", () => {
      stopAuto();
      prev();
      startAuto();
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        stopAuto();
        goTo(i);
        startAuto();
      });
    });

    // Touch swipe
    let startX = 0;
    carousel.addEventListener("touchstart", e => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    carousel.addEventListener("touchend", e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? next() : prev();
      }
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  /* ===============================
     SCROLL REVEAL
     =============================== */
  const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ===============================
     ACTIVE NAV LINK
     =============================== */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

});

/* ===============================
   EMAILJS CONTACT FORM
   =============================== */
function initContactForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();

    const btn = form.querySelector(".btn-submit");
    const status = form.querySelector(".form-status");
    const original = btn.innerHTML;

    btn.innerHTML = "Sending...";
    btn.disabled = true;

    try {
      await emailjs.sendForm("service_gs3m2yo", "template_ljwqrcw", form, "4bIkkU7Ddb8SsZZXa");
      status.className = "form-status success";
      status.textContent = "✓ Message sent!";
      form.reset();
    } catch {
      status.className = "form-status error";
      status.textContent = "✗ Something went wrong.";
    } finally {
      btn.innerHTML = original;
      btn.disabled = false;
    }
  });
}

/* ===============================
   SPINNER STYLE
   =============================== */
const spinStyle = document.createElement("style");
spinStyle.textContent = `
.spin { animation: spinAnim 0.8s linear infinite; display:inline-block; }
@keyframes spinAnim { to { transform: rotate(360deg); } }
`;
document.head.appendChild(spinStyle);