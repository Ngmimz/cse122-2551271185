(function () {
  "use strict";

  const roseImg = document.getElementById("rose-image");
  const container = document.getElementById("effect-buttons");
  const statusLabel = document.getElementById("active-effect-label");
  const buttons = container.querySelectorAll(".effect-btn");

  const ALL_EFFECTS = [
    "effect-gray",
    "effect-xray",
    "effect-invert",
    "effect-fliph",
    "effect-flipv",
    "effect-glow",
    "effect-shadow",
    "effect-boldshadow",
    "effect-dropshadow",
    "effect-blur",
    "effect-wave",
    "effect-mask",
    "effect-alpha"
  ];

  container.addEventListener("click", function (event) {
    const btn = event.target.closest(".effect-btn");
    if (!btn) return;

    const chosen = btn.dataset.effect;
    const isAlreadyActive = btn.classList.contains("active");

    buttons.forEach(function (item) {
      item.classList.remove("active");
    });
    roseImg.classList.remove.apply(roseImg.classList, ALL_EFFECTS);

    if (isAlreadyActive) {
      statusLabel.textContent = "Hiệu ứng hiện tại: Ảnh gốc (Không hiệu ứng)";
    } else {
      btn.classList.add("active");
      roseImg.classList.add(chosen);
      statusLabel.textContent = "Hiệu ứng hiện tại: " + btn.textContent;
    }
  });
})();
