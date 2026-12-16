# Giai đoạn 5 · Đồng bộ, âm thanh và thử thách

## Cách sử dụng

- **Web** · Tại Thi thử → Offline Studio, chọn đề và tải gói. Nếu mạng bị ngắt, chọn lại đúng đề và tùy chọn kèm bài. Các phần có cùng SHA-256 được dùng lại. Bản cài tiếp tục có hiệu lực trong lúc đang tải.
- **Âm thanh web** · Mở Bài đã tải → Âm thanh ngoại tuyến để tải cả kho. Mở riêng một bài rồi dùng cùng nút để tải câu trong bài. Tệp dùng chung cho các bài trên trình duyệt vì nội dung chỉ gồm câu giáo trình. Xóa âm thanh cũng xóa những câu trùng ở bài khác. Xóa bài riêng không xóa tệp dùng chung.
- **Android** · Học liệu chữ nằm trong APK. Đăng nhập web HTTPS trong ứng dụng, vào phòng Nghe → Âm thanh ngoại tuyến. Chọn giọng Mỹ để phát tệp đã lưu. Các giọng khác dùng bộ đọc của thiết bị. Tệp tải về ở bộ nhớ riêng của ứng dụng.
- **Động lực học** · Hôm nay hiển thị số ngày học, từ tự nhớ đúng và nhóm bài làm đúng trong 7 ngày gần nhất. Đích lần lượt là 3, 5 và 3. Mỗi từ chỉ tính một lần trong cửa sổ này. Không cộng XP cho việc tải lại, mở thẻ hay hoàn thành thử thách. Android dùng ngày hệ thống, web dùng múi giờ của ứng dụng.

## Vận hành trên máy sẵn có

Từ thư mục dự án, chạy `npm run audio:prepare` trên Windows có giọng đọc tiếng Anh Mỹ cài cục bộ và tệp `mobile/android/app/src/main/assets/study/course.db` đã đóng gói. Không cần khóa AI, tài khoản giọng đọc hoặc đám mây. Công cụ chỉ đọc hội thoại và trường say từ giáo trình, dùng tên tệp theo SHA-256 của câu, bỏ qua tệp đã có. Để tạo lại một tệp hỏng cần di chuyển tệp đó ra khỏi thư mục trước.

Tệp WAV trong `data/audio` thuộc máy triển khai, không đưa vào Git hoặc APK. API chỉ cấp tệp cho phiên đăng nhập. Khi chuyển máy chủ, cần chuẩn bị lại gói âm thanh. Kiểm tra quyền sử dụng giọng và học liệu trước khi phân phối rộng rãi. Tệp tải lần đầu cần dung lượng và kết nối mạng. Không có tệp thì dùng giọng thiết bị hoặc xem lời thoại. Không trích xuất âm thanh YouTube.

## Đồng bộ và phục hồi

- Cập nhật web trước Android. Máy khách cũ vẫn dùng giao thức cũ. Android mới dùng giao thức 2 sau khi liên kết hồ sơ HTTPS. Có thể chọn Đồng bộ ngay. Việc trao đổi riêng trạng thái phiên học tiếp tục độc lập.
- Từng trang mang tối đa 250 sự kiện học theo số thứ tự máy chủ. Hàng đợi Android lưu ID sự kiện chưa xác nhận. Chỉ xóa khỏi hàng đợi và tăng mốc sau khi lưu trang trong cùng giao dịch SQLite. Gửi lại theo ID không tạo thêm XP. Ngày học trong quá khứ vẫn được chuyển nếu sự kiện vừa được thêm.
- Phần thẻ, huy hiệu, kết quả bài và đề thi vẫn dùng bản tổng hợp trong yêu cầu đầu tiên. Giới hạn 8 triệu ký tự vẫn áp dụng. Khi thay máy chủ hoặc phục hồi bản sao cũ, kiểm tra lại lịch sử trước khi bật đồng bộ. Chưa tự phát hiện máy chủ bị phục hồi lùi mốc.
- Web lưu tạm các phần học liệu theo tài khoản, đề và lựa chọn gói. Nếu nội dung thay đổi, phần có mã kiểm tra khác được tải lại. Âm thanh kiểm tra riêng từng tệp. Tải tiếp theo tệp hoặc theo phần, chưa tải tiếp từ giữa một tệp WAV.

## Kiểm tra lại

Sau khi build, dùng máy chủ thử riêng và cơ sở dữ liệu dùng một lần tại 127.0.0.1 cổng 32781. Chạy `node scripts/check-progress-sync.mjs` để thử gửi trùng, sai tài khoản, mốc âm, lượt ôn cũ và đồng bộ nhiều trang. Không chạy kịch bản tạo dữ liệu thử trên máy chủ thật.

Trên điện thoại thật cần thử mất mạng giữa hai trang, tắt app, khởi động lại và đổi tài khoản. So ID sự kiện, tổng XP, lượt thi và lịch thẻ. Tải gói âm thanh, tắt mạng và thử phát tốc độ thường, chậm, xóa tệp, rồi tải tiếp.
