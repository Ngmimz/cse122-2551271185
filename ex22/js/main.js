(function () {
  "use strict";

  const STORAGE_KEY = "cse122_ex22_theme";
  const toggleBtn = document.getElementById("theme-toggle");
  const toggleLabel = document.getElementById("toggle-label");
  const modeStatus = document.getElementById("mode-status");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("toi", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    toggleLabel.textContent = isDark ? "Chế độ Tối" : "Chế độ Sáng";
    modeStatus.innerHTML = isDark
      ? "Đây là giao diện ở chế độ <strong>TỐI</strong>."
      : "Đây là giao diện ở chế độ <strong>SÁNG</strong>.";
  }

  let initialDark = false;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark") {
      initialDark = true;
    } else if (saved === "light") {
      initialDark = false;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      initialDark = true;
    }
  } catch (_err) {
    // Ignore storage errors
  }

  applyTheme(initialDark);

  toggleBtn.addEventListener("click", function () {
    const nextDark = !document.body.classList.contains("dark");
    applyTheme(nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    } catch (_err) {
      // Ignore storage errors
    }
  });
})();
