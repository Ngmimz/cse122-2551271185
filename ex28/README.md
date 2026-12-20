# Bài 28 — Carousel & Tabs (Bootstrap 6)

## Mô tả
Trang **Khám phá điểm đến** sử dụng **Bootstrap 6 (`v6.0.0-alpha.2`)** với thành phần trình chiếu ảnh tự động `Carousel` (3 slide kèm chú thích, nút điều hướng và thanh chỉ báo) cùng hệ thống chuyển tab `nav-pills` (*Giới thiệu*, *Lịch trình*, *Chi phí*) không cần tải lại trang.

## Cấu trúc thư mục
```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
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
2. Mở tệp `ex28/index.html` trên trình duyệt.
3. Dùng mũi tên trái/phải trên Carousel để chuyển ảnh và nhấn các tab bên dưới để xem nội dung.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (Carousel `data-bs-ride="carousel"`, Nav Pills & Tab Content)
- CSS3 tùy biến (`height: 360px`, `object-fit: cover`, lớp phủ gradient chú thích)

## Ảnh chụp giao diện
![Demo Bài 28](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
