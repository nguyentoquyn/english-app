# Mẫu đề xuất cho dạng còn thiếu

Các tình huống dưới đây do viết mới để mô tả nhu cầu học liệu. Chúng không trích câu hỏi, biểu đồ, ảnh, audio hay đáp án từ đề IELTS, ETS hoặc Bộ GDĐT. Những dạng chưa được đưa vào app vẫn là đặc tả, chưa phải JSON có thể chạy.

## IELTS Listening

Nguồn IELTS xác nhận có câu nhiều đáp án, ghép thông tin, gắn nhãn sơ đồ/bản đồ, điền biểu mẫu/bảng/quy trình, điền câu và trả lời ngắn. Activity hiện hỗ trợ câu nghe chọn một đáp án, một trường điền và `match` một-một. Mẫu gắn nhãn cần hình; mẫu hiện có dùng TTS thay cho tệp thu âm.

| Mã mẫu | Dạng | Mẫu tự biên soạn | Đáp án / kiểm tra | Thiếu trong app |
|---|---|---|---|---|
| SMP-IELTS-L-MULTI | Chọn nhiều | “Which TWO items should Mina bring?” Options: notebook, ID card, umbrella, lunch. Lời nghe nói mang notebook và ID card. | Đúng khi chọn đúng cả hai đáp án, không nhận lựa chọn thừa. | Kiểu answer có mảng chỉ số; chấm nhiều đáp án. |
| SMP-IELTS-L-MAP | Gắn nhãn sơ đồ | Sơ đồ thư viện do app tự vẽ bằng SVG: reception ở cửa vào, returns desk bên trái, study room ở cuối hành lang. Nghe chỉ đường rồi điền tên khu vực. | Đối chiếu từng nhãn với vị trí; transcript và audio theo cùng một asset. | Hình kèm theo câu hỏi, tọa độ/nhãn tương tác, nhiều ô trả lời trong một bài. |
| SMP-IELTS-L-COMPLETE | Điền bảng nhiều ô | Bảng tự tạo có hàng “Monday / 10:00 / Room 4” và “Wednesday / 14:30 / Room 8”; lời nghe cung cấp thông tin cho hai hàng. | Mỗi ô có danh sách dạng viết chấp nhận và giới hạn từ riêng. | Một activity hiện chỉ có một đáp án field, chưa có giới hạn từ và kiểm tra số ô đồng bộ. |
| SMP-IELTS-L-MATCH | Ghép thông tin người nói | Bốn người nói chọn một trong ba lớp học: art, cooking, gardening. Transcript mới nêu mỗi người một lý do; một lựa chọn có thể được dùng nhiều lần. | Ghép theo lý do được nói rõ; cấu hình số lần dùng từng lựa chọn. | Ghép theo nhóm với lựa chọn được tái sử dụng và audio/transcript gắn cùng bộ câu hỏi. |
| SMP-IELTS-L-SENTENCE | Hoàn thành câu | Nghe thông báo thư viện mới: “The repair will finish on ___.” Audio/TTS mới cung cấp “the seventeenth of May”. | Chấp nhận “17 May” và “May 17”; giới hạn một đáp án ngày. | Nhiều chỗ trống theo một recording, giới hạn từ và biến thể chính tả theo từng ô. |
| SMP-IELTS-L-SHORT | Trả lời ngắn | Nghe hướng dẫn hoạt động: “Where should visitors leave wet umbrellas?” Đáp án trong lời nghe: “near the entrance”. | Chấp nhận “near the entrance”; tối đa ba từ. | Cần cấu hình word cap, nhiều đáp án tương đương và asset nghe đã kiểm tra. |

## IELTS Reading

Đã tích hợp bộ ba passage IELTS Academic-style gốc: `read-seed-bank`, `read-salt-marsh` và `read-night-light`, tổng 2.194 từ và 40 ô trả lời. Ba Reader lesson liên kết từng passage. Bộ có MCQ, TFNG, YNNG, single-gap completion, short answer và ghép feature một-một. Mỗi nhóm match bốn cặp được app tính như một MatchActivity; nhãn TFNG/YNNG nằm trong prompt, word cap không có trường riêng. Chưa có một luồng thi hẹn giờ hoặc band score. Các hàng dưới đây mô tả phần form/schema còn thiếu, không phải phủ nhận mẫu căn bản đã tích hợp.

