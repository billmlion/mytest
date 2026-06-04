const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const bookingForm = document.querySelector(".booking-form");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = bookingForm.querySelector("button");
  submitButton.textContent = "已收到预订";
  submitButton.disabled = true;

  window.setTimeout(() => {
    submitButton.textContent = "提交预订";
    submitButton.disabled = false;
    bookingForm.reset();
  }, 1800);
});
