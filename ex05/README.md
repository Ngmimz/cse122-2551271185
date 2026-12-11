# ex05 – Công ty Hoa tươi Nhân Ái

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Description

Trang web tĩnh giới thiệu **Công ty Hoa tươi Nhân Ái**, dựng bằng HTML5 và CSS3 theo đúng
đặc tả bài tập ex05 (môn CSE122).

Đặc điểm giao diện:

- Tiêu đề **Công ty Hoa tươi Nhân Ái** căn giữa, màu hồng đậm `#C2185B`.
- Bố cục 2 cột dùng CSS Grid (`220px 1fr`): cột trái hiển thị ảnh `images/Rose.gif`,
  cột phải gồm hai mục **1. Giới thiệu** (danh sách ô vuông) và **2. Liên hệ** (danh sách hình tròn).
- Nhãn mục nền hồng nhạt `#FFC0CB`, chữ đen đậm; dòng bản quyền gạch chân màu xanh dương `#0000EE`.
- Dùng thẻ HTML5 ngữ nghĩa (`main`, `header`, `section` có `aria-labelledby`, `footer`) và tên class tiếng Anh.
- Khai báo `width`/`height`, `loading="lazy"` và `decoding="async"` cho ảnh để tránh nhảy bố cục.
- **Responsive**: màn hình dưới `600px` tự động chuyển bố cục 2 cột sang 1 cột (`grid-template-columns: 1fr`).
- **Dark mode**: tự chuyển sang bảng màu tối qua `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```
ex05/
├── index.html
├── README.md
├── package.json
├── css/
│   └── style.css
├── images/
│   └── Rose.gif
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/Ngmimz/cse122-2551271185.git
   ```
2. Mở thư mục `ex05/`.
3. Mở tệp `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng extension
   **Live Server** trong VS Code.

Không cần cài thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa (`main`, `header`, `section`, `footer`, `aria-labelledby`)
- CSS3: CSS Variables, CSS Grid, Media Queries, `prefers-color-scheme`

## Author

- Họ tên: Nguyễn Tiến Minh
- MSSV: 2551271185
- Môn học: CSE122
- GitHub: [Ngmimz](https://github.com/Ngmimz)
