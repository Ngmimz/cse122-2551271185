# Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)

## Mô tả
Trang du lịch **CSE.TLU Travel** được xây dựng bằng thư viện **Bootstrap 6 (`v6.0.0-alpha.2`)** gồm thanh điều hướng `navbar` màu xanh dương có nút thu gọn responsive trên di động, khối Hero *Khám phá Việt Nam*, lưới 3 thẻ điểm đến (Vịnh Hạ Long, Thác Bản Giốc, Fansipan) bằng hệ thống Grid 12 cột và chân trang nền tối.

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
2. Mở tệp `ex25/index.html` trên trình duyệt (cần kết nối Internet để tải CDN Bootstrap 6).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** qua jsDelivr CDN (Navbar, Grid `row g-4` / `col-md-4`, Card, Button)
- CSS3 tùy biến (`object-fit: cover`, hiệu ứng hover nâng thẻ)

## Ảnh chụp giao diện
![Demo Bài 25](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
