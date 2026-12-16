# Kế hoạch tìm học liệu tiếng Anh cho mọi dạng bài của english_app

**Giao cho GPT-6 Luna (Max).** Hãy thực hiện lần lượt các bước dưới đây trong repo, tạo bộ nguồn đã kiểm chứng và mẫu dùng được cho từng form. Phạm vi gồm A1–C1, IELTS, TOEIC và THPT. Người dùng cuối là người Việt học tiếng Anh. Đợt này bàn giao học liệu độc lập trong `docs/hoc-lieu/`; việc nhập kho vào khóa học và phát hành app thuộc đợt sau.

## 1. Lập bản đồ trước khi tìm nguồn

1. Ghi ngày kiểm kê, commit và các thư mục nội dung đang có thay đổi cục bộ. Kiểm kê trên cây làm việc thực tế, kể cả dữ liệu chưa được commit. Đọc hướng dẫn dự án trước khi làm việc; nếu cần viết mã, đọc hướng dẫn Next.js cục bộ theo `AGENTS.md`.
2. Bắt đầu từ `content/types.ts`. Theo các tham chiếu qua dữ liệu, bộ dựng bài, bộ chấm và màn sử dụng. Đối chiếu gói khóa học qua `scripts/pack-course.ts` và trình sử dụng trong Android. Ghi đường dẫn và tên kiểu, hàm hoặc thành phần để người sau kiểm tra lại.
3. Kiểm đủ 11 kiểu tương tác sau. Mỗi kiểu cần một mẫu đúng schema, kèm kỹ năng, mục tiêu và vị trí sử dụng.

| Kiểu | Thành phần cần kiểm trên mẫu |
|---|---|
| choice | Phương án, chỉ số đáp án và giải thích nhất quán |
| fill | Chỗ trống và các biến thể được bộ chấm chấp nhận |
| order | Các thành phần khi sắp đúng khôi phục được câu đích |
| match | Từng cặp trái–phải có quan hệ rõ ràng |
| listen | Lời nghe, phương án, đáp án và giải thích khớp nhau |
| dictation | Lời đọc đủ rõ để đối chiếu bản chép |
| speak | Câu đích và gợi ý phát âm phục vụ cùng mục tiêu |
| write | Đề, số từ tối thiểu và gợi ý phù hợp cấp độ |
| fix | Câu sai, câu sửa và lý do sửa |
| bool | Mệnh đề, giá trị đúng/sai và giải thích |
| sort | Các dòng ở thứ tự chuẩn tạo thành trình tự có nghĩa |

4. Rà tiếp các màn dùng nội dung riêng: từ vựng, flashcard, ngữ pháp, hội thoại, đọc hiểu, viết có bài mẫu, IPA, phát âm, clip nghe, shadowing, xếp lớp, checkpoint, luyện tập và thi thử. Bổ sung mọi trải nghiệm phát hiện qua mã nguồn. Ghi nền tảng hỗ trợ và phản hồi người học thực sự nhận được.
5. Tách kiểu tương tác khỏi nhiệm vụ học. Ví dụ, câu hỏi đọc tìm ý chính và suy luận đều có thể dùng `choice`, nhưng cần ngữ liệu, đáp án nhiễu và mẫu khác nhau. Đối chiếu từng phần thi với tài liệu chính thức, ghi kỳ thi, biến thể, phiên bản hoặc năm áp dụng. Với dạng còn thiếu, ghi bằng chứng và mô tả thao tác app cần hỗ trợ.

## 2. Tìm và xác minh học liệu

- Lập ma trận form × nhiệm vụ × kỹ năng × cấp độ hoặc phần thi. Phủ từ vựng, ngữ pháp, nghe, nói, đọc, viết và phát âm. Ghi căn cứ khi xếp cấp độ; dùng nhãn ước lượng nếu nguồn không công bố mức. Kế thừa danh sách khoảng trống trong `content/sources/`; CEFR-J v1.6 trong repo chỉ đối chiếu được tới B2. Tìm căn cứ riêng cho C1.
- Ưu tiên ô trống và form thiếu thành phần để dùng được. Tìm theo nhu cầu cụ thể, chẳng hạn đoạn nghe B1 có transcript, câu hỏi suy luận và đáp án. Ưu tiên đơn vị tổ chức thi cho cấu trúc đề, nguồn có điều khoản rõ ràng cho nội dung tái sử dụng.
- Mở đúng bài, tệp hoặc mục dữ liệu. Kiểm tra nội dung, đáp án, lời thoại, audio, yêu cầu đăng nhập và ngày truy cập. Nếu chỉ xem được trang giới thiệu, ghi rõ phần chưa xác minh. Đối với audio, kiểm tra khả năng phát và sự khớp nhau giữa đoạn âm thanh với transcript.
- Ghi URL điều khoản, phạm vi cho phép dẫn link, sao chép, sửa, phân phối và yêu cầu ghi công. Kiểm tra riêng văn bản, audio và hình ảnh khi quyền khác nhau. Với quyền chưa rõ, giữ liên kết tham khảo và tự biên soạn mẫu độc lập.
- Mỗi ô có một trạng thái nguồn: **đã có nguồn đạt**, **còn thiếu**, **không áp dụng**. Với ô còn thiếu, ghi nguồn đã thử, lý do và thành phần cần tìm tiếp. Với ô không áp dụng, giải thích ngắn gọn. Theo dõi trạng thái mẫu độc lập với trạng thái nguồn.

