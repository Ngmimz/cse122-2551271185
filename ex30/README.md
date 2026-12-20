# Bài 30 — Bảng điều khiển quản trị (Bootstrap 6 Dashboard)

## Mô tả
Giao diện **Bảng điều khiển CSE.TLU Admin** được xây dựng bằng **Bootstrap 6 (`v6.0.0-alpha.2`)** với thanh bên trái nền tối (`bg-dark`, rộng `230px`, tự thu gọn trên di động), 4 thẻ thống kê kèm thanh tiến độ (`Progress`) và danh sách **Tiến độ theo chương** có huy hiệu phần trăm theo màu trạng thái.

## Cấu trúc thư mục
```text
ex30/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   └── demo.png
├── package.json
└── README.md
```

## Hướng dẫn chạy
1. Clone repository:
   ```bash
   git clone https://github.com/Ngmimz/cse122-2551271185.git
   ```
2. Mở tệp `ex30/index.html` trên trình duyệt.
3. Nhấn các mục menu bên trái hoặc nút **Xuất báo cáo** để xem tương tác.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`aside`, `nav`, `main`, `header`, `section`, `article`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (Flexbox Dashboard, Nav Pills, Card, Progress, List Group, Badge)
- JavaScript (`js/script.js` chuyển mục menu và hiển thị thông báo xuất báo cáo)

## Ảnh chụp giao diện
![Demo Bài 30](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
