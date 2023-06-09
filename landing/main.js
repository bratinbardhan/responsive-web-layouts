const head = document.getElementById("siteHead");
window.addEventListener("scroll", () => {
  head.classList.toggle("scrolled", window.scrollY > 12);
});
