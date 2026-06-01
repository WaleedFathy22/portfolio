var themeBtn = document.getElementById("theme-toggle-button");
var html = document.documentElement;
var profileImg = document.getElementById("profileImg");
var scrollTopBtn = document.querySelector("#scroll-to-top");
var sections = document.querySelectorAll("section.link-section");
var navLinks = document.querySelectorAll(".nav-links > a");

(function initialTheme() {
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    html.classList.add("dark");
    profileImg.src = "assets/imgs/profile-1.png";
  } else {
    html.classList.remove("dark");
    profileImg.src = "assets/imgs/profile-1-light-mode.png";
  }
})();

function toggleTheme() {
  html.classList.toggle("dark");
  var isDark = html.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  profileImg.setAttribute(
    "src",
    isDark ? "assets/imgs/profile-1.png" : "assets/imgs/profile-1-light-mode.png"
  );
}

themeBtn.addEventListener("click", toggleTheme);

(function portfolioTabs() {
  const active = {
    bgLiear: "bg-linear-to-r",
    fromPrimary: "from-primary",
    toSecondary: "to-secondary",
    shadowLg: "shadow-lg",
    shadowColor: "shadow-primary/50",
  };
  var portfolioItems = Array.from(document.querySelectorAll(".portfolio-item"));
  var tabs = Array.from(document.querySelectorAll(".portfolio-filter"));
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function (e) {
      tabs.forEach((t) =>
        t.classList.remove(
          active.bgLiear,
          active.fromPrimary,
          active.toSecondary,
          active.shadowLg,
          active.shadowColor
        )
      );
      e.target.classList.add(
        active.bgLiear,
        active.fromPrimary,
        active.toSecondary,
        active.shadowLg,
        active.shadowColor
      );
      var filter = tab.dataset.filter;
      portfolioItems.forEach(function (item) {
        if (filter === "all" || item.dataset.category === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });
})();

(function TestimonialsCarousel() {
  const prevBtn = document.getElementById("prev-testimonial");
  if (!prevBtn) return;

  let currentIndex = 0;

  function updateIndicators(indicators) {
    indicators.forEach((ind, i) => {
      if (i === currentIndex) {
        ind.classList.add("active", "bg-linear-to-br", "from-primary", "to-secondary");
        ind.style.width = "24px";
      } else {
        ind.classList.remove("active", "bg-linear-to-br", "from-primary", "to-secondary");
        ind.style.width = "";
      }
    });
  }

  function showCards(cards, indicators) {
    if (currentIndex > cards.length - 3) currentIndex = 0;
    if (currentIndex < 0) currentIndex = cards.length - 3;

    cards.forEach((card) => card.classList.add("hidden"));
    for (let i = currentIndex; i < currentIndex + 3; i++) {
      cards[i].classList.remove("hidden");
    }

    updateIndicators(indicators);
  }

  const nextBtn = document.getElementById("next-testimonial");
  const indicators = document.querySelectorAll(".carousel-indicator");
  const cards = document.querySelectorAll(".testimonial-card");

  showCards(cards, indicators);

  prevBtn.addEventListener("click", function () {
    currentIndex--;
    showCards(cards, indicators);
  });

  nextBtn.addEventListener("click", function () {
    currentIndex++;
    showCards(cards, indicators);
  });

  indicators.forEach((ind, i) => {
    ind.addEventListener("click", function () {
      currentIndex = i;
      showCards(cards, indicators);
    });
  });
})();

function closeSidebar(sidebar) {
  sidebar.classList.add("translate-x-full");
  sidebar.classList.remove("translate-x-0");
  sidebar.setAttribute("aria-hidden", "true");
}

(function toggleSitingSidebar() {
  var toggleBtn = document.getElementById("settings-toggle");
  var sidebar = document.getElementById("settings-sidebar");
  const closeBtn = document.getElementById("close-settings");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("translate-x-full");
    sidebar.classList.toggle("translate-x-0");
    var isOpen = sidebar.classList.contains("translate-x-0");
    sidebar.setAttribute("aria-hidden", isOpen ? "false" : "true");
  });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSidebar(sidebar);
  });

  closeBtn.addEventListener("click", () => {
    closeSidebar(sidebar);
  });
})();

(function scrollToTop() {
  window.addEventListener("scroll", function () {
    var scroll = window.scrollY;
    if (scroll > 400) {
      scrollTopBtn.classList.remove("invisible");
      scrollTopBtn.classList.remove("opacity-0");
    } else {
      scrollTopBtn.classList.add("invisible");
      scrollTopBtn.classList.add("opacity-0");
    }
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

(function scrollSpy() {
  window.addEventListener("scroll", function () {
    var scrollPosition = window.scrollY + 100;
    for (let i = 0; i < sections.length; i++) {
      var section = sections[i];
      if (
        scrollPosition >= section.offsetTop &&
        scrollPosition < section.offsetTop + section.offsetHeight
      ) {
        navLinks.forEach((link) => link.classList.remove("active"));
        navLinks[i].classList.add("active");
      }
    }
  });
})();