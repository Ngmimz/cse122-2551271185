(function () {
  "use strict";

  const TOPICS = {
    html: {
      heading: "Bài tập HTML cơ bản",
      submenu: "• Đảo chuỗi  • Phân tích chuỗi  • Tìm và thay thế",
      prompt: "Thiết kế trang web có nội dung như sau:",
      lines: [
        "Trung Tâm Tin học – ĐH KHTN",
        "Chào mừng các bạn đến với ngôn ngữ HTML"
      ]
    },
    js: {
      heading: "Bài tập Ngôn ngữ JavaScript",
      submenu: "• In lịch  • Đồng hồ số  • Máy tính đơn giản  • To-Do List",
      prompt: "Yêu cầu thực hành xử lý sự kiện và DOM bằng JavaScript:",
      lines: [
        "Xây dựng các hàm xử lý sự kiện bằng addEventListener",
        "Cập nhật giao diện động không cần tải lại trang"
      ]
    },
    objects: {
      heading: "Các đối tượng trong JavaScript",
      submenu: "• Đối tượng Date  • Đối tượng String  • Đối tượng Array  • Kiểm tra Form",
      prompt: "Thực hành thao tác với các đối tượng chuẩn trong JavaScript:",
      lines: [
        "Sử dụng Date để lấy ngày giờ hiện tại và thứ trong tuần",
        "Sử dụng biểu thức chính quy (RegExp) để kiểm tra dữ liệu biểu mẫu"
      ]
    },
    css: {
      heading: "CSS và bố cục hiện đại",
      submenu: "• CSS Grid  • Flexbox  • CSS Variables  • Responsive & Dark Mode",
      prompt: "Thiết kế bố cục web linh hoạt không dùng bảng (table):",
      lines: [
        "Chia 4 vùng trang bằng grid-template-areas",
        "Tự động xếp 1 cột trên màn hình di động với @media"
      ]
    }
  };

  const buttons = document.querySelectorAll(".menu-item");
  const headingEl = document.getElementById("topic-heading");
  const submenuEl = document.getElementById("sub-menu");
  const contentEl = document.getElementById("exercise-content");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.dataset.topic;
      const data = TOPICS[key];
      if (!data) return;

      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      headingEl.textContent = data.heading;
      submenuEl.textContent = data.submenu;

      contentEl.innerHTML =
        '<p class="prompt-label">' +
        data.prompt +
        '</p><div class="sample-output">' +
        data.lines.map(function (line) { return "<p>" + line + "</p>"; }).join("") +
        "</div>";
    });
  });
})();
