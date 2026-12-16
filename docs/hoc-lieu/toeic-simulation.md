# Phòng thi TOEIC K, L, M

Mở [TOEIC Studio](http://localhost:3000/toeic) rồi chọn Thi đề K, L hoặc M. Các liên kết đề trong danh sách bên dưới vẫn dùng chế độ luyện có nghe lại.

- Nghe thử trước khi bắt đầu. Khi chuẩn bị, trình duyệt tải 54 đoạn WAV và 6 ảnh. Giữ thẻ mở, tránh chế độ ngủ. Tải lại trong cùng thẻ có thể khôi phục lựa chọn và thời điểm bắt đầu từ sessionStorage. Thời gian vẫn trôi khi kết nối gián đoạn.
- Phần Nghe 45 phút, phát tự động một lần mỗi nhóm. Câu hỏi Part 3 và 4 hiển thị bằng chữ. Khoảng trả lời được chia cố định theo nhóm, không giống hệt nhịp bản ghi ETS. Sang phần Đọc, 100 câu nghe được khóa.
- Phần Đọc 75 phút. Có thể đánh dấu, lọc câu trống và nộp sớm. Hết giờ tự gửi đến máy chủ, cần kết nối. Khi lỗi, giữ thẻ và nộp lại. Điểm là tỷ lệ đúng, không quy đổi điểm chuẩn hóa.
- Âm thanh dùng cùng [mô hình VCTK và nguồn giọng](toeic-international.md). Script xuất thêm K, L, M. Các giọng có tốc độ và khoảng nghỉ khác nhau. [Danh mục ảnh](toeic-photos.md) ghi nguồn ảnh 36–53.
- Kiểm thử nội dung bằng node_modules/.bin/tsx scripts/check-toeic.ts. So sánh nội dung sau khi bỏ dấu câu và chữ hoa bằng tập cụm ba từ liên tiếp, báo cặp có Jaccard trên 0,55 giữa K, L, M. Phép đo này không phát hiện mọi trường hợp trùng ý hoặc trùng mẫu. Dùng scripts/check-toeic-room.cjs với Playwright trên tài khoản thử riêng vì bài kiểm thử tự nộp và ghi điểm.
