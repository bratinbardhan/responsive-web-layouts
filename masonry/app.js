const preview = document.getElementById("preview");
document.getElementById("masonry").addEventListener("click", (e) => {
  const brick = e.target.closest(".brick");
  if (!brick) return;
  preview.textContent = brick.textContent;
  preview.classList.remove("hidden");
});
preview.addEventListener("click", () => preview.classList.add("hidden"));
