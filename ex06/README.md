# ex06 – Các món ngon Hà Nội

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Description

Trang web tĩnh giới thiệu bảng **Các món ngon Hà Nội**, dựng bằng HTML5 và CSS3 theo
đúng đặc tả bài tập ex06 (môn CSE122).

Đặc điểm giao diện:

- Nền trang tông kem ấm `#FAF3E0`, tiêu đề chính màu cam đậm `#E65100` căn giữa.
- Bố cục 2 cột dùng CSS Grid (`340px 1fr`): cột trái hiển thị ảnh `images/Bat.gif`,
  cột phải hiển thị bảng 8 món ăn đặc sản Hà Nội có sọc ngựa vằn (`nth-child(even)`).
- Dùng thẻ HTML5 ngữ nghĩa (`main`, `header`, `section`, `figure`) và thuộc tính `scope="col"` cho tiêu đề bảng.
- Khai báo `width`/`height`, `loading="lazy"` và `decoding="async"` cho ảnh để tránh nhảy bố cục.
- **Responsive**: dưới `768px` bố cục tự chuyển sang 1 cột để tránh tràn ngang trên thiết bị di động.
- **Dark mode**: tự chuyển sang bảng màu tối qua `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```
ex06/
├── index.html
├── README.md
├── package.json
├── css/
│   └── style.css
├── images/
│   └── Bat.gif
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Installation

```bash
git clone https://github.com/Ngmimz/cse122-2551271185.git
```

Không cần cài đặt thư viện hay công cụ build.

## Usage

1. Mở thư mục `ex06/`.
2. Mở `index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox...) hoặc dùng extension
   **Live Server** trong VS Code.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `header`, `section`, `figure`, `table`)
- CSS3: CSS Variables, CSS Grid, Media Queries, `prefers-color-scheme`

## Author / Contact

- Họ tên: Nguyễn Tiến Minh
- MSSV: 2551271185
- Môn học: CSE122
- GitHub: [Ngmimz](https://github.com/Ngmimz)
