(function () {
  "use strict";

  const modalEl = document.getElementById("detailModal");
  const titleEl = document.getElementById("detailModalLabel");
  const locationEl = document.getElementById("modal-location");
  const descEl = document.getElementById("modal-desc");
  const imgEl = document.getElementById("modal-img");

  document.querySelectorAll(".btn-detail").forEach(function (btn) {
    btn.addEventListener("click", function () {
      titleEl.textContent = btn.dataset.title || "";
      locationEl.textContent = btn.dataset.location || "";
      descEl.textContent = btn.dataset.desc || "";
      imgEl.src = btn.dataset.img || "";
      imgEl.alt = btn.dataset.title || "";
    });
  });

  if (modalEl) {
    modalEl.addEventListener("show.bs.modal", function (event) {
      const trigger = event.relatedTarget;
      if (!trigger) return;
      titleEl.textContent = trigger.dataset.title || "";
      locationEl.textContent = trigger.dataset.location || "";
      descEl.textContent = trigger.dataset.desc || "";
      imgEl.src = trigger.dataset.img || "";
      imgEl.alt = trigger.dataset.title || "";
    });
  }
})();
