# Bài 12 — In lịch (JavaScript)

## Mô tả
Ứng dụng web cho phép người dùng nhập **Ngày, Tháng, Năm** và nhấn nút **In lịch** để hiển thị tờ lịch tương ứng (năm, tháng, ngày, thứ trong tuần) cùng lời chào tự động theo khung giờ hệ thống (buổi sáng / buổi chiều / buổi tối).

## Cấu trúc thư mục
```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── Nen.gif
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
2. Mở tệp `ex12/index.html` trực tiếp trên trình duyệt (Chrome, Edge, Firefox).
3. Nhập Ngày, Tháng, Năm mong muốn và nhấn **In lịch** (hoặc nhấn **Hôm nay** để lấy ngày hiện tại).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS Variables, Grid, Responsive, Dark Mode `prefers-color-scheme`)
- JavaScript (`Date`, `getDay()`, `getMonth()`, `getHours()`, kiểm tra ngày hợp lệ)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
