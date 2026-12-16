# Wiuedu 0.7.0 · Thử nghiệm nội bộ

## Cập nhật an toàn

- Trước khi cài, xuất bản sao lưu tại Nội dung và giữ Key ID riêng. Không gỡ ứng dụng cũ. Đối chiếu SHA-256 của APK với tệp wiuedu.apk.sha256 qua Get-FileHash. Cài đè APK có cùng chữ ký. Nếu chữ ký khác, dừng cập nhật.
- Web dùng HTTPS hoặc localhost. Từ trình duyệt, chọn cài ứng dụng, mở kho ngoại tuyến và kiểm tra khi tắt mạng. Mở lại khi có mạng để nhận bản mới. Dùng hồ sơ trình duyệt thông thường. Chrome ẩn danh có thể báo lỗi khi lưu tệp mô hình lớn ngay cả khi hiển thị đủ dung lượng. Trình duyệt có thể thu hồi bộ nhớ khi thiếu chỗ.
- Không đổi cấu trúc tiến độ. Chạy node scripts/release-snapshot.mjs tại thư mục dự án để sao lưu SQLite và APK vào ~/.wiuedu/backups. Tệp chứa dữ liệu riêng tư. Kiểm tra trên bản sao tách biệt. Khi cần khôi phục, dừng máy chủ, giữ nguyên thư mục data cũ và các tệp WAL/SHM, thử bản app.db đã sao lưu trong một thư mục data mới, kiểm tra trước khi chuyển sang dùng. Trên Android thử nhập bản xuất với đúng Key ID ở thiết bị thử trước khi khôi phục máy chính.
- Sau khi build assembleRelease bằng kho khóa tự quản, scripts/publish-android.ps1 kiểm tra chữ ký với APK hiện tại, phiên bản, tài nguyên, bản sao lưu và mã SHA-256 rồi cập nhật public trên máy. Không tự đăng lên mạng.

## Nhóm thử

1. Dùng chế độ mẫu trên A1, A2 và B1. Chọn hai lượt theo chủ đề. Dùng Gia sư để xem lời giải đã soạn.
2. Nếu có đủ bộ nhớ, mở Gia sư → Hội thoại tự do, tải mô hình rồi bật AI. Có thể đổi chủ đề bằng câu tiếng Anh bất kỳ. Mỗi lượt gửi tối đa 180 ký tự, mô hình nhận cặp hỏi đáp gần nhất. Có thể hủy, chuyển lại chế độ mẫu hoặc gỡ mô hình. Khi tắt mạng, kiểm tra cả mở lại ứng dụng và gửi câu tiếp nối.
3. So sánh số phiên hoàn thành hai lượt trên số phiên đã gửi câu đầu trong mục So sánh phiên thử, tách riêng từng máy và trình độ. Đây là số đo sử dụng, chưa chứng minh cải thiện học tập. Chưa mở rộng tới người học thật khi chưa thử Android cấu hình thấp, khôi phục tiến độ và xem xét chất lượng câu trả lời. Dừng thử khi mất dữ liệu, phát sinh phí, lộ câu nhập, sai điểm hoặc không hoàn thành được phiên mẫu ngoại tuyến.

## Thành phần cục bộ

- [SmolLM2-360M-Instruct](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct) theo Apache 2.0. [Bản GGUF Q4_K_M](https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF) tải riêng 270.590.880 byte. Mã băm và phiên bản cố định trong public/lab/chat.js. Máy chủ tải tệp thấy địa chỉ IP. Không gửi hội thoại kèm yêu cầu. Không dùng API sinh văn bản.
- [Wllama](https://github.com/ngxson/wllama) 2.3.7, MIT, chạy WebAssembly một luồng. Chỉ cần tải mô hình một lần cho mỗi bộ nhớ ứng dụng. Thiết bị thiếu RAM có thể không chạy được. Mô hình nhỏ có thể lặp, hiểu sai hoặc từ chối câu thông thường. Không dùng cho điểm, XP, xếp lớp hoặc làm nguồn đáp án.
- Kiểm tra trên máy thử độc lập với Chrome và playwright-core bằng node scripts/check-pilot.cjs trên cổng 32781. Thêm --model để tải, thực hiện hai lượt sau khi ngắt mạng và gỡ bản tải. Chạy node scripts/check-tutor.mjs và testDebugUnitTest để kiểm tra bộ quy tắc.
