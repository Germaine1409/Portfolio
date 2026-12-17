const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#primary-navigation");
const navbar = navToggle.closest(".navbar");

function closeNavigation() {
  navToggle.setAttribute("aria-expanded", "false");
  navbar.classList.remove("menu-open");
}

navToggle.addEventListener("click", () => {
  const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isExpanded));
  navbar.classList.toggle("menu-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) {
    closeNavigation();
  }
});
