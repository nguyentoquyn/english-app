# Master Plan tiếp theo · 13/12/2026

## Mốc hiện tại

- Android liên kết một hồ sơ với một tài khoản và máy chủ HTTPS sau khi xác nhận. Nút tắt dừng đồng bộ lịch sử, vẫn giữ liên kết để tránh đưa dữ liệu sang tài khoản khác. Đồng bộ bản nháp bài luyện có công tắc riêng.
- Máy chủ và Android gộp các lần thi và sự kiện XP theo ID, giữ mốc nhận huy hiệu sớm hơn và ưu tiên bài đã đạt rồi đến điểm cao hơn. Với thẻ từ điển chung, so lần ôn cuối rồi số lượt ôn. Nếu bằng nhau, dùng bản máy chủ.
- Bản tải web mới có phần luyện, thẻ tự xem và hội thoại. Tải lại bài cũ sau khi gửi hết câu chờ. Thẻ tự xem không thay đổi lịch FSRS.
- Hệ thống hiện trao đổi toàn bộ lịch sử, tối đa 8 triệu ký tự mỗi yêu cầu. Lịch sử cá nhân do thiết bị cung cấp chưa phù hợp để dùng cho bảng xếp hạng cạnh tranh.

## 1. Ưu tiên độ tin cậy trước khi mở rộng

1. Kiểm thử hai điện thoại và một trình duyệt trên máy chủ thử nghiệm. Học cùng một bài khi tắt mạng, đổi thứ tự kết nối, khởi động lại, hết phiên, đổi tài khoản và thử lại. Đối chiếu từng ID, số XP, giờ ôn và chi tiết đề. Yêu cầu không mất dữ liệu, không nhân đôi và không lẫn hồ sơ.
2. Chuyển sang nhật ký thay đổi có số thứ tự máy chủ và phân trang. Chỉ lưu mốc sau khi giao dịch cục bộ hoàn tất. Đo lượng truyền với 50.000 sự kiện và mạng chập chờn. Thử lại sau khi mất phản hồi giữa hai trang.
3. Lưu từng lượt chấm thẻ, phiên bản thuật toán và múi giờ. Khi hai máy cùng ôn một từ, phát lại hai lượt theo thứ tự xác định. Mở rộng cho từ cá nhân sau khi có cơ chế đồng ý chia sẻ nội dung.
4. Thêm màn hình quản lý thiết bị, lần gửi thành công, lỗi và số mục chờ. Khi chuyển tài khoản, tách cơ sở dữ liệu trước khi cho phép liên kết lại. Chấm lại điểm từ đáp án trên máy chủ trước khi triển khai thi đua.

## 2. Phòng thi và ôn tập ngoại tuyến

- Gói học theo tuần gồm đề, âm thanh có quyền tải, từ đến hạn và lời giải. Cho xem dung lượng, kiểm tra phiên bản, tiếp tục tải dở và dọn từng gói.
- Lưu đáp án sau mỗi thao tác, mốc hết giờ và ID lượt thi. Khi kết nối lại, máy chủ chấm một lần. Bài đang làm trên máy khác cần lựa chọn tiếp tục hoặc giữ hai lượt riêng.
- Điều kiện nghiệm thu gồm đóng trình duyệt giữa đề, mở lại khi mất mạng, hết giờ trong lúc khóa màn hình, gửi lặp và thiếu dung lượng. Luôn giữ đáp án chưa gửi.

## 3. Cá nhân hóa nâng cao

- Mỗi ngày đề xuất phiên 5, 15 hoặc 30 phút từ lịch quên, câu sai lặp lại và mục tiêu thi. Hiển thị lý do chọn bài, cho đổi kỹ năng và lưu phiên đã chọn để học offline.
- Sau thi, nhóm lỗi theo kỹ năng và tạo bài luyện ngắn từ ngân hàng đã kiểm định. Đo tỉ lệ sửa đúng sau 7 ngày so với lịch ôn hiện tại.
- Thử nghiệm luyện nói theo vai, nghe lại từng câu và phản hồi phát âm. Ưu tiên xử lý cục bộ, chỉ gửi ghi âm khi người học đồng ý. Khi thiếu giọng đọc hoặc micro, giữ được bài đọc song ngữ và bài gõ lại.

