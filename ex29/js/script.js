(() => {
  "use strict";

  const STUDENT_PAGES = {
    1: [
      { id: 1, code: "2251172001", name: "Nguyễn Văn An", cls: "64KTPM1", score: "8.6", pass: true },
      { id: 2, code: "2251172002", name: "Trần Thị Bình", cls: "64KTPM1", score: "7.9", pass: true },
      { id: 3, code: "2251172003", name: "Lê Hoàng Cường", cls: "64KTPM2", score: "6.5", pass: true },
      { id: 4, code: "2251172004", name: "Phạm Minh Dũng", cls: "64KTPM2", score: "4.2", pass: false },
      { id: 5, code: "2251172005", name: "Hoàng Thu Hà", cls: "64CNTT1", score: "9.1", pass: true }
    ],
    2: [
      { id: 6, code: "2251172006", name: "Đỗ Quang Huy", cls: "64CNTT1", score: "8.0", pass: true },
      { id: 7, code: "2251172007", name: "Vũ Lan Hương", cls: "64HTTT1", score: "4.8", pass: false },
      { id: 8, code: "2251172008", name: "Bùi Đức Khang", cls: "64KTPM1", score: "7.5", pass: true },
      { id: 9, code: "2251172009", name: "Ngô Thảo Linh", cls: "64KTPM2", score: "9.0", pass: true },
      { id: 10, code: "2251172010", name: "Nguyễn Tiến Minh", cls: "64CNTT1", score: "8.8", pass: true }
    ],
    3: [
      { id: 11, code: "2251172011", name: "Phan Hải Nam", cls: "64HTTT1", score: "6.2", pass: true },
      { id: 12, code: "2251172012", name: "Trịnh Ngọc Oanh", cls: "64KTPM2", score: "4.5", pass: false },
      { id: 13, code: "2251172013", name: "Lý Hoàng Phúc", cls: "64KTPM1", score: "8.3", pass: true },
      { id: 14, code: "2251172014", name: "Đặng Minh Quân", cls: "64CNTT1", score: "7.7", pass: true },
      { id: 15, code: "2251172015", name: "Hồ Thanh Tâm", cls: "64HTTT1", score: "8.4", pass: true }
    ]
  };

  let currentPage = 1;
  const tbody = document.getElementById("student-tbody");
  const pagination = document.getElementById("student-pagination");
  const prevItem = document.getElementById("page-prev");
  const nextItem = document.getElementById("page-next");

  if (!tbody || !pagination) return;

  const renderRow = (student) => {
    const statusBadge = student.pass
      ? '<span class="badge theme-success">Đạt</span>'
      : '<span class="badge theme-warning">Thi lại</span>';

    return `
      <tr>
        <td>${student.id}</td>
        <td>${student.code}</td>
        <td>${student.name}</td>
        <td class="col-class">${student.cls}</td>
        <td class="text-center">${student.score}</td>
        <td>${statusBadge}</td>
      </tr>
    `;
  };

  const renderPage = (page) => {
    currentPage = page;
    const rows = STUDENT_PAGES[page] || STUDENT_PAGES[1];
    tbody.innerHTML = rows.map(renderRow).join("");

    pagination.querySelectorAll(".page-item").forEach((li) => {
      li.classList.remove("active");
      const link = li.querySelector("a.page-link");
      if (link) link.removeAttribute("aria-current");
    });

    const activeLink = pagination.querySelector(`[data-page="${page}"]`);
    if (activeLink) {
      activeLink.parentElement.classList.add("active");
      activeLink.setAttribute("aria-current", "page");
    }

    prevItem.classList.toggle("disabled", page <= 1);
    nextItem.classList.toggle("disabled", page >= 3);
  };

  pagination.addEventListener("click", (event) => {
    const link = event.target.closest("a.page-link");
    if (!link) return;
    event.preventDefault();

    const target = link.dataset.page;
    if (target === "prev" && currentPage > 1) {
      renderPage(currentPage - 1);
    } else if (target === "next" && currentPage < 3) {
      renderPage(currentPage + 1);
    } else if (/^[1-3]$/.test(target)) {
      renderPage(Number(target));
    }
  });
})();
