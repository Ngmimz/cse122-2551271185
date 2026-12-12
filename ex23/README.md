# Bài 23 — Thư viện ảnh hiệu ứng Hover (CSS3)

## Mô tả
Thư viện ảnh 6 danh lam thắng cảnh Việt Nam hiển thị theo lưới 3 cột (`CSS Grid`), tích hợp hiệu ứng phóng to mượt (`transform: scale(1.12); transition: 0.4s`) và lớp phủ chú thích gradient tối ở cạnh dưới khi rê chuột.

## Cấu trúc thư mục
```text
ex23/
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
2. Mở tệp `ex23/index.html` trên trình duyệt và rê chuột lên từng ảnh để quan sát hiệu ứng.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `figure`, `figcaption`, `footer`)
- CSS3 (`CSS Grid`, `aspect-ratio`, `overflow: hidden`, `transform: scale`, `linear-gradient`, Responsive, Dark Mode)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
