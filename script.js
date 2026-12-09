/* Portfolio interactions */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-links a");
  const themeToggle = document.querySelector(".theme-toggle");
  const themeLabel = document.querySelector(".theme-label");
  const themeIcon = document.querySelector(".theme-icon");
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const contactForm = document.querySelector("#contact-form");
  const formMessage = document.querySelector("#form-message");
  const year = document.querySelector("#current-year");

  if (year) year.textContent = new Date().getFullYear();

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
    navLinks.forEach(link => link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  const savedTheme = localStorage.getItem("austine-portfolio-theme");
  if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light");
  const updateThemeLabel = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (themeLabel) themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
    if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☼";
  };
  updateThemeLabel();
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("austine-portfolio-theme", isLight ? "dark" : "light");
      updateThemeLabel();
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      projectCards.forEach(card => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const subject = encodeURIComponent(data.get("subject"));
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nReply email: ${data.get("email")}\n\n${data.get("message")}`
      );
      if (formMessage) formMessage.textContent = "Opening your email application to send this message.";
      window.location.href = `mailto:austinecantwell203@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
