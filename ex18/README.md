# Bài 18 — Trang bài viết kèm danh sách (CSS3)

## Mô tả
Trang bài viết giới thiệu món **Bông điên điển** mùa nước nổi miền Tây, áp dụng kỹ thuật chữ cái đầu lớn (`::first-letter`), ảnh nổi bên phải (`float: right`) bo góc, và khung danh sách đặc sản **Hương vị miền Nam** chia 2 cột (`columns: 2`) với biểu tượng đầu dòng `icon_list_c.gif`.

## Cấu trúc thư mục
```text
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── Diendien.jpg
│   └── icon_list_c.gif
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
2. Mở tệp `ex18/index.html` trên trình duyệt.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `article`, `figure`, `section`, `footer`)
- CSS3 (`::first-letter`, `float`, `columns: 2`, CSS Variables, Responsive, Dark Mode)

## Ảnh chụp giao diện
| Chế độ Sáng (Light Mode) | Chế độ Tối (Dark Mode) |
| :---: | :---: |
| ![Demo Light](screenshots/demo.png) | ![Demo Dark](screenshots/demo-dark.png) |

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
