# Bài 21 — Bố cục trang 4 vùng (CSS Grid)

## Mô tả
Xây dựng bố cục trang web 4 vùng hiện đại bằng **CSS Grid** (`grid-template-areas`) thay thế hoàn toàn bố cục bảng: Banner trên cùng (`Nen_banner.jpg` + `LogoTT.gif`), thanh điều hướng trái gradient đỏ, vùng nội dung chính ở giữa có thanh danh mục con màu vàng, và cột quảng cáo bên phải (`Qcao01.gif`, `Qcao02.gif`).

## Cấu trúc thư mục
```text
ex21/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Nen6.GIF
│   ├── Qcao01.gif
│   └── Qcao02.gif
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
2. Mở tệp `ex21/index.html` trên trình duyệt.
3. Nhấn các mục trong menu bên trái để xem nội dung tương ứng thay đổi.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `nav`, `main`, `article`, `aside`, `footer`)
- CSS3 (CSS Grid 4 vùng, `linear-gradient`, Responsive 1 cột trên mobile, Dark Mode)
- JavaScript (Chuyển đổi chủ đề bài tập động theo menu)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
