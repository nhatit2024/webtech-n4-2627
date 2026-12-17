# Khám phá Mỹ Tho — Website du lịch tĩnh

Website du lịch **Mỹ Tho** (Đồng Tháp) phục vụ đồ án môn **Công nghệ Web**, thực hiện bởi nhóm 2 sinh viên.

- **Website live:** https://nhatit2024.github.io/webtech-n4-2627/
- **Công nghệ:** HTML5, CSS3, JavaScript thuần (DOM + sự kiện), Bootstrap 5.3.3 (CDN), Bootstrap Icons, Google Fonts.
- **Triển khai:** GitHub Pages (nhánh `main`, thư mục gốc). Toàn bộ trang là HTML tĩnh, không cần build tool hay backend.

## Thành viên và phân công

| Thành viên | Phụ trách | Số trang | Layout | Biểu mẫu |
|---|---|---|---|---|
| Sinh viên A — *Khám phá & Nội dung* | Trang chủ, giới thiệu, điểm đến, chi tiết điểm đến, thư viện ảnh, tin tức, chi tiết tin, FAQ, liên hệ, góp ý | 10 | 5 | 2 |
| Sinh viên B — *Đặt tour & Tài khoản* | Tour, chi tiết tour, cẩm nang, lịch khởi hành, đặt tour, thanh toán, đăng ký, đăng nhập, đơn đặt tour, hồ sơ | 10 | 5 | 4 |

Phần dùng chung (navbar, footer, biến CSS, `main.js`, trang chủ) được xây dựng ở nhánh `main`; mỗi sinh viên phát triển trên nhánh riêng (`sv-a-kham-pha`, `sv-b-dat-tour`) rồi hợp nhất qua pull request.

## 20 trang của website

| # | Trang | Nội dung chính | Layout | JS |
|---|---|---|---|---|
| 1 | `index.html` | Hero, tìm kiếm nhanh, điểm đến & tour nổi bật, tin tức, CTA | A — Landing | `main.js` |
| 2 | `about.html` | Giới thiệu Mỹ Tho, bảng mùa du lịch, thông tin đồ án | B — Giới thiệu + bảng | `main.js` |
| 3 | `destinations.html` | Lưới 8 điểm đến, lọc theo tên/nhóm, sắp xếp | C — Lưới thẻ + bộ lọc | `destinations.js` |
| 4 | `detail.html` | Chi tiết điểm đến theo `?id=`, tab, modal ảnh, audio | D — Chi tiết | `detail.js` |
| 5 | `gallery.html` | 16 ảnh lọc theo chủ đề, lightbox, video mp4 | C — Lưới ảnh | `detail.js` |
| 6 | `news.html` | Danh sách 6 bài tin tức & kinh nghiệm | C — Lưới thẻ | — |
| 7 | `news-detail.html` | Bài viết chi tiết theo `?slug=` | D — Chi tiết | `detail.js` |
| 8 | `faq.html` | Accordion 8 câu hỏi (uỷ quyền sự kiện), tìm kiếm | B — Accordion | `faq.js` |
| 9 | `contact.html` | Form liên hệ kiểm tra dữ liệu, đếm ký tự, bản đồ iframe | E — Form | `forms.js` |
| 10 | `feedback.html` | Form góp ý: chấm sao, modal xác nhận | E — Form | `forms.js` |
| 11 | `tours.html` | Lưới 8 tour, lọc nhóm, sắp xếp theo giá/đánh giá | C — Lưới thẻ + bộ lọc | `tours.js` |
| 12 | `tour-detail.html` | Chi tiết tour theo `?tour=`, tab, tính tạm tính | D — Chi tiết | `tour-detail.js` |
| 13 | `guide.html` | Cẩm nang du lịch, checklist, audio | B — Cẩm nang | — |
| 14 | `schedule.html` | Bảng lịch khởi hành, lọc theo tháng, modal chi tiết | F — Bảng | `tours.js` |
| 15 | `booking.html` | Form đặt tour, tính tổng tiền theo số khách, modal xác nhận | E — Form | `booking.js` |
| 16 | `checkout.html` | Form thanh toán mô phỏng, chọn phương thức, xác nhận | E — Form | `booking.js` |
| 17 | `register.html` | Form đăng ký, độ mạnh mật khẩu, xác nhận | E — Form | `account.js` |
| 18 | `login.html` | Form đăng nhập, hiện/ẩn mật khẩu, quên mật khẩu | E — Form | `account.js` |
| 19 | `my-bookings.html` | Bảng đơn đặt tour, xem chi tiết, hủy đơn có xác nhận | F — Bảng | `account.js` |
| 20 | `profile.html` | Dashboard hồ sơ, thống kê, chỉnh sửa thông tin | F — Dashboard | `account.js` |

## Cấu trúc thư mục

```
.
├── index.html … profile.html     # 20 trang HTML tĩnh
├── assets/
│   ├── css/style.css             # biến CSS, thành phần dùng chung, responsive
│   ├── js/                       # main.js + 7 file JS theo trang
│   ├── img/                      # 25 ảnh JPG (đã resize, nén)
│   └── media/                    # audio mp3 + video mp4
├── .nojekyll
├── LICENSE
└── README.md
```

## Chạy thử trên máy

```bash
python -m http.server 8000
# mở http://localhost:8000/index.html
```

## Dữ liệu và nguồn tư liệu

- **Nội dung chữ:** nhóm tự biên soạn; thông tin tham khảo từ Wikipedia tiếng Việt và các cổng thông tin du lịch. Giá tour, lịch khởi hành và thông tin liên hệ là **dữ liệu mẫu** phục vụ minh họa đồ án.
- **Hình ảnh, âm thanh, video:** tải từ Wikimedia Commons theo giấy phép tự do (CC BY, CC BY-SA, CC0), danh sách đầy đủ tác giả — giấy phép — liên kết nguồn nằm trong báo cáo đồ án (phụ lục nguồn tư liệu).
  - Nhạc: “Back to Mekong Delta” — Antti Luode, CC BY 3.0.
  - Video: trích từ “AMAZING Forest tour in delta of Mekong, Vietnam” — Le Monde en Vidéo, CC BY 3.0.
- **Thư viện:** Bootstrap 5.3.3 (MIT), Bootstrap Icons 1.11.3 (MIT), Google Fonts (Be Vietnam Pro, Lora — OFL).

## Ghi chú

Website phục vụ mục đích học tập. Các biểu mẫu chỉ kiểm tra dữ liệu và mô phỏng phản hồi trên trình duyệt, không gửi dữ liệu tới máy chủ và không có giao dịch thật.