## 3. Làm mẫu và chia lô

- Tạo ít nhất một mẫu cho mỗi form hiện có và mỗi dạng nhiệm vụ khác biệt. Một mẫu có thể phục vụ nhiều dòng ma trận khi mục tiêu và cách đánh giá phù hợp. Mẫu cho app hiện tại dùng đúng tên trường, kiểu và quy ước đáp án trong repo. Viết nội dung học bằng tiếng Anh; dùng tiếng Việt cho nghĩa, giải thích hoặc hướng dẫn ở trường phù hợp.
- Gắn mỗi mẫu với nguồn được phép sử dụng hoặc ghi rõ tự biên soạn. Lưu thông tin nguồn và căn cứ cấp độ trong chỉ mục đi kèm để giữ nguyên schema mẫu. Với bài mở, cung cấp tiêu chí đánh giá; với màn viết dài, thêm bài mẫu khi schema hỗ trợ.
- Với nhiệm vụ chưa được hỗ trợ, đưa vào `samples/proposed/` mục tiêu, đầu vào, thao tác trả lời, đáp án hoặc tiêu chí đánh giá và giới hạn cụ thể của app. Ví dụ, ghi nhận đề cần nhiều đáp án nếu trình chấm tương ứng chỉ nhận một lựa chọn.
- Thực hiện theo ba lô: (1) nền tảng và CEFR, (2) nghe, nói và phát âm, (3) IELTS, TOEIC và THPT. Cuối mỗi lô cập nhật cùng một ma trận, gộp nguồn trùng, giữ mã ổn định và ghi ô còn mở để có thể tiếp tục ở phiên khác.

## 4. Bàn giao và nghiệm thu

| Đầu ra trong `docs/hoc-lieu/` | Nội dung tối thiểu |
|---|---|
| `coverage.csv` | Mã ô, form, nhiệm vụ, kỹ năng, cấp độ hoặc phần thi, nền tảng, bằng chứng trong repo, hiện trạng hỗ trợ, trạng thái nguồn, mã nguồn, mã mẫu và ghi chú khoảng trống |
| `sources.csv` | Mã nguồn, nhà phát hành, tiêu đề, URL trực tiếp, ngày kiểm tra, ngôn ngữ, thành phần dùng được, điều kiện truy cập, URL điều khoản, quyền và ghi công |
| `samples/` | Mẫu theo schema thực tế và chỉ mục nối mã mẫu với tệp, mã ô, nguồn, căn cứ cấp độ và kết quả kiểm thử; mẫu đề xuất ở `proposed/` |
| `report.md` | Mốc kiểm kê, số form hiện có, số nhiệm vụ còn thiếu, độ phủ, giới hạn kiểm chứng, khoảng trống theo cấp độ và kỳ thi, thứ tự bổ sung có lý do |

1. Đối soát ma trận với union Activity, các màn học và từng phần thi đã kiểm kê. Kiểm toàn bộ mã tham chiếu giữa CSV, chỉ mục và mẫu; tất cả đường dẫn nội bộ phải mở được.
2. Kiểm tra schema và nội dung của từng mẫu. Thử qua luồng học tương ứng bằng dữ liệu tạm khi khả thi, gồm trả lời đúng và sai với bài có chấm điểm. Ghi kết quả thực tế theo nền tảng. Phân biệt mẫu đã chạy qua màn học, mẫu mới kiểm cấu trúc và mẫu đề xuất.
3. Báo cáo hai tỷ lệ riêng: số ô có nguồn đạt và số ô có mẫu, cùng chia cho tổng số ô áp dụng. Báo cáo thêm số form hiện có đã có mẫu trên tổng số form hiện có. Liệt kê ô có mẫu tự soạn nhưng còn thiếu nguồn, và mọi phần chưa thể kiểm thử cùng lý do.
4. Bàn giao bằng liên kết tới bốn đầu ra và danh sách việc còn mở có thứ tự ưu tiên. Người nhận cần có thể chọn một form bất kỳ, lần đến nguồn, mở mẫu và biết mẫu đã được kiểm ở mức nào.
