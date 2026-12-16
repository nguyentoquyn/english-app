# Báo cáo kiểm kê và bàn giao học liệu tiếng Anh

**Ngày kiểm kê:** 16-12-2026
**Commit tham chiếu:** `ab69dde`  
**Phạm vi:** A1–C1, IELTS, TOEIC và tiếng Anh thi tốt nghiệp THPT; lô hiện tại tích hợp 192 phrase entries B2–C1, 16 bài grammar, tám Reader passage và 120 đề THPT IK001–IK120 (4.800 câu). Lũy kế B–IK có 435 đề gốc/17.400 câu; app có thêm một đề đủ 40 câu cũ và một mock ngắn 15 câu.

## Tóm tắt

- Repo khai báo **11 kiểu Activity** và cả 11 đều có một mẫu A1 tự biên soạn trong JSON. Các mẫu đã được rà tĩnh theo trường trong `content/types.ts`, chưa chạy qua màn học.
- Ma trận có **120 dòng**: 11 kiểu tương tác, 35 ô kỹ năng CEFR, 39 nhiệm vụ thi, 13 trải nghiệm và các dòng provenance theo lô học liệu.
- **Độ phủ nguồn tham chiếu định dạng/cấp độ: 108/108 ô áp dụng (100.0%)**. Nguồn xác nhận cấu trúc, chủ đề hoặc nguyên tắc; không cấp quyền sao chép nội dung.
- **Độ phủ provenance nội dung học cụ thể: 32/105 ô áp dụng (30.5%)**. Những ô này có hồ sơ lô hoặc nguồn item; phrase-level CEFR/IPA còn cần rà riêng.
- **Độ phủ mẫu trong ma trận: 77/119 ô áp dụng (64.7%)**; chỉ mục có 87 dòng. Chỉ tính mẫu JSON đã rà schema: 11/119.
- Có **98 bản ghi nguồn**; nội dung có bản quyền được dùng để đối chiếu nguyên tắc hoặc định dạng, không sao chép vào app.

## Mốc và cách kiểm kê

Repo tham chiếu commit `ab69dde`; gói SQLite Android sau hai lô mới hiện có **7.601 từ, 97 unit, 80 passage, 22.143 activity, 472 đề tổng mọi dạng (gồm 436 đề THPT đủ 40 câu) và 13 prompt**. Hai lô HI–JD/IK–LR đóng góp 336 phrase entries, 28 bài grammar/112 bài tập, 14 Reader passage/112 câu hỏi và 220 đề/8.800 câu. Gói được dựng lại bằng `scripts/pack-course.ts`; chưa chạy UI web/Android. Các thay đổi khác có sẵn trong cây làm việc vẫn được giữ nguyên.

Kiểu dữ liệu bắt đầu từ `content/types.ts`. Web dựng câu trả lời trong `components/answer-form.tsx` và chấm trong `content/grade.ts`. Bộ đóng gói khóa học nằm tại `scripts/pack-course.ts`. Android dùng `mobile/android/app/src/main/java/app/wiuedu/learn/Questions.kt`, cùng các màn cục bộ và luyện điểm yếu `LocalStudy.kt` và `GapStudy.kt`. Ma trận ghi lại đường dẫn cụ thể cho từng hàng.

Web dựng đủ 11 kiểu. Các giới hạn đáng lưu ý: `fill`/`fix` so câu trả lời đã chuẩn hóa; `dictation` chấp nhận từ ngưỡng 80% token; `speak` so độ tương đồng transcript khoảng 70%; `write` chỉ kiểm số từ tối thiểu. Android có giao diện riêng cho một số kiểu nhưng không đồng nhất với web: `order` và `sort` hiện trả lời bằng văn bản thay vì điều khiển sắp xếp dòng; phần nghe dùng TTS thiết bị/trình duyệt, không phải bộ recording đã cấp phép. Những khác biệt này được ghi trong `coverage.csv`.

## Độ phủ và trạng thái mẫu

| Nhóm | Số ô | Mẫu/nội dung đã nối | Trạng thái chính |
|---|---:|---:|---|
| Kiểu Activity | 11 | 11 mẫu JSON | Mỗi kiểu có một mẫu A1; rà trường/schema tĩnh |
| CEFR A1–C1 | 35 | 592 phrase entries qua các lô; 25 unit từ vựng, 50 bài grammar và 24 Reader passage mới trong các lô được kiểm kê | Ma trận kỹ năng giữ 35 ô; CEFR phrase labels và IPA vẫn cần rà độc lập |
| IELTS | 20 | 1 ví dụ repo + 6 mẫu Reading thuộc bộ ba passage/40 ô trả lời + 3 prompt Writing đủ độ dài + 10 đặc tả | Có nội dung dài và form cơ bản; ghép heading/distractor, diagram, timer, rubric và bài thi ghép luồng vẫn thiếu |
| TOEIC L&R | 7 | 7 ví dụ repo | Có nội dung từng Part; audio/ảnh và provenance từng mục chưa được xác minh |
| TOEIC S&W | 8 | 8 đặc tả | Có đủ nhóm nhiệm vụ theo hướng dẫn ETS; chưa chạy được trong app |
| THPT English 2025–2026 | 4 | 436 đề đủ 40 câu (435 đề gốc B–IK/17.400 câu và một đề cũ) cộng một mock ngắn 15 câu | 50 phút theo mẫu luyện 2025; nội dung tự soạn, chưa hiệu chuẩn |
| Trải nghiệm học | 13 | Các lô IELTS Reading, trọng âm, 11 lô mock THPT và học liệu CEFR đã nối; tutor động không áp dụng | Trải nghiệm cố định còn thiếu sample_id riêng; runtime UI chưa chạy |

Tổng cộng **39/39 hàng nhiệm vụ thi** có liên kết mẫu: 12 trỏ đến item repo chưa kiểm runtime, 6 là mẫu Reading thuộc bộ ba passage, 3 prompt Writing, 18 đặc tả thiết kế và bốn hàng THPT cùng nối tới 436 đề đủ 40 câu (435 đề gốc B–IK và một đề cũ). Nội dung đã đóng gói; giao diện chưa chạy.

Khi tính độ phủ mẫu, một hàng được tính nếu `sample_id` mở tới mẫu JSON, item trong repo, đặc tả mẫu hoặc nội dung đã nối. Vì vậy tỷ lệ 77/119 không được hiểu là số mẫu đã kiểm thử: 18 mẫu còn mô tả thiết kế, 12 là con trỏ repo chưa kiểm runtime, 11 là JSON đã rà schema, các lô khóa học/Reader/Writing và 11 lô mock THPT đã vào nội dung nhưng chưa chạy runtime. **42 hàng** chưa có liên kết mẫu riêng gồm 33 hàng CEFR và 9 trải nghiệm nội dung cố định.

## Nguồn và quyền sử dụng

`sources.csv` có 98 bản ghi, gồm URL nội dung và cột `terms_url`. 96 nguồn là tham khảo/ứng viên; 2 nguồn ở HOLD vì quyền phân phối chưa rõ. 108/108 ô áp dụng trong `reference_source_status` có nguồn làm căn cứ cho cấp độ, cấu trúc thi hoặc quy tắc ngữ pháp; 12 ô không cần nguồn chuẩn hóa riêng. Nguồn cấu trúc chính:

