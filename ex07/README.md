# ex07 – Khuyến mãi Double Rich

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Description

Trang thông báo **Chương trình khuyến mãi dầu gội Double Rich**, dựng bằng HTML5 và CSS3
theo đúng đặc tả bài tập ex07 (môn CSE122).

Đặc điểm giao diện:

- Khung chương trình khuyến mãi rộng tối đa `860px`, đổ bóng nhẹ, căn giữa trang.
- Tiêu đề chính nền đỏ `#C8102E` chữ trắng, tiêu đề phụ `h2` nền hồng nhạt `#FBE3E8` chữ đỏ in hoa.
- Bố cục 2 cột dùng CSS Grid (`1fr 1px 1fr`) có đường kẻ dọc ngăn cách:
  - **Cột trái**: ảnh sản phẩm `images/DoubleRich.jpg` (`float: right`) kèm mục *Sản phẩm khuyến mãi* và *Đối tượng tham gia*.
  - **Cột phải**: mục *Cách thức nhận giải*.
- HTML5 ngữ nghĩa (`main`, `article`, `header`, `section` với `aria-labelledby`), favicon (`images/favicon.svg`), thẻ `meta description`, khai báo `width`/`height` và `loading="lazy"` cho ảnh.
- Tên class đặt nhất quán bằng tiếng Anh.
- **Responsive**: dưới `600px` tự động chuyển bố cục sang 1 cột.
- **Dark mode**: tự chuyển sang bảng màu tối qua `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```
ex07/
├── index.html
├── README.md
├── package.json
├── css/
│   └── style.css
├── images/
│   ├── DoubleRich.jpg
│   └── favicon.svg
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Installation & Usage

1. Clone repository:
   ```bash
   git clone https://github.com/Ngmimz/cse122-2551271185.git
   ```
2. Mở thư mục `ex07/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng extension **Live Server** trong VS Code.

Không cần cài đặt thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `article`, `header`, `section`, `aria-labelledby`)
- CSS3: CSS Variables, CSS Grid, Float, Media Queries, `prefers-color-scheme`

## Author

- Họ tên: Nguyễn Tiến Minh
- MSSV: 2551271185
- Môn học: CSE122
- GitHub: [Ngmimz](https://github.com/Ngmimz)
