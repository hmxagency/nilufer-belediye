// Sayfa kaydırıldığında nav barın yüksekliğini ve gölgesini değiştir
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav-container");
  if (window.scrollY > 100) {
    nav.style.padding = "16px 0";
    nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)";
  } else {
    nav.style.padding = "24px 0";
    nav.style.boxShadow = "none";
  }
});

// Yazıların ve bölümlerin akıcı bir şekilde ekrana gelmesi
const revealElements = () => {
  const reveals = document.querySelectorAll(
    ".hero-inner, .stat-item, .content-block"
  );

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

// İlk yükleme için opacity ayarları
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(
    ".hero-inner, .stat-item, .content-block"
  );
  reveals.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 1s cubic-bezier(0.16, 1, 0.3, 1)";
  });
  revealElements(); // İlk görünümü tetikle
});

window.addEventListener("scroll", revealElements);

const track = document.getElementById("sliderTrack");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

// Ne kadar kayacağını hesapla (Kart genişliği + gap)
const scrollAmount = 400;

nextBtn.addEventListener("click", () => {
  track.scrollBy({
    left: scrollAmount,
    behavior: "smooth",
  });
});

prevBtn.addEventListener("click", () => {
  track.scrollBy({
    left: -scrollAmount,
    behavior: "smooth",
  });
});

const menuBtn = document.querySelector(".mobile-menu-btn");
const menu = document.querySelector(".menu");
const navContainer = document.querySelector(".nav-container");

// 1. Hamburger butonuna tıklama (Aç/Kapat)
menuBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Tıklamanın dışarı sızmasını engeller
  menuBtn.classList.toggle("active");
  menu.classList.toggle("active");
});

// 2. Menü içindeki linklere tıklama (Linke gidince menü kapansın)
document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    menu.classList.remove("active");
  });
});

// 3. Menü dışındaki herhangi bir yere tıklama (Kapatma)
document.addEventListener("click", (e) => {
  // Eğer tıklanan yer menü değilse VE menü butonu değilse VE menü aktifse
  if (
    !menu.contains(e.target) &&
    !menuBtn.contains(e.target) &&
    menu.classList.contains("active")
  ) {
    menuBtn.classList.remove("active");
    menu.classList.remove("active");
  }
});
