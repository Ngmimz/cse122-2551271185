(function () {
  "use strict";

  const PAGES = {
    1: [
      { id: 1, code: "2251060001", name: "Nguyễn Văn An", cls: "67CNTT1", score: "8.5", pass: true },
      { id: 2, code: "2251060002", name: "Trần Thị Bình", cls: "67CNTT1", score: "7.0", pass: true },
      { id: 3, code: "2251060003", name: "Lê Minh Cường", cls: "67CNTT2", score: "5.5", pass: false },
      { id: 4, code: "2251060004", name: "Phạm Thu Dung", cls: "67KTPM1", score: "9.0", pass: true },
      { id: 5, code: "2251060005", name: "Hoàng Gia Hân", cls: "67KTPM1", score: "6.5", pass: true }
    ],
    2: [
      { id: 6, code: "2251060006", name: "Đỗ Quang Huy", cls: "67CNTT2", score: "8.0", pass: true },
      { id: 7, code: "2251060007", name: "Vũ Lan Hương", cls: "67HTTT1", score: "4.5", pass: false },
      { id: 8, code: "2251060008", name: "Bùi Đức Khang", cls: "67CNTT1", score: "7.5", pass: true },
      { id: 9, code: "2251060009", name: "Ngô Thảo Linh", cls: "67KTPM1", score: "9.2", pass: true },
      { id: 10, code: "2251060010", name: "Nguyễn Tiến Minh", cls: "67CNTT1", score: "8.8", pass: true }
    ],
    3: [
      { id: 11, code: "2251060011", name: "Phan Hải Nam", cls: "67HTTT1", score: "6.0", pass: true },
      { id: 12, code: "2251060012", name: "Trịnh Ngọc Oanh", cls: "67CNTT2", score: "5.0", pass: false },
      { id: 13, code: "2251060013", name: "Lý Hoàng Phúc", cls: "67KTPM1", score: "8.2", pass: true },
      { id: 14, code: "2251060014", name: "Đặng Minh Quân", cls: "67CNTT1", score: "7.8", pass: true },
      { id: 15, code: "2251060015", name: "Hồ Thanh Tâm", cls: "67HTTT1", score: "8.4", pass: true }
    ]
  };

  let currentPage = 1;
  const tbody = document.getElementById("student-tbody");
  const pagination = document.getElementById("student-pagination");
  const prevItem = document.getElementById("page-prev");
  const nextItem = document.getElementById("page-next");

  function renderPage(page) {
    currentPage = page;
    const rows = PAGES[page] || PAGES[1];

    tbody.innerHTML = rows
      .map(function (s) {
        const badge = s.pass
          ? '<span class="badge bg-success">Đạt</span>'
          : '<span class="badge bg-warning text-dark">Thi lại</span>';
        return (
          "<tr>" +
          "<td>" + s.id + "</td>" +
          "<td>" + s.code + "</td>" +
          "<td>" + s.name + "</td>" +
          "<td>" + s.cls + "</td>" +
          '<td class="text-center">' + s.score + "</td>" +
          "<td>" + badge + "</td>" +
          "</tr>"
        );
      })
      .join("");

    pagination.querySelectorAll(".page-item").forEach(function (li) {
      li.classList.remove("active");
    });
    const activeLink = pagination.querySelector('[data-page="' + page + '"]');
    if (activeLink) {
      activeLink.parentElement.classList.add("active");
    }

    prevItem.classList.toggle("disabled", page <= 1);
    nextItem.classList.toggle("disabled", page >= 3);
  }

  pagination.addEventListener("click", function (event) {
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
