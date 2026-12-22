# Bài 27 — Trang Danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6)

## Mô tả
Trang **Danh lam thắng cảnh** sử dụng **Bootstrap 6 (`v6.0.0-alpha.2`)** với lưới 3 thẻ `Card` (`row g-7`, `col-12 sm:col-6 lg:col-4`), hộp thoại chuẩn HTML5 `<dialog class="dialog" id="md">` (`data-bs-toggle="dialog"`, lắng nghe sự kiện `show.bs.dialog` qua `<script type="module">` inline để hiển thị lịch trình & giá vé từ `data-info`) và khối `Accordion` dạng `<details class="accordion-item" name="ac">` / `<summary class="accordion-header">` kèm `svg.accordion-icon`.

## Cấu trúc thư mục
```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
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
2. Mở tệp `ex27/index.html` trên trình duyệt hiện đại (Chrome/Edge 130+, Firefox 132+, Safari 18+).
3. Nhấn nút **Chi tiết** trên từng thẻ để mở `<dialog id="md">` xem lịch trình & giá vé; nhấn các mục Accordion để đóng/mở tự động.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `article`, `dialog`, `details`, `summary`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (`bg-1`, `h2.text-center.fg-danger`, `row g-7`, `card-text fg-3`, `dialog`, `accordion theme-primary`)
- CSS3 (`:root`, `.card-img-top { height: 175px; object-fit: cover; }`, `@media` responsive & dark mode)
- JavaScript ES Module inline (`show.bs.dialog` + `event.relatedTarget`)

## Ảnh chụp giao diện
![Demo giao diện Bài 27 Danh lam thắng cảnh Bootstrap 6 (1280x900)](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
