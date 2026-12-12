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

  const form = document.getElementById("calendar-form");
  const dayInput = document.getElementById("input-day");
  const monthInput = document.getElementById("input-month");
  const yearInput = document.getElementById("input-year");
  const errorEl = document.getElementById("form-error");

  const calYear = document.getElementById("cal-year");
  const calMonth = document.getElementById("cal-month");
  const calDay = document.getElementById("cal-day");
  const calWeekday = document.getElementById("cal-weekday");
  const calGreeting = document.getElementById("cal-greeting");

  function getGreetingByHour(hour) {
    if (hour >= 5 && hour < 12) {
      return "Chào buổi sáng!";
    }
    if (hour >= 12 && hour < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function isValidDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      return false;
    }
    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const candidate = new Date(year, month - 1, day);
    return (
      candidate.getFullYear() === year &&
      candidate.getMonth() === month - 1 &&
      candidate.getDate() === day
    );
  }

  function renderCalendar(day, month, year) {
    const date = new Date(year, month - 1, day);
    const now = new Date();

    calYear.textContent = String(date.getFullYear());
    calMonth.textContent = "Tháng " + (date.getMonth() + 1);
    calDay.textContent = String(date.getDate());
    calWeekday.textContent = WEEKDAYS[date.getDay()];
    calGreeting.textContent = getGreetingByHour(now.getHours());
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);

    if (!isValidDate(day, month, year)) {
      errorEl.textContent = "Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại!";
      return;
    }

    errorEl.textContent = "";
    renderCalendar(day, month, year);
  });

  renderCalendar(
    Number(dayInput.value) || 24,
    Number(monthInput.value) || 12,
    Number(yearInput.value) || 2026
  );
})();