| Mã mẫu | Dạng | Mẫu tự biên soạn | Đáp án / kiểm tra | Thiếu trong app |
|---|---|---|---|---|
| SMP-IELTS-R-MATCH | Matching headings/features/information | Hai passage có nhóm ghép một-một bốn cặp: chức năng marsh và cách điều chỉnh đèn. | Nối hết cặp; mỗi lựa chọn bên phải dùng một lần. | Chưa có heading thừa, distractor chưa dùng, paragraph reuse hoặc quan hệ một-nhiều. |
| SMP-IELTS-R-COMPLETE | Điền tóm tắt/note/câu | Hai passage có câu/note điền một ô bằng `fill`. | Chấp nhận các đáp án chính tả được khai báo; mỗi ô chạy như một hoạt động riêng. | Chưa có nhóm nhiều blank, word cap có cấu hình hoặc tổng hợp chấm theo bộ. |
| SMP-IELTS-R-YNNG | Yes/No/Not Given | Passage ánh sáng có bốn nhận định về quan điểm tác giả. | Chọn Yes/No/Not Given bằng ba lựa chọn. | Task identity vẫn nằm trong prompt, không có discriminator riêng trong schema; chưa có runtime check. |
| SMP-IELTS-R-SHORT | Trả lời ngắn | Câu hỏi yêu cầu tên công cụ dự báo di cư; đáp án “BirdCast”. | Nhập một đáp án chính xác, chuẩn hóa khoảng trắng/chữ hoa. | Chưa có word cap cấu hình, nhiều đáp án biến thể hoặc nhóm short-answer dùng chung passage. |
| SMP-IELTS-R-DIAGRAM | Hoàn thành nhãn sơ đồ | Mặt bằng bảo tàng tự vẽ có entrance, ticket desk và reading room; đoạn đọc mới mô tả thứ tự các khu vực. | Điền tên đúng theo mô tả, chấm từng nhãn. | Cần hình/asset được cấp phép hoặc tự vẽ, nhiều ô nhãn và liên kết với passage. |

## IELTS Writing và Speaking

| Mã mẫu | Dạng | Mẫu tự biên soạn | Đáp án / kiểm tra | Thiếu trong app |
|---|---|---|---|---|
| SMP-IELTS-W-AC-T1 | Academic Writing Task 1 | Đã tích hợp prompt đủ 150 từ tối thiểu với bảng số liệu hư cấu về thư viện và bài mẫu 178 từ trong `content/prompts.ts#ielts-academic-task1-library`. | Bốn tiêu chí IELTS chỉ là tham chiếu; không quy đổi ra band IELTS chính thức. | Dữ liệu đang hiện dưới dạng văn bản, chưa có chart/table widget, timer hoặc rubric Task 1. |
| SMP-IELTS-W-GT-T1 | General Training Writing Task 1 | Đã tích hợp thư tự soạn đủ 150 từ tối thiểu về lớp kỹ năng máy tính, ba ý cần trả lời và bài mẫu 193 từ trong `content/prompts.ts#ielts-general-task1-course`. | Checklist người học tự rà: mục đích thư, đủ ba ý và giọng phù hợp; không đưa band chính thức. | Có prompt và bài mẫu; chưa có timer hay rubric/feedback riêng cho thư. |
| SMP-IELTS-W-T2 | Writing Task 2 | Đã tích hợp đề tự soạn yêu cầu bàn cả hai phương án giao thông, nêu ý kiến và bài mẫu 280 từ trong `content/prompts.ts#ielts-task2-transport`. | Tiêu chí IELTS chỉ làm tham chiếu; không quy đổi ra band chính thức. | Có prompt và bài mẫu; chưa áp dụng thời gian/trọng số Task 2 trong một bài thi hoàn chỉnh, không có rubric riêng. |
| SMP-IELTS-S-P1 | Speaking Part 1 | “What do you usually do after work or school?” Trả lời về thói quen, lý do và một chi tiết cụ thể. | Gợi ý tự rà: trả lời trực tiếp, phát triển ý, dễ nghe. | Không có đối thoại giám khảo nối tiếp hoặc đánh giá độc lập theo fluency/coherence, lexical resource, grammar và pronunciation. |
| SMP-IELTS-S-P2 | Speaking Part 2 | Cue card mới: “Describe a useful item you use every day.” Nêu đó là gì, dùng khi nào, vì sao hữu ích; chuẩn bị một phút và nói tối đa hai phút. | Tự rà đủ các gợi ý, mạch nói liên tục, từ vựng và phát âm dễ hiểu. | Hẹn giờ chuẩn bị/nói và lưu recording; ứng dụng nhận dạng giọng hiện chủ yếu so transcript với câu đích. |
| SMP-IELTS-S-P3 | Speaking Part 3 | “How might technology change the way people learn in the next ten years?” Nêu luận điểm, lý do và ví dụ. | Tự rà câu trả lời có quan điểm, lập luận và minh họa. | Hội thoại nhiều lượt với câu hỏi phát sinh và rubric nói. |

