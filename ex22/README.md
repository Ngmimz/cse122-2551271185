# Bài 22 — Chế độ Sáng / Tối (CSS Variables + JavaScript)

## Mô tả
Trang web minh họa tính năng chuyển đổi giao diện **Sáng / Tối** bằng **CSS Variables** (`:root` và `body.dark` / `body.toi`) kết hợp **JavaScript** (`classList.toggle`, `localStorage`) và hiệu ứng chuyển màu mượt mà (`transition`).

## Cấu trúc thư mục
```text
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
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
2. Mở tệp `ex22/index.html` trên trình duyệt.
3. Nhấn nút công tắc ở góc trên bên phải để chuyển qua lại giữa chế độ Sáng và chế độ Tối.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `article`, `footer`, `role="switch"`)
- CSS3 (CSS Variables trong `:root`, `transition`, CSS Grid, Responsive)
- JavaScript (`classList.toggle`, `localStorage`, `matchMedia`)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
