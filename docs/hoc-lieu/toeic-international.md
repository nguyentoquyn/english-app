# TOEIC Studio H, I và J

Mỗi đề có 6, 25, 39, 30, 30, 16 và 54 câu theo thứ tự Part 1–7. Nội dung tự biên soạn cho luyện tập. Một số khung hội thoại và bài đọc nhiều văn bản được dùng lại. Chưa hiệu chuẩn độ khó hay thang điểm. Chạy node_modules/.bin/tsx scripts/check-toeic.ts để kiểm tra số câu, mã đáp án, ảnh, tệp âm thanh và trùng lặp nguyên câu.

## Âm thanh

[Piper VCTK medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium) tạo 162 tệp WAV trên máy, lấy mẫu 22.050 Hz. Mô hình huấn luyện trên [CSTR VCTK 0.92](https://doi.org/10.7488/ds/2645), Junichi Yamagishi, Christophe Veaux, Kirsten MacDonald, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Giọng tổng hợp từ văn bản mới. Không sao chép bản ghi nguồn. [Dữ liệu đối chiếu vùng](https://huggingface.co/datasets/bonalor/synthetic_maritime_radio_communication/blob/main/speaker_metadata.jsonl) cho p225 và p254 ở Anh, p374 và p326 ở Úc, p303 và p316 ở Canada. Bộ chuyển chữ sang âm dùng chung tiếng Anh Anh, vì vậy không bảo đảm phát âm đặc trưng cho từng vùng ở mọi từ.

Chạy node_modules/.bin/tsx scripts/toeic-audio.ts. Trong môi trường Python 3.12 có piper-tts 1.9.2, chạy python scripts/toeic-voices.py đường_dẫn_model.onnx. Đặt tệp cấu hình .onnx.json cùng tên bên cạnh mô hình. SHA-256 mô hình đã sử dụng là fc3d92d266b1a6c03af2a38215e0eee430ca7fb360f641d7c3dcb17c7670c0f3. Khi triển khai web cần mang theo data/audio vì thư mục này nằm ngoài Git. Người học tải âm thanh riêng từ kho ngoại tuyến.

Ảnh 18–35 ghi trong [danh mục ảnh](toeic-photos.md).