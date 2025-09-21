const sizeButtons = document.querySelectorAll(".size-btn");
const quantityEl = document.getElementById("quantity");
const totalPriceEl = document.getElementById("totalPrice");

let selectedPrice = 8.35; // default (28cm)
let quantity = 1;

funct;
function openNavbar() {
  document.getElementById("navbar-responsive").style.left = "0";
  // document.getElementById("navbar-responsive").style.top = "0";
}
function closeNavbar() {
  document.getElementById("navbar-responsive").style.left = "-100%";
  // document.getElementById("navbar-responsive").style.top = "-100%";
}

document.getElementById("navbar-open").addEventListener("click", openNavbar);
document.getElementById("navbar-close").addEventListener("click", closeNavbar);

// aaaaaaaa

// script.js
document.addEventListener("DOMContentLoaded", function () {
  const backToTopButton = document.getElementById("back-to-top");

  // Scroll hodisasini tinglash
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTopButton.style.display = "block"; // Tugmani ko'rsatish
    } else {
      backToTopButton.style.display = "none"; // Tugmani yashirish
    }
  });

  // Tugma bosilganda yuqoriga qaytish
  backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// aaa
// main.js (replace or append this code)
document.addEventListener("DOMContentLoaded", function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const savedTheme = localStorage.getItem("theme");

  // Init theme: if saved -> apply, else keep current (you currently had <html class="dark"> so adjust)
  if (savedTheme === "dark") {
    html.classList.add("dark");
    themeIcon.textContent = "☀️";
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    html.classList.remove("dark");
    themeIcon.textContent = "🌙";
    themeToggle.setAttribute("aria-pressed", "false");
  }

  // Theme toggle handler
  themeToggle.addEventListener("click", () => {
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeIcon.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
  });

  // Hamburger (mobile) menu toggle
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  const hamburgerOpenIcon = document.getElementById("hamburger-open");
  const hamburgerCloseIcon = document.getElementById("hamburger-close");

  hamburger.addEventListener("click", () => {
    const opened = mobileMenu.classList.toggle("hidden") === false; // true when visible
    // toggle icons
    hamburgerOpenIcon.classList.toggle("hidden", opened);
    hamburgerCloseIcon.classList.toggle("hidden", !opened);
    // optional: lock body scroll when menu open (mobile)
    if (opened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  });

  // Close mobile menu when any mobile link clicked
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      hamburgerOpenIcon.classList.remove("hidden");
      hamburgerCloseIcon.classList.add("hidden");
      document.body.style.overflow = "";
    });
  });

  // Smooth scrolling for anchor nav links
  function smoothScrollTo(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80; // 80px offset for sticky header
    window.scrollTo({ top, behavior: "smooth" });
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    // ignore empty hashes
    if (a.getAttribute("href") === "#") return;
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        smoothScrollTo(href);
      }
    });
  });

  // Back-to-top button logic
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.remove("hidden");
      backToTop.classList.add("opacity-100");
    } else {
      backToTop.classList.add("hidden");
      backToTop.classList.remove("opacity-100");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Optional: Close mobile menu on ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
        hamburgerOpenIcon.classList.remove("hidden");
        hamburgerCloseIcon.classList.add("hidden");
        document.body.style.overflow = "";
      }
    }
  });
});

// aaaa
const toggleBtn = document.getElementById("theme-toggle");
const html = document.documentElement;

// Bosilganda dark ↔ light rejim almashinadi
toggleBtn.addEventListener("click", () => {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    toggleBtn.textContent = "🌙";
  } else {
    html.classList.add("dark");
    toggleBtn.textContent = "☀️";
  }
});
