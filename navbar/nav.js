const btn = document.getElementById("menuBtn");
const nav = document.getElementById("navLinks");

btn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
});
