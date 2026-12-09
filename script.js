// Portfolio interactions - generated with GitHub Copilot
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
  });
  const filters = document.querySelectorAll(".filters button");
  const items = document.querySelectorAll("#project-list li");
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      items.forEach((item) => {
        const categories = item.dataset.category.split(" ");
        item.style.display = filter === "all" || categories.includes(filter) ? "" : "none";
      });
    });
  });
});
