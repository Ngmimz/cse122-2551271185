# Bài 13 — Đồng hồ số (JavaScript)

## Mô tả
Đồng hồ kỹ thuật số hiển thị giờ, phút, giây (`hh:mm:ss`) bằng các tệp hình ảnh chữ số (`00.gif` – `09.gif`, `haicham.gif`), tự động cập nhật mỗi giây bằng `setInterval` kết hợp lời chào theo thời gian hệ thống.

## Cấu trúc thư mục
```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif ... 09.gif
│   └── haicham.gif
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
2. Mở `ex13/index.html` trên trình duyệt.
3. Quan sát đồng hồ tự động chạy theo thời gian thực và hiển thị lời chào tương ứng.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `footer`)
- CSS3 (CSS Variables, Flexbox, Responsive, Dark Mode)
- JavaScript (`Date`, `setInterval`, tách chữ số hàng chục/hàng đơn vị)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
