# Bài 25 — Trang du lịch với Navbar Drawer & Grid (Bootstrap 6)

## Mô tả
Trang du lịch **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (`v6.0.0-alpha.2`)** với thanh điều hướng `navbar` kết hợp thành phần `<dialog class="drawer drawer-end" id="menu">` (`Trang chủ`, `Điểm đến`, `Liên hệ`), khối Hero *Khám phá Việt Nam*, lưới 3 thẻ điểm đến (`row g-7`, `col-12 md:col-4`, `h5.card-title`) và footer `.bg-black.fg-white`.

## Cấu trúc thư mục
```text
ex25/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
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
2. Mở tệp `ex25/index.html` trên trình duyệt hiện đại (Chrome/Edge 130+, Firefox 132+, Safari 18+).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `nav`, `dialog`, `main`, `section`, `article`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** qua jsDelivr CDN (Navbar Drawer `data-bs-toggle="drawer"`, Grid `row g-7`, `bg-1`, `fs-3xl`, `fg-3`, `bg-black fg-white`)
- CSS3 tùy biến (`.card-img-top`, `@media (min-width: 768px)`, `@media (min-width: 1024px)`)

## Ảnh chụp giao diện
![Demo Bài 25](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
