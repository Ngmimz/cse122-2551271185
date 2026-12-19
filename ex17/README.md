# Bài 17 — Kiểm tra biểu mẫu bằng JavaScript

## Mô tả
Trang đăng ký tài khoản có kiểm tra dữ liệu trực tiếp (real-time validation) và khi gửi biểu mẫu bằng JavaScript cho 4 trường: Họ và tên, Email (Regex), Mật khẩu (tối thiểu 6 ký tự) và Xác nhận mật khẩu.

## Cấu trúc thư mục
```text
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   ├── demo.png
│   └── demo-dark.png
├── package.json
└── README.md
```

## Hướng dẫn chạy
1. Clone repository:
   ```bash
   git clone https://github.com/Ngmimz/cse122-2551271185.git
   ```
2. Mở tệp `ex17/index.html` trên trình duyệt.
3. Nhập dữ liệu vào các ô và nhấn **Đăng ký** để xem phản hồi hợp lệ (`✓`) hoặc lỗi (`✗`).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `footer`)
- CSS3 (CSS Variables, trạng thái `.is-valid`/`.is-invalid`, Responsive, Dark Mode)
- JavaScript (Regex kiểm tra email, kiểm tra độ dài và khớp mật khẩu, `preventDefault()`)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
