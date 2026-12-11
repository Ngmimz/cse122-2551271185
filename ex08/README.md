# ex08 – Ai? Cái gì? Ở đâu?

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Description

Trang tin tổng hợp **Ai? Cái gì? Ở đâu?** với menu điều hướng các chuyên mục (Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc), dựng bằng HTML5, CSS3 và JavaScript theo đúng đặc tả bài tập ex08 (môn CSE122).

Đặc điểm giao diện và kỹ thuật:

- Màu chủ đạo `#1668C1` cho tiêu đề, thanh chuyên mục và liên kết.
- Bố cục 2 cột dùng CSS Grid (`210px 1fr`): cột trái là thanh menu điều hướng (`<nav>`), cột phải là nội dung các `<section>` tương ứng (bao gồm đầy đủ mục `#du-lich`).
- Liên kết **Về đầu trang** đặt ở cuối mỗi `<section>` (ngoài thẻ `<article>`).
- Toàn bộ ảnh trong `images/` đặt tên chữ thường đúng đặc tả (`traucau.jpg`, `comtrua.jpg`, `suc_khoe_03.jpg`, `nosmoke.jpg`, `am_thuc.jpg`, `nhac_thieu_nhi.jpg`, `nhac_dan_ca.jpg`) và khai báo đầy đủ `width`/`height`, `loading="lazy"`.
- Tệp `js/main.js` xử lý cuộn mượt và đánh dấu chuyên mục đang chọn trên menu.
- Có `aria-label`, `aria-labelledby`, `<footer>`, responsive dưới `600px` và **Dark mode** (`prefers-color-scheme: dark`).

## Cấu trúc thư mục

```
ex08/
├── index.html
├── README.md
├── package.json
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── am_thuc.jpg
│   ├── comtrua.jpg
│   ├── nhac_dan_ca.jpg
│   ├── nhac_thieu_nhi.jpg
│   ├── nosmoke.jpg
│   ├── suc_khoe_03.jpg
│   └── traucau.jpg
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

1. Mở thư mục `ex08/`.
2. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng extension **Live Server** trong VS Code.
3. Nhấn vào từng mục ở menu bên trái để cuộn mượt đến chuyên mục tương ứng, nhấn **Về đầu trang** để quay lại đầu trang.

## Công nghệ

- HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`, `aria-label`, `aria-labelledby`)
- CSS3: CSS Variables, CSS Grid, Float, Media Queries, `prefers-color-scheme`
- JavaScript (ES6): cuộn mượt và đánh dấu mục menu đang xem

## Author

- Họ tên: Nguyễn Tiến Minh
- MSSV: 2551271185
- Môn học: CSE122
- GitHub: [Ngmimz](https://github.com/Ngmimz)
