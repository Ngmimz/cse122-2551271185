(function () {
  "use strict";

  const nav = document.getElementById("sidebar-nav");
  const heading = document.getElementById("page-heading");
  const exportBtn = document.getElementById("btn-export");
  const toastBox = document.getElementById("export-toast");

  nav.addEventListener("click", function (event) {
    const link = event.target.closest("a.nav-link");
    if (!link) return;
    event.preventDefault();

    nav.querySelectorAll("a.nav-link").forEach(function (item) {
      item.classList.remove("active", "text-white");
      item.classList.add("text-white-50");
    });

    link.classList.add("active", "text-white");
    link.classList.remove("text-white-50");
    heading.textContent = link.dataset.section || "Bảng điều khiển";
  });

  exportBtn.addEventListener("click", function () {
    toastBox.classList.remove("d-none");
    setTimeout(function () {
      toastBox.classList.add("d-none");
    }, 3000);
  });
})();
