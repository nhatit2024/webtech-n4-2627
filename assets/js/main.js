/* Khám phá Mỹ Tho — hành vi dùng chung cho mọi trang */
(function () {
  "use strict";

  // Đánh dấu mục menu đang mở theo data-page của <body>
  const pageToNav = {
    index: "index",
    about: "about",
    destinations: "destinations",
    detail: "destinations",
    gallery: "gallery",
    news: "news",
    "news-detail": "news",
    faq: "guide",
    guide: "guide",
    contact: "contact",
    tours: "tours",
    "tour-detail": "tours",
    schedule: "tours",
    booking: "booking",
    feedback: "contact",
    checkout: "account",
    register: "account",
    login: "account",
    profile: "account",
    "my-bookings": "account"
  };

  const pageKey = document.body.dataset.page || "";
  const activeNav = pageToNav[pageKey] || pageKey;
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    if (link.dataset.nav === activeNav) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Năm hiện tại ở footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Bóng navbar khi cuộn trang + nút lên đầu trang
  const nav = document.getElementById("mainNav");
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (nav) {
      nav.classList.toggle("scrolled", y > 30);
    }
    if (backToTop) {
      backToTop.classList.toggle("show", y > 420);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
