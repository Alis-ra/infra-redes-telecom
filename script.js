const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTopButton = document.getElementById("backToTop");
const revealElements = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("main section");

// Abre e fecha o menu mobile
menuToggle.addEventListener("click", () => {
  menu.classList.toggle("open");
});

// Fecha o menu ao clicar em um link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
  });
});

// Mostra ou esconde o botão voltar ao topo
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTopButton.classList.add("show");
  } else {
    backToTopButton.classList.remove("show");
  }

  activateMenuOnScroll();
});

// Volta ao topo
backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Destaca o link da seção atual no menu
function activateMenuOnScroll() {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

// Revela elementos ao entrarem na tela
function revealOnScroll() {
  revealElements.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", () => {
  revealOnScroll();
  activateMenuOnScroll();
});