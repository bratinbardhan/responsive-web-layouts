const toggle = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");

toggle.addEventListener("change", () => {
  prices.forEach((el) => {
    const val = toggle.checked ? el.dataset.y : el.dataset.m;
    el.textContent = val === "0" ? "Free" : `${val} / mo`;
  });
});
