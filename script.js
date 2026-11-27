const searchInput = document.querySelector("#book-search");
const filterButtons = document.querySelectorAll(".filter-chip");
const bookCards = document.querySelectorAll(".book-card");
const emptyState = document.querySelector("#empty-state");
const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

let activeCategory = "All";
let cartItems = 0;

function filterBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleBooks = 0;

  bookCards.forEach((card) => {
    const matchesCategory = activeCategory === "All" || card.dataset.category === activeCategory;
    const matchesSearch = card.dataset.title.toLowerCase().includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleBooks += 1;
  });

  emptyState.hidden = visibleBooks > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filterButtons.forEach((chip) => {
      const isSelected = chip === button;
      chip.classList.toggle("selected", isSelected);
      chip.setAttribute("aria-pressed", String(isSelected));
    });
    filterBooks();
  });

  button.setAttribute("aria-pressed", String(button.classList.contains("selected")));
});

searchInput.addEventListener("input", filterBooks);

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = String(cartItems);
    cartButton.setAttribute("aria-label", `Shopping cart, ${cartItems} ${cartItems === 1 ? "item" : "items"}`);

    button.classList.add("added");
    button.textContent = "✓";
    window.setTimeout(() => {
      button.classList.remove("added");
      button.textContent = "+";
    }, 900);
  });
});

document.querySelectorAll("[data-category-link]").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.categoryLink;
    const matchingFilter = Array.from(filterButtons).find((filter) => filter.dataset.filter === category);
    matchingFilter.click();
    document.querySelector("#books").scrollIntoView({ behavior: "smooth" });
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const name = contactForm.elements.name.value.trim();
  formFeedback.textContent = `Thanks, ${name}! Your note is ready for our book-loving team.`;
  contactForm.reset();
});
