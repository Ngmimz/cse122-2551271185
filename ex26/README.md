# Bài 26 — Form đăng ký tham gia CLB Lập trình Web (Bootstrap 6)

## Mô tả
Biểu mẫu **Đăng ký tham gia CLB Lập trình Web** xây dựng đồng bộ theo **Bootstrap 6 (`v6.0.0-alpha.2`)** gồm 6 hàng trường (`hoTen`, `maSv`, `email`, `lop`, nhóm radio `Kỹ năng yêu thích` `name="kn"`, `textarea` `Mục tiêu tham gia`, checkbox cam kết và nút `Nhập lại`/`Đăng ký`), kiểm tra hợp lệ bằng `data-bs-validate` và hiển thị kết quả động trong `#ketQua`.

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
2. Mở tệp `ex26/index.html` trên trình duyệt hiện đại (hoặc chạy `npm start` trong thư mục `ex26`).
3. Điền thông tin và nhấn **Đăng ký** để xem thông báo kết quả động trong hộp `#ketQua`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `article`, `header`, `form`, `fieldset`, `legend`, `footer`, `aria-describedby`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (`bg-1 py-7`, `p-7`, `bg-success fg-contrast-success fs-lg`, `row g-5`, `md:col-6 form-field`, `form-control`, `input.radio`, `input.check`, `btn-solid theme-secondary/theme-success`, `alert theme-success`)
- CSS3 (`.club-card { max-width: 720px; }`, `flex-wrap: wrap`, CSS Variables, Responsive & Dark Mode)
- JavaScript (`js/script.js` đọc `FormData` và xuất chuỗi kết quả động vào `#ketQua`)

## Ảnh chụp giao diện
![Demo giao diện Form đăng ký tham gia CLB Lập trình Web Bootstrap 6 (1280x900)](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
