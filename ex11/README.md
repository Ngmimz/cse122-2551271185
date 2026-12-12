# Bài 11 — Thư viện ảnh Việt Nam (`figure` / `figcaption`)

## Mô tả
Trang thư viện ảnh nền tối (`#0F172A`) trưng bày **6 danh thắng tiêu biểu của Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) bằng thẻ ngữ nghĩa `<figure>` / `<figcaption>` và bố cục lưới CSS Grid 3 cột phản hồi (responsive).

## Cấu trúc thư mục
```text
ex11/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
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
2. Mở tệp `ex11/index.html` trực tiếp trên trình duyệt (Chrome, Edge, Firefox).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `figure`, `figcaption`, `footer`, `loading="lazy"`, `decoding="async"`, `width`/`height`)
- CSS3 (CSS Variables đặt tên tiếng Anh, CSS Grid 3 cột, `aspect-ratio`, hiệu ứng hover `translateY` + `box-shadow`, Responsive `@media`)

## Ảnh chụp giao diện
![Demo Bài 11](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
