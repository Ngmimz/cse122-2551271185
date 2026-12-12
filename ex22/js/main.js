(function () {
  "use strict";

  const STORAGE_KEY = "cse122_ex22_theme";
  const toggleBtn = document.getElementById("theme-toggle");
  const modeStatus = document.getElementById("mode-status");

  function applyTheme(isDark) {
    document.body.classList.toggle("toi", isDark);
    document.body.classList.toggle("dark", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    modeStatus.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG.";
  }

  let initialDark = true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light") {
      initialDark = false;
    } else if (saved === "dark") {
      initialDark = true;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      initialDark = false;
    }
  } catch (_err) {
    // Ignore storage errors
  }

  applyTheme(initialDark);

  toggleBtn.addEventListener("click", function () {
    const nextDark = !document.body.classList.contains("toi");
    applyTheme(nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    } catch (_err) {
      // Ignore storage errors
    }
  });
})();
