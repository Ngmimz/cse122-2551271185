# Bài 20 — Hiệu ứng ảnh với CSS Filter

## Mô tả
Trang giao diện tối (`#111518` / `#1C2226`) trình diễn **13 hiệu ứng ảnh** bằng CSS `filter`, `transform`, `box-shadow` và SVG `<filter>` (`feTurbulence` + `feDisplacementMap`): `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.

## Cấu trúc thư mục
```text
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── hoahong.gif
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
2. Mở tệp `ex20/index.html` trên trình duyệt.
3. Nhấn các nút hiệu ứng để chuyển đổi ngay lập tức (nhấn lại nút đang bật để xem ảnh gốc).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `figure`, `section`, `footer`) & SVG Filter
- CSS3 (`filter`, `transform`, `background-clip: text`, Flexbox, Responsive)
- JavaScript (Bật/tắt lớp CSS hiệu ứng và cập nhật trạng thái nút đang chọn)

## Ảnh chụp giao diện
![Demo Bài 20](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
