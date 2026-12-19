# Bài 14 — Trang 6 kỳ quan thiên nhiên Việt Nam

## Mô tả
Trang web giới thiệu **6 kỳ quan thiên nhiên Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) theo bố cục lưới 3 cột phản hồi (responsive), có banner xanh lá chữ vàng và hộp thoại xem ảnh phóng to (lightbox) bằng JavaScript.

## Cấu trúc thư mục
```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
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
2. Mở tệp `ex14/index.html` trên trình duyệt.
3. Nhấn vào từng thẻ kỳ quan để mở cửa sổ xem ảnh lớn hơn.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `article`, `figure`, `figcaption`, `footer`)
- CSS3 (CSS Grid 3 cột, Responsive `@media`, Dark Mode)
- JavaScript (DOM Events, Lightbox modal, hỗ trợ phím `Escape`)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
