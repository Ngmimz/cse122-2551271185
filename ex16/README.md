# Bài 16 — Danh sách việc cần làm (JavaScript)

## Mô tả
Ứng dụng quản lý danh sách việc cần làm (To-Do List) cho phép thêm việc mới, đánh dấu hoàn thành (gạch ngang), xoá công việc và tự động đếm số việc chưa hoàn thành, có lưu trữ tự động bằng `localStorage`.

## Cấu trúc thư mục
```text
ex16/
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
2. Mở tệp `ex16/index.html` trên trình duyệt.
3. Nhập tên công việc và nhấn **Thêm**, đánh dấu checkbox để hoàn thành hoặc nhấn **Xoá**.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `footer`)
- CSS3 (CSS Variables, Flexbox, Responsive, Dark Mode)
- JavaScript (DOM manipulation, `localStorage`, cập nhật bộ đếm tức thời)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
