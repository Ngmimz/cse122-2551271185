# Bài 28 — Carousel Overlay & Tabs (Bootstrap 6)

## Mô tả
Trang **Khám phá điểm đến** xây dựng theo chuẩn **Bootstrap 6 (`v6.0.0-alpha.2`)** với thành phần trình chiếu ảnh tự động `div#trinh.carousel.carousel-overlay.slide` (`data-bs-autoplay="true"`, hàng điều khiển `.carousel-overlay-controls` gồm nút `prev`/`next` và thanh chỉ mục `.carousel-indicators`, 3 slide: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc) cùng bộ chuyển tab `nav-pills` (`#t1`, `#t2`, `#t3`).

## Cấu trúc thư mục
```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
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
2. Mở tệp `ex28/index.html` trên trình duyệt hiện đại (hoặc chạy `npm start` trong thư mục `ex28`).
3. Bấm nút `Trước` / `Tiếp`, thanh chỉ mục trên Carousel và 3 tab *Giới thiệu*, *Lịch trình*, *Chi phí* để kiểm tra tương tác.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (`carousel-overlay`, `carousel-overlay-controls`, `data-bs-autoplay="true"`, `nav-pills`, `data-bs-toggle="tab"`, `bg-1`, `bg-body`, `mt-9`, `p-7`)
- CSS3 (`:root`, `.bg-1`, `.container { max-width: 900px; }`, `@media` responsive & dark mode)

## Ảnh chụp giao diện
![Demo giao diện Bài 28 Carousel Overlay và Tabs Bootstrap 6 (1280x900)](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
