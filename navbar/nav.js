const btn = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");

btn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
});
