# ex04 – Đà Nẵng, thành phố đáng sống

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Description

Trang bài viết giới thiệu **Đà Nẵng – thành phố đáng sống**, dựng bằng HTML5 và CSS3
theo đặc tả bài tập ex04 (môn CSE122).

Đặc điểm giao diện:

- Tiêu đề h1 viết hoa, màu xanh dương `#1565C0`, phụ đề xuống dòng nhỏ hơn.
- Ảnh banner bọc trong `figure` kèm `figcaption`, toàn chiều rộng, tỉ lệ cố định bằng `aspect-ratio` (cao khoảng 280px trên
  máy tính), `object-fit: cover`, bo góc; khai báo `width`/`height`, `loading="lazy"`.
- Hiệu ứng **`transform: scale(1.02)`** khi rê chuột vào ảnh, có `transition` mượt.
- **Drop cap** chữ cái đầu mỗi đoạn màu đỏ `#C62828`, cỡ 3rem (2.4rem trên mobile).
- Tiêu đề phụ (`h2.subheading`) nền xanh dương, chữ trắng, căn phải.
- Class đặt tên tiếng Anh: `.article`, `.banner`, `.subheading`.
- Màu sắc khai báo bằng biến CSS trong `:root`.
- HTML ngữ nghĩa: `header` cho tiêu đề, mỗi phần nội dung là một `section`, `footer` cuối bài.
- Responsive: media query cho màn hình dưới 600px.
- **Dark mode**: tự chuyển sang nền tối khi hệ điều hành/trình duyệt bật chế độ tối
  (`@media (prefers-color-scheme: dark)`); chế độ sáng giữ đúng màu theo đặc tả.

## Cấu trúc thư mục

```
ex04/
├── index.html
├── README.md
├── package.json
├── css/
│   └── style.css
├── images/
│   └── danang.jpg
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Installation

```bash
git clone https://github.com/Ngmimz/cse122-2551271185.git
```

Không cần cài thư viện hay công cụ build.

## Usage

1. Mở thư mục `ex04/`.
2. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng
   extension **Live Server** trong VS Code.
3. Rê chuột vào ảnh banner để xem hiệu ứng phóng to.

**Demo trực tiếp (GitHub Pages, nếu đã bật):** https://ngmimz.github.io/cse122-2551271185/ex04/

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `article`, `header`, `section`, `figure`, `figcaption`, `footer`)
- CSS3: biến CSS, `object-fit`, `::first-letter`, `transform`, `transition`, media query

## Author / Contact

- Họ tên: Nguyễn Tiến Minh
- MSSV: 2551271185
- Môn học: CSE122
- GitHub: [Ngmimz](https://github.com/Ngmimz)
