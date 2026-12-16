# Wiuedu · Kiểm kê chi phí và kiểm thử giao diện

Ngày 15/12/2026 · Giai đoạn 0 và 1

## Điều kiện vận hành

Mục tiêu là 0 đồng phí dịch vụ bắt buộc trên thiết bị và kết nối sẵn có. Điện, dữ liệu di động và công sức vận hành vẫn có chi phí thực tế. Không đăng ký dịch vụ, không mua máy chủ và không cấu hình thanh toán. Giữ bản cục bộ nếu thiếu tài nguyên.

| Hạng mục | Cách chạy | Phần cần kiểm tra trước khi phát hành |
|---|---|---|
| Web | Next.js tự chạy, SQLite cục bộ, xác thực Better Auth với khóa bí mật tự sinh | Sao lưu cả cơ sở dữ liệu trước khi nâng cấp. Không dùng khóa mẫu. Máy chủ phải hoạt động để đồng bộ |
| Android | APK cài trực tiếp, SQLite, gói học trên máy | Ký bản phát hành bằng khóa tự quản. Chỉ liên kết đồng bộ qua HTTPS tin cậy. Chưa thử hai điện thoại thật |
| Học ngoại tuyến | Service worker trên HTTPS hoặc localhost, IndexedDB theo hồ sơ | Kiểm tra hạn mức trình duyệt và xuất dữ liệu trước khi dọn bộ nhớ. Bản tải chưa bao gồm mọi tệp âm thanh |
| Gia sư | Ú truy vấn học liệu và tiến độ trên máy chủ tự quản. Chặn mô hình trả phí kể cả có khóa | SDK cũ còn trong phụ thuộc. Không có chấm tự luận bằng mô hình, giải nghĩa từ lạ tự động hoặc nhận xét AI về giọng nói |
| Chữ và âm thanh | Phông hệ thống, Web Audio, ưu tiên giọng thiết bị | Giọng và nhận dạng lời nói phụ thuộc hệ điều hành, có thể cần mạng. Kiểm tra IPA trên Android và Windows |
| Dữ liệu ngoài | Video YouTube và nhập URL do người học chọn vẫn có thể liên hệ bên ngoài | Không dùng làm điều kiện hoàn thành bài cốt lõi. Không sao chép video vào gói tải nếu chưa có quyền |
| Bản quyền | Xem trang /nguon và giấy phép từng phụ thuộc | Miễn phí sử dụng không tự cấp quyền phân phối lại. Chưa xác nhận toàn bộ học liệu và giấy phép bên thứ ba |

## Kiểm tra lặp lại

1. Chạy node scripts/check-free.mjs hoặc npm run build. Bước prebuild chặn các đường gọi xAI và phông Google đã biết, thử chính sách từ chối khởi tạo. Vẫn cần rà soát thủ công khi thêm nhà cung cấp hoặc SDK mới.
2. Dùng cơ sở dữ liệu thử riêng, bỏ khóa AI, chặn HTTPS ra ngoài, đăng nhập khách. Kiểm tra Hôm nay và gia sư Ú. API gia sư trả phí phải từ chối trước khi gửi yêu cầu.
3. Thử Hôm nay ở 320, 390, 768 và 1366 px, chữ 100% và 200%. Kiểm tra tràn ngang, thao tác bàn phím, chế độ giảm chuyển động, ghi nhớ tắt rung. Thử tải đề A1, mất mạng, mở lại, nộp trùng và hết giờ.
4. Trước khi đóng giai đoạn, thử khôi phục bản sao trên môi trường sạch, kiểm tra trình đọc màn hình, bàn phím ảo và điện thoại thật. Mời 5 người thử. Ghi thời gian đến thao tác học đầu tiên, số thao tác, số người hoàn thành và lỗi theo thiết bị. Mục tiêu 4/5 vào đúng hoạt động trong hai thao tác. Chưa có dữ liệu người dùng để kết luận.