- **CEFR:** CEFR-J Wordlist v1.6 chỉ tới A1–B2. Dù trang tải nêu có thể dùng với ghi công, trang liên hệ hiện hành yêu cầu xin phép trước khi dùng thương mại; hồ sơ repo chưa chứng minh đã nhận phép. Không dùng CEFR-J để gán từ C1. Oxford 5000 vẫn ở HOLD; CEFR Companion Volume 2020 chỉ làm tham chiếu mục tiêu, không chép descriptor. [CEFR-J resources](https://www.cefr-j.org/download.html), [CEFR-J commercial-use guidance](https://www.cefr-j.org/contact_eng.html), [Oxford 5000](https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_5000_by_CEFR_level.pdf), [OUP legal notice](https://www.oxfordlearnersdictionaries.com/legal-notice.html), [CEFR Companion Volume 2020](https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2020/16809ea0d4).
- **Vocabulary/grammar:** Cambridge Grammar tham chiếu word formation, collocation, verb patterns, adjective phrases, phrasal verbs, have/get causative, substitution và fronting; British Council LearnEnglish tham chiếu past deductions, conditional inversion, participle clauses, verb-preposition patterns, used to, ellipsis, avoiding repetition, emphasis/inversion, relative clauses, mixed conditionals, advanced passives, negative inversion và contrasting ideas. Manchester Academic Phrasebank chỉ hỗ trợ chức năng báo cáo kết quả; không lấy cụm mẫu hay ví dụ. Tất cả nguồn này có bản quyền và chỉ dùng làm tài liệu kiểm tra nguyên tắc; không chép ví dụ/bài tập. Trang BC adjective-prepositions ở mục A1–A2 chỉ hỗ trợ nguyên tắc học theo cặp, không xác nhận level B2. Không nguồn nào gán cấp CEFR cho phrase entries. [Cambridge adjective phrases](https://dictionary.cambridge.org/grammar/british-grammar/adjective), [Cambridge phrasal verbs](https://dictionary.cambridge.org/us/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs?q=Phrasal+verbs), [Cambridge causative have](https://dictionary.cambridge.org/grammar/british-grammar/have-something-done), [Cambridge get](https://dictionary.cambridge.org/grammar/british-grammar/get), [Cambridge substitution](https://dictionary.cambridge.org/grammar/british-grammar/substitution), [Cambridge fronting](https://dictionary.cambridge.org/grammar/british-grammar/fronting), [Cambridge word patterns](https://dictionary.cambridge.org/grammar/british-grammar/word-patterns), [BC phrasal verbs](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs), [BC phrasal verb word order](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/word-order-phrasal-verbs), [BC used to](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2-grammar/different-uses-of-used-to), [BC ellipsis](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/ellipsis), [BC avoiding repetition](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/avoiding-repetition-text), [Manchester Academic Phrasebank: reporting results](https://www.phrasebank.manchester.ac.uk/reporting-results/), [BC non-defining relatives](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-non-defining-relative-clauses), [BC mixed conditionals](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed), [BC advanced passives](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/advanced-passives-review), [BC negative inversion](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-after-negative-adverbials), [BC contrasting ideas](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/contrasting-ideas), [Cambridge word formation](https://dictionary.cambridge.org/grammar/british-grammar/word-formation_2), [Cambridge collocation](https://dictionary.cambridge.org/grammar/british-grammar/collocation_2), [Cambridge verb patterns](https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb), [BC verb-preposition patterns](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-prepositions), [BC -ing/infinitive contrasts](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning), [BC reporting verbs](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/patterns-reporting-verbs), [BC cleft emphasis](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/emphasis-cleft-sentences-inversion-auxiliaries), [BC past deductions](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past), [inverted conditionals](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals), [participle clauses](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/participle-clauses).
- **IELTS:** Trang Reading xác nhận các dạng câu hỏi và format toàn bài; trang Listening liệt kê chọn nhiều, matching, gắn nhãn sơ đồ và completion. Trang Writing xác nhận Task 1 tối thiểu 150 từ/~20 phút, Task 2 tối thiểu 250 từ/~40 phút và Task 2 có trọng số gấp đôi. Trang General Training mô tả thư Task 1 và ba ý cần trả lời. Dùng format/tiêu chí để viết mẫu mới; không sao chép đề, passage, chart, script hay descriptor. [Academic Reading format](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/), [Listening format](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening), [Academic Writing format](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing), [General Training Writing format](https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing), [Academic sample questions](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test), [General Training samples](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/general-training-test), [Writing criteria](https://cdn.ielts.org/Guides/ielts-writing-key-assessment-criteria.pdf).
- **Kew, NOAA, EPA, FWS và NPS:** Tài liệu kỹ thuật, fact pages và case study được dùng để đối chiếu quy trình bảo tồn hạt, chức năng/khôi phục đầm lầy, tác động ánh sáng ban đêm và phạm vi một nghiên cứu sở thích ánh sáng. Nội dung app diễn đạt lại; không sao chép bài viết, figure, hình hay câu hỏi. Link theo từng nguồn nằm trong `sources.csv` và [sổ provenance IELTS Reading](batches/ielts-reading-full-set.csv).
- **Kew/MSBP:** Tiêu chuẩn kỹ thuật mô tả đánh số mẫu, làm khô/làm sạch, bảo quản kín ở -20°C, lưu bản sao ở cơ sở địa lý riêng và theo dõi khả năng nảy mầm. Tài liệu riêng về làm khô và bài tổng quan Kew giúp kiểm tra điều kiện và giới hạn của các loài không chịu được làm khô. Passage diễn đạt lại dữ kiện; không sao chép văn bản hoặc hình kỹ thuật. [MSBP Seed Conservation Standards](https://brahmsonline.kew.org/msbp/Training/Standards), [MSBP seed drying methods](https://brahmsonline.kew.org/Content/Projects/msbp/resources/Training/08-Small-scale-drying-methods.pdf), [Kew Millennium Seed Bank facts](https://www.kew.org/read-and-watch/millennium-seed-bank-25-facts).
- **TOEIC:** ETS xác nhận 7 Part của Listening and Reading. Hướng dẫn Speaking and Writing được dùng để kiểm số câu và nhóm nhiệm vụ; không dùng để tuyên bố điểm hoặc rubric của ứng dụng là điểm ETS. [ETS Listening and Reading](https://www.ets.org/toeic/about/listening-reading.html), [ETS Speaking and Writing User Guide](https://www.jp.ets.org/pdfs/toeic/toeic-speaking-writing-score-user-guide.pdf).
- **THPT:** cấu trúc Bộ GDĐT công bố từ 2025 nêu Ngoại ngữ 40 câu/50 phút và cho phép điều chỉnh số câu khi xây dựng đề; báo cáo năm 2026 nói độ khó tiếng Anh được điều chỉnh giữa các năm. Hướng dẫn 2026–2027 và đề án thi máy tính chưa chốt định dạng tiếng Anh năm 2027. App hiện có **436 đề đủ 40 câu**: 435 đề gốc B–IK/17.400 câu và một đề cũ, cùng một mock ngắn 15 câu. IK–LR đóng góp 4.800 câu mới; blueprint 6+6+5+5+18 là lựa chọn luyện tập do app đặt. Đề tự soạn chưa hiệu chuẩn tâm trắc và không dự đoán cấu trúc 2027. [Cấu trúc Bộ GDĐT từ 2025](https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html), [đề tham khảo](https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-tham-khao-ky-thi-tot-nghiep-thpt-tu-nam-2025-159.html).

Các nguồn có thể dùng nội dung cần kiểm ở cấp trang, revision hoặc tệp. Wikibooks phần lớn văn bản theo CC BY-SA 4.0/GFDL và yêu cầu ghi công, share-alike; một số trang có ngoại lệ. Tatoeba mặc định CC BY 2.0 FR cho câu văn bản, còn audio có giấy phép riêng theo contributor. Common Voice hiện cung cấp dataset qua Mozilla Data Collective, CC0 trừ khi dataset cụ thể ghi khác; điều khoản cũng giới hạn việc mirror/phân phối dataset ra nền tảng khác. Wiktionary, Wikimedia Commons và Simple English Wikipedia cần kiểm giấy phép tại entry/file/article cụ thể, đặc biệt với audio và hình. Chưa chọn hoặc kiểm một clip Common Voice, câu Tatoeba, media Commons hay bài Simple English Wikipedia cụ thể. Cambridge Dictionary làm nguồn tham khảo IPA/trọng âm và các mục từ cụ thể, gồm sáu mục môi trường, ba cặp danh từ–động từ và 28 headword đời sống B2; không chép định nghĩa, corpus example hay audio. [Wikibooks copyright](https://en.wikibooks.org/wiki/Wikibooks:Copyrights), [Tatoeba terms](https://tatoeba.org/en/terms_of_use), [Common Voice terms](https://commonvoice.mozilla.org/terms/en.html), [Wiktionary copyright](https://en.wiktionary.org/wiki/Wiktionary:Copyrights), [Commons licensing](https://commons.wikimedia.org/wiki/Commons:Licensing), [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Terms_of_Use), [Cambridge Dictionary copyright notice](https://dictionary.cambridge.org/about.html).

## Lô học liệu đã tích hợp: môi trường B2

Đã thêm sáu mục **carbon dioxide, carbon footprint, carbon monoxide, climate change, environmentally friendly** và **global warming** vào sổ từ và unit CEFR `b2-problems`. Unit có hội thoại mới, passage hư cấu B2, bốn câu đọc hiểu và sáu bài luyện từ mục. Nội dung nằm trong `content/data/wave-b2-more.ts`, `content/readings.ts` và `content/units/upper.ts`; trang [Nguồn](/nguon) trong app ghi công và nối tới từng mục tham khảo.

CEFR-J xác nhận headword, từ loại và cấp B2 trong workbook; Cambridge Dictionary được tra để đối chiếu IPA Mỹ và nhãn B2. Cambridge xác nhận nội dung từ điển có bản quyền; app không chép định nghĩa, corpus example hay audio. Nghĩa tiếng Việt, câu ví dụ, passage và câu hỏi đều tự soạn. [Bảng provenance từng mục](batches/cefr-b2-environment.csv) lưu URL trực tiếp và phạm vi tham chiếu. Cấp B2 cho passage là ước lượng biên tập theo từ vựng/cấu trúc; chưa được chuyên gia đánh giá độc lập. Tại thời điểm bàn giao lô môi trường, gói SQLite Android có 6.982 mục từ, 59 unit, 41 passage, 1.376 activity và 13 prompt. Chưa chạy app runtime trên web/Android.

Ở thời điểm kết thúc lô môi trường, file khoảng trống B2 báo 28 headword. Khi sửa bộ dò để nhận diện đúng dòng `export` đã có trong sổ từ, xác nhận 27 headword thật sự còn thiếu và một headword có sẵn cần bổ sung từ loại. Lô mới dưới đây thêm 27 mục mới, dùng lại mục `export` hiện có và cập nhật nó sang danh từ/động từ; sau khi chạy lại `scripts/gap-cefrj.mjs`, danh sách B2 còn 0. A1 còn 3 headword, A2–B1 không còn headword thiếu theo cùng phép đối chiếu.

## Lô học liệu đã tích hợp: trọng âm danh từ–động từ

Unit phát âm `pron-word-stress` được làm lại thành bài B2 về ba cặp **record, increase** và **export**. Cambridge xác nhận cách nhấn âm Mỹ khác nhau theo từ loại; nhãn cấp độ thay đổi theo nghĩa/POS, nên cấp B2 của bài là nhãn biên tập chứ không khẳng định mọi nghĩa của các từ đều B2. Đối thoại, câu ví dụ và câu hỏi viết mới; audio phát trong app là TTS thiết bị/trình duyệt. Không sao chép recording, định nghĩa hay ví dụ corpus Cambridge. [Sổ kiểm chéo từng cặp](batches/cambridge-stress-shifts.csv) lưu phiên âm tham khảo, level theo nghĩa và URL mục cụ thể.

Lô này nối vào track phát âm và gói Android. Dạng `speak` hiện kiểm transcript, không chấm vị trí trọng âm; bài cho người học nghe mẫu TTS và tự đọc đối chiếu. Cần kiểm runtime trên web/Android và tiếp tục rà nguồn cho toàn bộ bảng IPA cùng recording người thật trước khi tính EXP-IPA là đủ nguồn.

## Lô học liệu đã tích hợp: IELTS Writing

Đã thay ba đặc tả Writing bằng prompt đủ ngưỡng chính thức và bài mẫu tự soạn trong `content/prompts.ts`: Academic Task 1 dùng dữ liệu thư viện hư cấu hiển thị dạng text (178 từ), General Training Task 1 là thư về lớp học (193 từ), và Task 2 bàn xe buýt/đường sá (280 từ). Nguồn IELTS xác nhận 150 từ cho Task 1, 250 cho Task 2, thời lượng khuyến nghị và trọng số Task 2; bài mẫu không lấy từ nguồn chính thức. [Bảng provenance ba prompt](batches/ielts-writing-prompts.csv) ghi URL, độ dài và giới hạn. Gói SQLite Android đã tạo lại; kiểm tra trực tiếp DB xác nhận tổng 13 prompt và ba ID mới có ngưỡng/độ dài lần lượt 150/178, 150/193 và 250/280 từ. Chưa kiểm tra luồng chạy trong app.

Writer chỉ bắt buộc số từ; không có chart widget, timer hoặc rubric riêng. Phản hồi AI nếu bật là ước lượng và không phải band IELTS. Ba nội dung được đưa vào gói Android; chưa chạy app runtime.

## Lô học liệu đã tích hợp: IELTS Reading lớn

Đã nối ba passage B2 biên tập vào ba lesson Reader: `read-seed-bank` (364 từ), `read-salt-marsh` (952 từ) và `read-night-light` (878 từ), tổng **2.194 từ**. Bộ có **40 ô trả lời**: tám ở passage đầu, 16 ở passage hai và 16 ở passage ba. Các dạng gồm MCQ, TFNG, YNNG, single-gap completion, short answer và matching feature một-một. Hai matching group có bốn cặp mỗi nhóm; Reader lưu mỗi nhóm thành một `MatchActivity`, nên 40 ô trả lời tương ứng 34 activity cards trong passage.

Nội dung tự viết và tổng hợp từ tiêu chuẩn Kew/MSBP, NOAA, EPA, một case study Parker River, U.S. Fish & Wildlife Service và National Park Service. Các nguồn hỗ trợ dữ kiện; không có đoạn văn, câu hỏi, đáp án, hình hoặc sơ đồ nào được sao chép. [Sổ provenance cho bộ ba passage](batches/ielts-reading-full-set.csv) ghi từng nguồn và giới hạn. Ba lesson có bài luyện/checkpoint, còn mỗi nút Đọc mở passage cùng nhóm câu hỏi của nó.

Gói SQLite Android đã tạo lại: **59 unit, 41 passage và 1.376 activity**. Kiểm tra DB xác nhận độ dài từng passage, 40 ô trả lời, loại hoạt động và các lựa chọn/đáp án; chưa chạy luồng Reader trên web/Android. Độ dài và số ô bám quy mô Academic Reading, nhưng đây chưa phải một bài thi hẹn giờ hoặc band score: ba passage mở theo từng lesson, task identity TFNG/YNNG nằm trong prompt, fill không có trường word cap, match chưa có distractor, và chưa hỗ trợ matching headings hay diagram. [IELTS Academic Reading format](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/) nêu bài thi gồm ba phần, 40 câu, 60 phút và 2.150–2.750 từ.

Trang NGSL khi kiểm tra hiển thị footer/branding cờ bạc không liên quan cạnh nội dung danh sách. Bản ghi `SRC-NGSL-HOLD` bị loại khỏi mọi kết luận về license và độ phủ cho đến khi xác minh lại được publisher và bản tải chính thức. Mẫu JSON và đặc tả trong gói này đều là nội dung tự biên soạn; không chép câu hỏi, passage, transcript, hình hay audio từ IELTS, ETS, Bộ GDĐT hoặc kho dữ liệu bên thứ ba.

## Lô học liệu mới: CEFR-J B2 everyday systems

Đã thêm 27 headword mới, mở rộng mục `export` vốn có và tạo một unit B2 cùng ba bài đọc hư cấu về dịch vụ cộng đồng, cách nhìn ngôn ngữ và phòng trải nghiệm số. Workbook CEFR-J có 30 dòng từ loại cho 28 headword vì `export` và `upside down` mỗi mục có hai POS. Lesson có 15 hoạt động và 5 câu checkpoint; ba passage có tổng 15 câu đọc hiểu. Bài học dùng đủ 11 kiểu `Activity` hiện có, gồm nghe, chép chính tả, nói, viết, sửa lỗi, đúng/sai và sắp xếp hội thoại.

CEFR-J Wordlist v1.6 xác nhận headword/POS/mức B2 và được ghi công theo hướng dẫn nguồn. Cambridge Dictionary chỉ làm tham khảo phiên âm Mỹ ở từng mục; app không chép định nghĩa, ví dụ corpus hay audio. Nghĩa tiếng Việt, ví dụ, hội thoại, passage và đáp án đều tự biên soạn. `stock market` được đánh B2 trong CEFR-J nhưng entry Cambridge đã xem ghi C1 cho sense đó; cấp độ trong app theo nguồn CEFR-J, không phải tuyên bố cấp độ thống nhất giữa từ điển. [Sổ provenance từng headword](batches/cefr-b2-everyday-systems.csv) ghi URL, POS, IPA và khác biệt nguồn.

`content/sources/gap-b2.txt` được tạo lại sau lô này và không còn headword B2 thiếu theo phép đối chiếu CEFR-J. Gói Android SQLite được tái tạo: **7.009 từ, 60 unit, 44 passage, 1.411 activity và 13 prompt**. Chưa chạy app runtime trên web hoặc Android.

## Lô học liệu trước: C1 Evidence & Public Decisions

Đã thêm bốn unit C1 và bốn passage gốc về đảo nhiệt đô thị, xử lý thực phẩm dư, hạ tầng xanh và quản trị rủi ro AI. Mỗi passage dài 347–390 từ, tổng **1.479 từ** và có tám câu đọc hiểu, tổng **32 câu**. Mỗi unit có tám bài luyện và bốn câu checkpoint, tổng **48 hoạt động**; cả 11 kiểu `Activity` hiện có đều xuất hiện trong các unit. Kèm mỗi bài đọc có hội thoại và câu luyện nghe/nói/viết; tiếng nghe là TTS hiện có của app.

EPA xác nhận dữ kiện về heat island, cây xanh, Wasted Food Scale và lợi ích/giới hạn của hạ tầng xanh; NIST AI RMF 1.0 xác nhận các chức năng và cách tiếp cận theo bối cảnh. Passage, câu hỏi, hội thoại và hoạt động đều tự viết; không dùng lại văn bản, hình, biểu đồ hay audio nguồn. [Sổ provenance từng passage](batches/c1-evidence-public-decisions.csv) ghi URL, claims đã đối chiếu và giới hạn. Nhãn C1 là ước lượng biên tập theo độ phức tạp văn bản/nhiệm vụ, chưa được chuyên gia hoặc công cụ thẩm định độc lập.

Passage AI ghi rõ chỉ tham chiếu NIST AI RMF 1.0 (2023); trang trạng thái NIST thông báo dự thảo mới vào **09-12-2026**, nên không dùng bản 1.0 để tuyên bố đây là hướng dẫn mới nhất. Oxford 5000 được tra như ứng viên cho từ vựng C1 nhưng **không nhập từ nào**: OUP bảo lưu quyền sao chép/phân phối, chưa có giấy phép rõ cho tuyển tập dùng trong app; nguồn được giữ ở HOLD trong `sources.csv`.

Gói SQLite Android sau lô này có **7.009 từ, 64 unit, 48 passage, 1.491 activity và 13 prompt**. Kiểm tra DB chỉ đọc xác nhận bốn unit có 12 hoạt động mỗi unit, bốn passage có tám câu mỗi bài và toàn bộ 11 kiểu hoạt động được dùng. Chưa chạy giao diện app trên web/Android.

## Lô mới: C1 Public Systems & Evidence

Đã tích hợp thêm **8 unit C1**, **8 passage gốc**, **64 câu Reader** và **96 hoạt động luyện tập/checkpoint**. Chủ đề gồm tái sử dụng nước, nước ngầm, lưu trữ điện dài hạn, chỉ số nhiệt san hô, stewardship kháng sinh ngoại trú, lối băng qua cho động vật, cảnh báo công chúng và độ bất định của dự báo sóng nhiệt biển. Toàn bộ 11 kiểu Activity hiện có xuất hiện trong lô; nghe dùng TTS hiện có.

Các dữ kiện được kiểm tra ở trang EPA, USGS, DOE, NOAA, CDC, FHWA và FEMA, gồm giới hạn và điều kiện sử dụng từng nguồn. Dự báo marine heatwave của NOAA được mô tả là thử nghiệm/dành cho nghiên cứu; bài CDC là tình huống học ngôn ngữ về rà soát hệ thống, không phải lời khuyên điều trị cá nhân. Passage, câu hỏi, hội thoại và hoạt động đều do app soạn; không sao chép văn bản, biểu đồ, bản đồ, công thức, hình hoặc audio. [Sổ provenance tám passage](batches/c1-public-systems.csv) ghi URL, dữ kiện và giới hạn từng nguồn. Nhãn C1 là ước lượng biên tập, chưa qua thẩm định độc lập.

Đã thêm nội dung vào khóa CEFR, Reader, trang [Nguồn](/nguon), ma trận và chỉ mục mẫu; gói Android hiện được tái tạo với **7.009 từ, 72 unit, 56 passage, 1.651 activity và 13 prompt**. Tám passage mới dài tổng cộng **2.449 từ**. Kiểm tra chỉ đọc xác nhận mỗi passage có tám câu, mỗi unit có 12 hoạt động và các tham chiếu nguồn/mẫu mở được. Chưa chạy giao diện web/Android.

## Lô mới: Bốn đề luyện THPT gốc D–G

Đã thêm bốn mock đầy đủ, mỗi đề **40 câu trắc nghiệm một đáp án trong 50 phút**, tổng **160 câu mới**—gấp đôi lô B/C trước. Blueprint mỗi đề gồm 6 câu điền thông báo, 6 câu điền tờ rơi, 5 câu sắp xếp, 5 câu chèn câu và 18 câu đọc hiểu qua hai passage gốc (9 câu mỗi passage). Tám passage mới nói về thử nghiệm cầu giấy và lưu trữ ký ức ở bảo tàng (D), bảng thực đơn và podcast trường học (E), bản đồ chỗ học và phụ đề sân khấu (F), tranh tường cộng đồng và học kèm (G). Điểm luyện 0,25/câu.

Thông báo cấu trúc, đề tham khảo và báo cáo kỳ thi Bộ GDĐT chỉ dùng để kiểm tra định dạng/bối cảnh; ngữ liệu, câu hỏi, phương án, đáp án và giải thích đều tự viết. Đây không phải đề chính thức và chưa hiệu chuẩn độ khó/tâm trắc theo kỳ thi 2026. [Bảng provenance và blueprint D–G](batches/thpt-practice-papers-dg.csv) ghi nguồn và giới hạn. Nội dung được tích hợp vào bộ chọn mock, `content/exams.ts`, trang [Nguồn](/nguon), ma trận và chỉ mục mẫu. Gói SQLite sau đợt này có **7.009 từ, 72 unit, 56 passage, 1.891 activity, 24 đề và 13 prompt**; tám passage thi được nhúng trong hoạt động đề, không tính vào số Reader passages độc lập. Đã đối soát mapping và cấu trúc dữ liệu trong DB; chưa chạy luồng giao diện.

## Lô mới: Sáu đề luyện THPT gốc H–M

Đợt này thêm **sáu đề, 240 câu mới**, nhiều hơn lô D–G trước đó 80 câu. Mỗi đề có 40 câu trắc nghiệm một đáp án, 50 phút, 0,25 điểm/câu và blueprint luyện tập 6 câu điền thông báo + 6 tờ rơi + 5 sắp xếp + 5 chèn câu + 18 đọc hiểu (hai passage, mỗi passage 9 câu). Sáu chủ đề gồm Innovation Day và sửa quần áo (H); phòng trưng bày lịch sử và chuyến đi vẽ bản đồ (I); lễ hội ngôn ngữ và ngày chơi cờ (J); chiếu phim/luyện nói cùng khảo sát lối sang đường và xe chở sách dễ tiếp cận (K); thử thách thiết kế không gian học và workshop makers cùng tầng thư viện yên tĩnh/kiểm kê trang phục (L); biểu diễn âm nhạc/trợ giúp số cùng bảng tin cộng đồng/câu lạc bộ hội thoại (M).

Lũy kế tại thời điểm đó từ B đến M có **12 đề gốc/480 câu**; app còn một đề THPT đủ 40 câu dựa trên bộ cũ và một mock ngắn 15 câu. Bộ GDĐT xác nhận cấu trúc ngoại ngữ một đáp án/40 lệnh hỏi/50 phút và bối cảnh điều chỉnh độ khó năm 2026; nguồn này chỉ xác minh định dạng. Tất cả ngữ liệu, câu hỏi, đáp án, phương án và giải thích H–M đều tự soạn; không phải đề chính thức và chưa hiệu chuẩn tâm trắc. [Provenance và blueprint từng đề H–M](batches/thpt-practice-papers-hm.csv). Gói Android tại mốc H–M có **7.009 từ, 72 unit, 56 Reader passage, 2.131 activity, 30 đề và 13 prompt**; các passage đề được nhúng trong câu hỏi, không tính là Reader passage độc lập. Đã kiểm tra DB theo ID, thứ tự, số câu, đáp án, giải thích, blueprint, thời gian, điểm và phân bố vị trí đáp án; giao diện app chưa chạy.

## Lô mới: Chín đề luyện THPT gốc N–V

Lô này bổ sung **chín đề, 360 câu mới**, nhiều hơn lô H–M trước 120 câu (50%). Mỗi đề có 40 câu trắc nghiệm một đáp án, 50 phút, 0,25 điểm/câu. Blueprint luyện tập gồm 6 câu điền thông báo + 6 tờ rơi + 5 sắp xếp + 5 chèn câu + 18 câu đọc hiểu qua hai passage gốc (9 câu mỗi passage). Chủ đề gồm book swap và bird walk; open lab và timebank; triển lãm ảnh và kiểm tra xe đạp; picnic ngôn ngữ và câu lạc bộ đọc; science trail và chỗ học yên tĩnh; hội chợ sổ tay và buổi vẽ mural; open mic và workshop nấu ăn; ngày hội nghề nghiệp và buổi trồng cây; thử thách thiết kế và giờ kể chuyện gia đình.

Các tình huống thông báo/tờ rơi và passage đều hư cấu; câu hỏi, phương án, đáp án và giải thích đều tự soạn. Nguồn Bộ GDĐT kiểm tra định dạng đã công bố và bối cảnh; hướng dẫn 2026–2027 không nêu số câu hay blueprint tiếng Anh mới cho 2027. Vì vậy N–V là bài luyện bổ sung theo mẫu 2025, không phải đề chính thức hoặc dự đoán 2027; chưa hiệu chuẩn tâm trắc. [Provenance và blueprint từng đề N–V](batches/thpt-practice-papers-nv.csv). Lũy kế B–V hiện có **21 đề gốc/840 câu**; app có 22 đề THPT đầy đủ gồm 21 đề gốc và một đề cũ, cộng một mock ngắn 15 câu. Gói SQLite sau lô này có **7.009 từ, 72 unit, 56 Reader passage, 2.491 activity, 39 đề và 13 prompt**; passage đề được nhúng trong câu hỏi, không tính là Reader passage độc lập. Đã kiểm tra DB theo ID, thứ tự, số câu, lựa chọn, đáp án, giải thích, blueprint, thời gian, điểm và phân bố đáp án. Giao diện app chưa chạy.

## Lô mới: Mười hai đề luyện THPT gốc W–AH

Lô này bổ sung **12 đề, 480 câu mới**, nhiều hơn N–V trước 120 câu (33,3%). Mỗi đề có 40 câu trắc nghiệm một đáp án, 50 phút, 0,25 điểm/câu; blueprint luyện tập gồm 6 câu điền thông báo + 6 tờ rơi + 5 sắp xếp + 5 chèn câu + 18 đọc hiểu qua hai passage gốc. Chủ đề trải từ repair cafe, biodiversity fair, youth radio và festival đến campus access, food pantry, pollinator path, climate forum, oral history và thư viện dùng chung dụng cụ/thể thao.

Toàn bộ ngữ liệu và câu hỏi W–AH là tình huống hư cấu do app tự soạn. Nguồn Bộ GDĐT xác nhận mẫu luyện 2025 và cung cấp bối cảnh: bài viết về đề án thi trên máy tính nêu khả năng dùng audio, ảnh, video, mô phỏng cùng lộ trình đề xuất từ 2027, nhưng không chốt cấu trúc riêng cho tiếng Anh. Vì vậy W–AH không phải đề chính thức hoặc dự báo format 2027, và chưa hiệu chuẩn tâm trắc. [Provenance từng đề W–AH](batches/thpt-practice-papers-w-ah.csv). Lũy kế B–AH có **33 đề gốc/1.320 câu**; app có 34 đề đủ 40 câu gồm 33 đề gốc và một đề cũ, cộng một mock ngắn 15 câu. Gói SQLite tại mốc W–AH có **7.009 từ, 72 unit, 56 Reader passage, 2.971 activity, 51 đề và 13 prompt**; các passage trong mock được nhúng trong hoạt động đề, không tính vào Reader passage.

## Lô mới: Từ vựng, ngữ pháp và 15 đề THPT AI–AW

Sổ từ thêm **48 cụm từ**: 24 collocation B2 và 24 cụm C1 về lập luận, bằng chứng và độ bất định. Chúng được đưa vào hai unit từ vựng, cùng một unit B2 về họ từ; phần học có 24 mục B2, 24 mục C1, 36 hoạt động/checkpoint và một passage Reader B2 cùng một passage C1 (mỗi bài có tám câu). Bốn bài ngữ pháp mới có 16 bài tập: word formation, modal suy luận về quá khứ, điều kiện đảo ngữ và mệnh đề phân từ.

Thêm **15 đề AI–AW, tổng 600 câu**, nhiều hơn W–AH trước 120 câu (25%). Mỗi đề có 40 câu/50 phút; blueprint luyện tập 6 câu collocation/từ vựng + 6 ngữ pháp + 5 sắp xếp + 5 chèn câu + 18 đọc hiểu qua hai passage hư cấu. Câu từ vựng xoay quanh 48 phrase entries; câu ngữ pháp luyện word formation, past modals, conditionals, inversion và participle clauses. Bộ GDĐT xác nhận khung đã công bố từ 2025, không phải blueprint riêng của ứng dụng; cấu trúc thi tiếng Anh 2027 chưa được dùng làm căn cứ dự đoán. [Provenance từng đề AI–AW](batches/thpt-practice-papers-ai-aw.csv).

Cambridge Grammar được dùng để kiểm tra nguyên tắc collocation và cấu tạo từ; British Council LearnEnglish để đối chiếu cấu trúc modal, đảo ngữ và participle clause. Không sao chép ví dụ hoặc bài tập. 48 phrase entries, nghĩa, ví dụ, câu hỏi và passage do app tự viết. Nhãn B2/C1 cho phrase bank là **ước lượng biên tập**, không do Cambridge xác nhận; IPA của cụm nhiều từ là phiên âm biên tập, chưa qua rà soát phát âm độc lập. [Ledger từng phrase/bài](batches/cefr-vocabulary-grammar-ai-aw.csv). Hướng dẫn CEFR-J hiện hành yêu cầu xin phép trước khi dùng thương mại; repo chưa có hồ sơ thể hiện đã nhận phép, nên báo cáo không gọi nguồn này là đã cleared thương mại.

Gói Android được tái tạo với **7.057 mục từ, 75 unit, 58 passage, 3.639 activity, 66 đề và 13 prompt**. Phần THPT lũy kế B–AW có **48 đề gốc/1.920 câu**; app có thêm một đề cũ và một mock ngắn 15 câu. Đã đóng gói dữ liệu nhưng chưa chạy giao diện web/Android hoặc kiểm tra runtime cho các unit mới.

## Lô mới: 33 đề AX–CD và verb-pattern vocabulary/grammar B2–C1

Thêm **33 đề THPT AX–CD, tổng 1.320 câu mới**, vượt lô AI–AW trước 720 câu (120%). Mỗi đề có 40 câu trắc nghiệm một đáp án/50 phút; blueprint luyện tập 6 câu từ vựng, 6 grammar, 5 sắp xếp, 5 chèn câu và 18 câu đọc hiểu trên hai passage hư cấu. Lũy kế có **81 đề gốc B–CD/3.240 câu**, cộng một đề đủ 40 câu cũ và mock ngắn 15 câu. Cấu trúc Bộ GDĐT chỉ xác nhận khung công bố từ 2025; đề app tự soạn, không phải đề chính thức, chưa hiệu chuẩn tâm trắc và không dự đoán cấu trúc 2027. [Ledger từng đề AX–CD](batches/thpt-practice-papers-ax-cd.csv).

Sổ từ thêm **48 phrase entries mới**: 24 B2 về động từ–giới từ và 24 C1 về quan hệ, nguồn gốc và điều kiện của một nhận định. Hai unit mới có 24 phrase entries mỗi unit, 8 bài luyện + 4 checkpoint, cùng hai passage Reader mới (mỗi bài 8 câu). Bốn bài grammar có 16 bài tập, tập trung verb-preposition patterns, -ing/to-infinitive đổi nghĩa, reporting verbs và câu chẻ. Cambridge Grammar/British Council được mở để kiểm tra mẫu ngữ pháp; các trang chỉ hỗ trợ nguyên tắc, không chứng nhận từng cụm hoặc nhãn CEFR. Nghĩa tiếng Việt, câu ví dụ, giải thích, bài đọc, câu hỏi và đáp án đều tự viết. Nhãn B2/C1 và IPA cụm từ là ước lượng biên tập, cần rà soát độc lập. [Ledger từ vựng, bài grammar và Reader](batches/vocabulary-grammar-ax-cd.csv).

Gói Android ở mốc AX–CD có 7.105 mục từ, 77 unit, 60 Reader passage, 5.015 activity, 99 đề và 13 prompt; số này được lưu làm lịch sử lô.

## Lô CE–EF: 64 cụm từ, sáu bài grammar và 54 đề

Phrase bank thêm **64 mục mới**: 32 cụm adjective + preposition B2 và 32 cụm nối ý/điều kiện/nhượng bộ C1. Hai unit mới có 8 bài luyện và 4 checkpoint mỗi unit; hai Reader passage hư cấu có tổng 16 câu hỏi. Sáu bài grammar B2–C1 có 24 bài tập: adjective-preposition complements, non-defining relative clauses, mixed conditionals, advanced passive reporting, inversion sau negative adverbials và contrast/concession. [Sổ provenance từ vựng, grammar và Reader](batches/vocabulary-grammar-ce-ef.csv) ghi nguồn, phạm vi tham chiếu và lưu ý biên tập. British Council/Cambridge chỉ xác nhận nguyên tắc hoặc cách kết hợp cấu trúc; riêng bài British Council adjective-prepositions ở mục A1–A2 không được dùng làm chứng cứ cấp B2. Không lấy ví dụ/bài tập nguồn; nghĩa, ví dụ, giải thích, bài tập, passage và câu hỏi đều tự soạn. Nhãn B2/C1 và IPA cụm nhiều từ là ước lượng biên tập, chưa được thẩm định độc lập.

Thêm **54 đề THPT CE–EF, tổng 2.160 câu**, nhiều hơn lô AX–CD trước 840 câu (63,6%; 1,64 lần). Mỗi đề có 40 câu trắc nghiệm một đáp án/50 phút; blueprint luyện tập 6 câu vocabulary, 6 grammar, 5 sắp xếp, 5 chèn câu và 18 đọc hiểu qua hai passage. Lũy kế B–EF có **135 đề gốc/5.400 câu**; tính thêm một đề cũ là 136 full papers, cộng mock ngắn 15 câu. [Ledger từng đề CE–EF](batches/thpt-practice-papers-ce-ef.csv). Bộ GDĐT chỉ được dùng xác nhận format đã công bố từ 2025; nội dung của app là bài luyện gốc, không chính thức, không hiệu chuẩn tâm trắc và không dự báo cấu trúc 2027.

Đã cập nhật `sources.csv`, `coverage.csv` và `samples/index.csv`; tại mốc CE–EF, ma trận có 110 dòng, 65 nguồn và 74 mẫu. `scripts/pack-course.ts` đóng gói lại SQLite Android: **7.169 mục từ, 79 unit, 62 passage, 7.239 activity, 153 đề và 13 prompt**. Chưa chạy UI hoặc luồng trả lời web/Android.

## Lô mới: 80 đề THPT EG–HH và vocabulary/grammar B2–C1

Lô EG–HH thêm **80 đề/3.200 câu trắc nghiệm**, nhiều hơn CE–EF trước 26 đề/1.040 câu (48,1%). Mỗi đề có 40 câu/50 phút theo blueprint luyện tập 6 vocabulary + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading. Lũy kế B–HH có **215 đề gốc/8.600 câu**; cộng một đề THPT cũ, app có 216 đề đủ 40 câu và một mock ngắn 15 câu. Bộ GDĐT được dùng để kiểm tra format đã công bố năm 2025 và đề tham khảo; thông báo format nói số câu có thể được điều chỉnh. Tình huống, passage, câu hỏi, lựa chọn, đáp án và giải thích trong lô là nội dung gốc; đây không phải đề chính thức, chưa hiệu chuẩn tâm trắc và không dự đoán format 2027. [Ledger provenance từng đề EG–HH](batches/thpt-practice-papers-eg-hh.csv).

Phrase bank thêm **48 phrasal verbs B2 + 48 academic collocations C1**; bốn unit (24 mục/unit) có 8 bài luyện và 4 checkpoint mỗi unit. Tám bài grammar có 32 bài tập về vị trí tân ngữ phrasal verb, multi-particle verbs, causative have/get, used to, inversion so/such, ellipsis, substitution và fronting. Bốn Reader passage hư cấu có tổng 32 câu hỏi. British Council/Cambridge và Manchester Academic Phrasebank chỉ được dùng để đối chiếu quy tắc hoặc chức năng ngôn ngữ; từng phrase, nghĩa, ví dụ, bài đọc và bài tập đều tự soạn. Nhãn B2/C1 và IPA phrase-level là ước lượng biên tập, chưa được thẩm định độc lập. [Ledger 96 phrase entries, tám bài grammar và bốn Reader](batches/vocabulary-grammar-eg-hh.csv).

Đã nối phrase bank vào lexicon, bốn unit vào lộ trình CEFR, tám article vào grammar catalog, bốn bài vào Reader và 80 đề vào bộ chọn mock; trang Nguồn được cập nhật. Lệnh npx tsx scripts/pack-course.ts đóng gói Android thành công với **7.265 mục từ, 83 unit, 66 passage, 10.551 activity, 233 đề và 13 prompt**. Chưa chạy giao diện hoặc test suite.

## Khoảng trống còn lại

- **Nguồn theo item:** 73/105 ô áp dụng chưa có provenance đủ cho item cụ thể (**32/105 đã ghi provenance hoặc phạm vi tham chiếu, 30.5%**). Các ledger theo lô mới ghi hồ sơ nguồn và phạm vi; không xác nhận từng phrase hoặc mức CEFR. Nguồn thi không thay thế hồ sơ theo câu, passage, đáp án, transcript, ảnh hoặc audio.
- **Cấp độ và phát âm:** CEFR-J chỉ tới A1–B2 trong workbook; trang liên hệ hiện hành yêu cầu xin phép trước khi dùng thương mại, hồ sơ chưa có văn bản cho phép. Oxford 5000 vẫn ở HOLD. Các phrase bank B2/C1 trong các lô AX–CD, CE–EF, EG–HH và IK–LR (400 entries) đều mang nhãn biên tập; IPA phrase-level chưa được kiểm tra độc lập. C1 phrase bank chưa thay thế một danh sách C1 được cấp phép và thẩm định.
- **Listening/reading:** Còn thiếu audio đã xác minh nội dung khớp transcript; câu nhiều đáp án; nhóm nhiều ô có word cap; map/diagram; matching headings; matching có distractor hoặc đoạn được dùng lại. TFNG/YNNG hiện dùng `choice` và để nhãn task trong prompt; Reading `fill` không có word-cap field; matching nhóm được chấm như một activity.
- **Writing/speaking:** Form hiện tại không đánh giá chất lượng theo rubric. `write` chỉ kiểm độ dài, còn `speak` chủ yếu so transcript với target; cần phản hồi rõ tiêu chí và tránh công bố IELTS band/điểm ETS. TOEIC S&W cần recording, ảnh/bảng/email làm stimulus, thời gian theo câu và rubric phù hợp.
- **Web/Android:** Không phải mọi form có tương tác tương ứng trên hai nền tảng. Android còn một số trường hợp nhập văn bản chung thay cho token/line sorting. 25 unit từ vựng, 50 bài grammar, 24 Reader passage và 436 mock THPT đủ 40 câu đã vào gói Android nhưng chưa kiểm tra runtime.
- **Provenance ở trải nghiệm:** Từ điển, bài ngữ pháp, hội thoại, bài đọc, bài viết mẫu, IPA, clip cue, shadowing, placement, checkpoint, drills và mock đã có dấu vết trong repo nhưng chưa có bảng nguồn/item/cấp độ đầy đủ.

## Kiểm tra đã thực hiện và giới hạn

- Đã parse các CSV và kiểm ID nguồn/mẫu, đường dẫn nội bộ sau cập nhật: **120 dòng ma trận, 98 nguồn, 87 dòng chỉ mục mẫu**; độ phủ tham chiếu 108/108, provenance 32/105, mẫu 77/119. Tất cả source ID và sample ID trong ma trận/ledger đều phân giải được; các đường dẫn nội bộ đã được kiểm tra. Không chạy bộ test ứng dụng.
- Đã parse JSON và đối chiếu đủ 11 discriminant của union `Activity`; kiểm trường bắt buộc, chỉ số đáp án nằm trong lựa chọn, cặp `match` không trùng giá trị bên phải, đáp án và giải thích tĩnh. **0 lỗi cấu trúc** trong 11 mẫu.
- 11 mẫu JSON và các lô trước đã được rà cấu trúc tĩnh ở các lượt trước. `npx tsx scripts/pack-course.ts` hoàn tất; SQLite hiện có **7.601 từ, 97 unit, 80 passage, 22.143 activity, 472 đề và 13 prompt**. Kiểm cấu trúc lô IK–LR: 120 đề × 40 câu; đủ bốn lựa chọn phân biệt, key/giải thích hợp lệ và cân bằng 1.200 đáp án ở từng vị trí A–D. `npx tsc --noEmit` và import kiểm tra nội dung đã hoàn tất. Chưa chạy giao diện hoặc luồng trả lời web/Android; không chạy test suite. 18 đặc tả trong `samples/proposed/gaps.md` vẫn là thiết kế, chưa thành câu hỏi chạy được. Chưa có recording/ảnh thực tế để kiểm phát hoặc so transcript.

## Việc nên làm tiếp theo

1. Bổ sung provenance cho 73 ô còn thiếu: ID item, URL trực tiếp tới entry/file/revision, quyền riêng cho text/audio/image, ghi công, ngày kiểm và đáp án/transcript; xin xác nhận CEFR-J trước khi phân phối thương mại và rà độc lập IPA phrase-level.
2. Chọn nguồn từ dataset/phần tử cụ thể, bắt đầu với audio Common Voice cần dùng qua MDC; kiểm điều khoản dataset, clip, transcript và quyền dùng giọng. Với Tatoeba/Wiktionary/Commons, giữ attribution và kiểm riêng giấy phép của từng audio/media.
3. Tìm từ vựng C1 có quyền tái phân phối rõ hoặc xin phép OUP cho Oxford 5000; thẩm định nhãn C1 của phrase bank hiện tại và rà cấp độ 35 ô CEFR theo phương pháp thống nhất.
4. Ưu tiên đặc tả thành giao diện dữ liệu: câu nhiều đáp án, nhóm nhiều blank với word limit, matching headings/distractors/đoạn tái sử dụng, ảnh/sơ đồ, stimulus dùng chung, recording và rubric cho câu trả lời mở. Bắt đầu từ 18 đặc tả IELTS/TOEIC S&W còn lại trong `samples/proposed/gaps.md`.
5. Rà chéo đáp án, độ khó và trải nghiệm của 436 mock THPT đủ 40 câu với giáo viên/người biên soạn, ưu tiên 435 đề gốc B–IK; giữ nhãn “bài luyện tự soạn”, chưa hiệu chuẩn tâm trắc.
6. Chạy luồng các unit từ vựng/ngữ pháp mới trên web và Android với câu đúng/sai; lưu lỗi chấm và khác biệt nền tảng trong chỉ mục mẫu.

## Tệp bàn giao

- [Ma trận độ phủ](coverage.csv)
- [Danh mục nguồn và điều khoản](sources.csv)
- [Mẫu Activity và chỉ mục mẫu](samples/index.csv) · [JSON mẫu](samples/activities.json)
- [Đặc tả mẫu cho dạng còn thiếu](samples/proposed/gaps.md)
- [Provenance từng mục của lô B2 môi trường](batches/cefr-b2-environment.csv)
- [Provenance Cambridge cho bài trọng âm](batches/cambridge-stress-shifts.csv)
- [Provenance cho ba prompt IELTS Writing](batches/ielts-writing-prompts.csv)
- [Bản ghi provenance cho lô seed-bank đầu tiên](batches/ielts-reading-seed-bank.csv)
- [Provenance cho bộ ba passage IELTS Reading/40 ô trả lời](batches/ielts-reading-full-set.csv)
- [Provenance bốn passage C1 Evidence & Public Decisions](batches/c1-evidence-public-decisions.csv)
- [Provenance tám passage C1 Public Systems & Evidence](batches/c1-public-systems.csv)
- [Provenance hai đề luyện THPT gốc B và C](batches/thpt-practice-papers-bc.csv)
- [Provenance bốn đề luyện THPT gốc D–G](batches/thpt-practice-papers-dg.csv)
- [Provenance sáu đề luyện THPT gốc H–M](batches/thpt-practice-papers-hm.csv)
- [Provenance chín đề luyện THPT gốc N–V](batches/thpt-practice-papers-nv.csv)
- [Provenance 12 đề luyện THPT gốc W–AH](batches/thpt-practice-papers-w-ah.csv)
- [Provenance 15 đề luyện THPT AI–AW](batches/thpt-practice-papers-ai-aw.csv)
- [Provenance phrase bank và bài ngữ pháp B2–C1](batches/cefr-vocabulary-grammar-ai-aw.csv)
- [Provenance 33 đề luyện THPT AX–CD](batches/thpt-practice-papers-ax-cd.csv)
- [Provenance 48 phrase entries, bốn bài grammar và hai Reader passage AX–CD](batches/vocabulary-grammar-ax-cd.csv)
- [Provenance 54 đề luyện THPT CE–EF](batches/thpt-practice-papers-ce-ef.csv)
- [Provenance 64 phrase entries, sáu bài grammar và hai Reader passage CE–EF](batches/vocabulary-grammar-ce-ef.csv)
- [Provenance 100 đề luyện THPT HI–JD](batches/thpt-practice-papers-hi-jd.csv)
- [Provenance 144 phrase entries, 12 bài grammar và sáu Reader passage HI–JD](batches/vocabulary-grammar-hi-jd.csv)
- [Provenance 120 đề luyện THPT IK–LR](batches/thpt-practice-papers-ik-lr.csv)
- [Provenance 192 phrase entries, 16 bài grammar và tám Reader passage IK–LR](batches/vocabulary-grammar-ik-lr.csv)

## Lô mới: 100 đề THPT HI001–HI100 và học liệu A2–B1

Lô HI–JD bổ sung **100 đề/4.000 câu**, nhiều hơn EG–HH trước 20 đề/800 câu (25%). Mỗi đề 40 câu/50 phút, blueprint luyện 6 vocabulary + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading. Bộ GDĐT chỉ được dùng để đối chiếu định dạng 2025; thông báo cho phép điều chỉnh số câu. Tất cả đề, ngữ liệu, câu hỏi, lựa chọn, đáp án và giải thích đều tự viết, hư cấu; không phải đề chính thức, chưa hiệu chuẩn tâm trắc và không dự báo format 2027. [Ledger từng đề](batches/thpt-practice-papers-hi-jd.csv).

Lô có **144 cụm A2–B1** trong sáu unit, **12 bài grammar/48 bài tập** và **sáu Reader passage/48 câu hỏi**. British Council được dùng để đối chiếu nhóm chủ đề/cấp độ tổng quát và quy tắc ngữ pháp; không sao chép ví dụ, bài tập hay đoạn đọc. Phiên âm phrase-level để trống; nhãn từ vựng là ước lượng biên tập và chưa qua thẩm định. [Ledger phrase, grammar và Reader](batches/vocabulary-grammar-hi-jd.csv).

Kiểm tra tĩnh: 144/144 câu ví dụ có chứa nguyên cụm đích; đáp án Reader được xoay qua các vị trí. Lô đã được đóng gói vào SQLite Android. Chưa chạy màn học web/Android.

## Lô mới: 120 đề THPT IK001–IK120 và vocabulary/grammar B2–C1

Lô IK–LR bổ sung **120 đề/4.800 câu**, nhiều hơn lô HI–JD trước 20 đề/800 câu (20%). Mỗi đề 40 câu/50 phút theo blueprint 6 vocabulary + 6 grammar + 5 ordering + 5 sentence insertion + 18 reading. Bộ GDĐT xác minh định dạng mẫu công bố năm 2025, không xác minh nội dung ứng dụng và thông báo cho biết số câu có thể được điều chỉnh. Đề hoàn toàn tự soạn, hư cấu, không chính thức, chưa hiệu chuẩn tâm trắc và không dự báo định dạng 2027. [Ledger từng đề](batches/thpt-practice-papers-ik-lr.csv).

Thêm **192 phrase entries** trong tám unit B2–C1, **16 bài grammar/64 bài tập** và **tám Reader passage/64 câu hỏi**. Chủ đề gồm dự án, nghiên cứu, quyết định dịch vụ, lập luận, đánh giá bằng chứng, quản trị, rủi ro và hedging. Cambridge/British Council/Manchester Phrasebank chỉ đối chiếu mẫu từ và quy tắc; không nhập phrase template, ví dụ, văn bản hay bài tập. Phrase-level CEFR và IPA chưa được xác minh độc lập. [Ledger phrase, grammar và Reader](batches/vocabulary-grammar-ik-lr.csv).

Kiểm tra tĩnh: 192/192 câu ví dụ có cụm đích; 120 đề có 40 câu, không có đáp án ngoài phạm vi hoặc lựa chọn trùng; 4.800 đáp án phân bố đều 1.200 ở mỗi vị trí. Gói SQLite Android được tạo lại. Chưa chạy UI web/Android hoặc hiệu chuẩn độ khó.
