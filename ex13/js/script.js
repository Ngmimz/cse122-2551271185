(function () {
  "use strict";

  const WEEKDAYS = [
    "Chủ nhật",
    "Thứ hai",
    "Thứ ba",
    "Thứ tư",
    "Thứ năm",
    "Thứ sáu",
    "Thứ bảy"
  ];

  const h1El = document.getElementById("h1");
  const h2El = document.getElementById("h2");
  const m1El = document.getElementById("m1");
  const m2El = document.getElementById("m2");
  const s1El = document.getElementById("s1");
  const s2El = document.getElementById("s2");
  const greetingEl = document.getElementById("clock-greeting");
  const dateEl = document.getElementById("clock-date");

  function digitToImage(digit) {
    return "images/0" + digit + ".gif";
  }

  function updatePair(value, tensEl, unitsEl) {
    const tens = Math.floor(value / 10);
    const units = value % 10;
    tensEl.src = digitToImage(tens);
    tensEl.alt = String(tens);
    unitsEl.src = digitToImage(units);
    unitsEl.alt = String(units);
  }

  function getGreeting(hour) {
    if (hour >= 5 && hour < 12) {
      return "Chào buổi sáng";
    }
    if (hour >= 12 && hour < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    updatePair(hours, h1El, h2El);
    updatePair(minutes, m1El, m2El);
    updatePair(seconds, s1El, s2El);

    greetingEl.textContent = getGreeting(hours);
    dateEl.textContent =
      WEEKDAYS[now.getDay()] +
      ", ngày " +
      String(now.getDate()).padStart(2, "0") +
      "/" +
      String(now.getMonth() + 1).padStart(2, "0") +
      "/" +
      now.getFullYear();
  }

  updateClock();
  setInterval(updateClock, 1000);
})();
