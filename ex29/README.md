# Bài 29 — Bảng dữ liệu & Phân trang (Bootstrap 6)

## Mô tả
Trang **Danh sách sinh viên** sử dụng **Bootstrap 6 (`v6.0.0-alpha.2`)** với bảng phản hồi `table-responsive` (`table-striped table-hover align-middle`, đầu bảng `table-dark`), huy hiệu trạng thái (`bg-success` Đạt / `bg-warning text-dark` Thi lại) và thanh phân trang tương tác 3 trang bằng JavaScript (`js/script.js`).

## Cấu trúc thư mục
```text
ex29/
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
2. Mở tệp `ex29/index.html` trên trình duyệt.
3. Nhấn các nút trang `1`, `2`, `3` hoặc `«`, `»` để chuyển trang dữ liệu sinh viên.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `table`, `nav`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (Table, Badge, Pagination)
- JavaScript (`js/script.js` chuyển đổi dữ liệu bảng theo trang)

## Ảnh chụp giao diện
![Demo Bài 29](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
