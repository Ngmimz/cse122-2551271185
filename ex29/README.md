# Bài 29 — Bảng kết quả học tập & Phân trang (Bootstrap 6)

## Mô tả
Trang **Bảng kết quả học tập** (huy hiệu `Học kỳ 2 - 2026`) xây dựng theo chuẩn **Bootstrap 6 (`v6.0.0-alpha.2`)**, bọc trong `.card.shadow-sm` > `.card-body.p-7` trên nền `body.bg-1`, sử dụng đầu bảng `<thead data-bs-theme="dark">`, huy hiệu trạng thái `theme-success` (*Đạt*) / `theme-warning` (*Thi lại*), huy hiệu học kỳ `badge badge-lg theme-primary` và thanh phân trang tương tác (*Trước*, `1`, `2`, `3`, *Sau*) có cập nhật `aria-current="page"`.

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
2. Mở tệp `ex29/index.html` trên trình duyệt hiện đại (hoặc chạy `npm start` trong thư mục `ex29`).
3. Nhấn các nút `Trước`, `1`, `2`, `3`, `Sau` để chuyển trang dữ liệu sinh viên.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `table`, `nav`, `footer`, `aria-current="page"`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (`bg-1`, `card-body p-7`, `thead[data-bs-theme="dark"]`, `badge badge-lg theme-primary`, `badge theme-success/theme-warning`, `pagination`)
- CSS3 (`:root`, Flexbox `justify-content`/`align-items`, `@media (max-width: 576px)`, Dark Mode `prefers-color-scheme`)
- JavaScript ES6 (`js/script.js` dùng template literal & `map().join("")`)

## Ảnh chụp giao diện
![Demo giao diện Bài 29 Bảng kết quả học tập Bootstrap 6 (1280x900)](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
