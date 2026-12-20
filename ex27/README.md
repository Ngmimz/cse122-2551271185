# Bài 27 — Trang sản phẩm / địa danh với Card, Modal & Accordion (Bootstrap 6)

## Mô tả
Trang **Danh lam thắng cảnh** sử dụng **Bootstrap 6 (`v6.0.0-alpha.2`)** kết hợp 3 thành phần tương tác: lưới 3 thẻ `Card` (Hang Sơn Đoòng, ĐBSCL, Động Phong Nha), hộp thoại `Modal` hiển thị thông tin chi tiết động theo từng địa danh và khối `Accordion` (Kinh nghiệm du lịch, Chi phí dự kiến).

## Cấu trúc thư mục
```text
ex27/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   └── demo.png
├── package.json
└── README.md
```

## Hướng dẫn chạy
1. Clone repository:
   ```bash
   git clone https://github.com/Ngmimz/cse122-2551271185.git
   ```
2. Mở tệp `ex27/index.html` trên trình duyệt.
3. Nhấn nút **Chi tiết** trên từng thẻ để mở Modal và nhấn các mục trong Accordion để đóng/mở nội dung.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `article`, `footer`)
- **Bootstrap 6 (`6.0.0-alpha.2`)** (Card, Modal, Accordion, Grid `col-sm-6 col-lg-4`)
- JavaScript (`js/script.js` cập nhật nội dung Modal động theo thẻ được chọn)

## Ảnh chụp giao diện
![Demo Bài 27](screenshots/demo.png)

## Tác giả
- **Họ và tên:** Nguyễn Tiến Minh
- **MSSV:** 2551271185
- **Môn học:** CSE122 — Công nghệ Web
