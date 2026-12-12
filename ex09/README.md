# ex09 – Hồ sơ cá nhân (CV)

| Chế độ sáng | Chế độ tối |
|---|---|
| ![Demo](screenshots/demo.png) | ![Demo dark mode](screenshots/demo-dark.png) |

## Giới thiệu

Trang **Hồ sơ cá nhân (CV)** của **Nguyễn Văn An – Sinh viên CNTT · K67**, dựng bằng HTML5 và CSS3 theo đúng đặc tả bài tập ex09 (môn CSE122).

Đặc điểm giao diện và kỹ thuật:

- Khung CV rộng tối đa `860px`, bo góc `12px`, đổ bóng nhẹ, chia bố cục 2 cột bằng CSS Grid (`280px 1fr`).
- **Cột trái**: nền gradient xanh dương (`#1565C0` → `#0D3F7A`), vòng tròn ảnh đại diện chữ viết tắt **`NA`** đường kính `110px` (nền trắng, chữ xanh `#1565C0`), họ tên, chức danh và danh sách liên hệ có nhãn rõ ràng (`Email:`, `Điện thoại:`, `Địa chỉ:`, `GitHub:`).
- **Cột phải (`<main>`)**: gồm các mục *Giới thiệu*, *Kỹ năng* (dạng chip bo tròn), *Học vấn* (`2023 – nay`), *Liên kết* (Portfolio, Facebook, LinkedIn) và `<footer>`.
- Thứ tự phân cấp heading đúng chuẩn (`h1` → `h2`), toàn bộ biến CSS và tên class đặt bằng tiếng Anh.
- **Responsive**: dưới `600px` tự chuyển bố cục sang 1 cột.
- **Dark mode**: tự đổi nền trang và nền thẻ CV theo `@media (prefers-color-scheme: dark)`, giữ nguyên gradient cột trái.

## Cấu trúc thư mục

```
ex09/
├── index.html
├── README.md
├── package.json
├── css/
│   └── style.css
└── screenshots/
    ├── demo.png
    └── demo-dark.png
```

## Cách chạy

1. Clone repository:
   ```bash
   git clone https://github.com/Ngmimz/cse122-2551271185.git
   ```
2. Mở thư mục `ex09/`.
3. Mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc dùng extension **Live Server** trong VS Code.

Không cần cài đặt thư viện hay công cụ build.

## Công nghệ

- HTML5 ngữ nghĩa (`article`, `aside`, `header`, `main`, `section`, `footer`, `aria-label`, `aria-labelledby`)
- CSS3: CSS Variables, CSS Grid, Flexbox, Linear Gradient, Media Queries, `prefers-color-scheme`

## Tác giả

- Họ tên: Nguyễn Tiến Minh
- MSSV: 2551271185
- Môn học: CSE122
- GitHub: [Ngmimz](https://github.com/Ngmimz)
