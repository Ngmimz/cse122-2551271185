# Bài 26 — Form đăng ký với Bootstrap 6

## Mô tả
Biểu mẫu **Đăng ký tham gia CLB Lập trình Web** xây dựng bằng **Bootstrap 6 (`v6.0.0-alpha.2`)** với bố cục lưới `row g-3` / `col-md-6`, các thành phần `form-control`, `form-select`, `form-check-inline`, checkbox cam kết và kiểm tra hợp lệ (`was-validated`) bằng JavaScript (`js/script.js`).

## Cấu trúc thư mục
```text
ex26/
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
2. Mở tệp `ex26/index.html` trên trình duyệt.
3. Điền đầy đủ thông tin và nhấn **Đăng ký** để xem phản hồi kiểm tra biểu mẫu.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `article`, `header`, `form`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** qua jsDelivr CDN (Card, Grid, Form Controls, Validation)
- JavaScript (`js/script.js` xử lý `checkValidity()` và trạng thái `was-validated`)

## Ảnh chụp giao diện
![Demo Bài 26](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