## TOEIC Speaking and Writing

ETS xác nhận ứng dụng hiện chưa có track TOEIC Speaking/Writing. Có thể dùng các kiểu nhập câu hiện có để tạo bài luyện thủ công, nhưng không được gọi đó là bài chấm TOEIC hay suy ra điểm TOEIC.

| Mã mẫu | Dạng | Mẫu tự biên soạn | Đáp án / kiểm tra | Thiếu trong app |
|---|---|---|---|---|
| SMP-TOEIC-SW-READ | Read aloud | Một thông báo công sở mới, 45 từ, đọc rõ số phòng và thời điểm. | Người học tự nghe lại; đánh giá phát âm, ngữ điệu và trọng âm. | Recording phát lại, rubric âm vị và nhịp điệu; transcript similarity không đo các tiêu chí này. |
| SMP-TOEIC-SW-PICTURE | Describe a picture | Ảnh mới tự vẽ: ba nhân viên đang xem lịch họp trên màn hình; một người cầm sổ. | Nêu người, hành động, vị trí và một chi tiết; không có một câu đích duy nhất. | Ảnh hiển thị và bài nói mở có rubric. |
| SMP-TOEIC-SW-QUESTIONS | Respond to questions | “What kind of transport do you use to get to work or school?”; câu tiếp theo hỏi lý do. | Trả lời phù hợp, phát triển ý bằng một lý do hoặc ví dụ. | Nhiều câu liên tiếp, giới hạn thời gian và chấm câu trả lời mở. |
| SMP-TOEIC-SW-INFO | Respond using information provided | Bảng lịch sự kiện giả lập gồm tên hoạt động, ngày, giờ và phòng; người học trả lời ba câu của đồng nghiệp. | Câu trả lời phải khớp dữ liệu bảng. | Bảng đầu vào và nhiều câu liên kết trong một lượt. |
| SMP-TOEIC-SW-OPINION | Express an opinion | “Should offices offer one work-from-home day each week?” Nêu ý kiến, một lý do và ví dụ. | Rubric tự rà tính rõ ràng, lý do, ví dụ và khả năng hiểu. | Bài nói mở, đồng hồ và rubric; không quy đổi điểm ETS. |
| SMP-TOEIC-SW-SENTENCE | Write a sentence from a picture | Ảnh mới tự vẽ: một nhân viên đặt hai hộp lên xe đẩy. Viết một câu mô tả. | Chấp nhận các câu đúng ngữ pháp mô tả ảnh, không chỉ một chuỗi chính tả. | Grader hiện so khớp chuỗi với đáp án mẫu. |
| SMP-TOEIC-SW-EMAIL | Respond to an email | Email giả lập hỏi giờ có thể giao hàng; viết phản hồi xác nhận ngày và đề nghị khung giờ. | Checklist đủ ý, đúng vai giao tiếp, mạch lạc và dễ hiểu. | Phản hồi email có rubric nhiều tiêu chí. |
| SMP-TOEIC-SW-ESSAY | Write an opinion essay | “Is it better to travel by train or by car for a short trip?” Nêu ý kiến và lý do. | Rubric tự rà lập luận, tổ chức, từ vựng và ngữ pháp. | Bài viết mở có rubric/feedback; không báo điểm ETS. |

## CEFR, nguồn và nội dung còn thiếu

- `content/sources/CEFRJ_wordlist_ver1.6.zip` có thể hỗ trợ đối chiếu từ vựng đến B2 khi giữ trích dẫn. Không dùng file này để gán từ C1.
- CEFR Companion Volume 2020 có thang mô tả đến C1 nhưng tài liệu ghi all rights reserved. Dùng làm tham chiếu cho mục tiêu do mình viết; không chép descriptor vào nội dung phát hành.
- Chưa lập được bộ passages và prompt nghe/nói/viết A1–C1 có bản quyền hoặc giấy phép cụ thể cho từng mục và đã thẩm định cấp độ. Common Voice, Wikibooks, Wiktionary, Tatoeba và Simple English Wikipedia là nguồn tiềm năng có giấy phép tổng thể đã xem, nhưng chưa chọn và kiểm từng tệp/bài cho sample nào.
- Mẫu `activities.json` chỉ minh họa hình thái dữ liệu và nội dung mới. Nó chưa chứng minh phủ đủ một chương trình học A1–C1, chưa được nhập vào app và chưa được chạy thử trên web hay Android.
