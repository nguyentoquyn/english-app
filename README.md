# Wiuedu

Web học tiếng Anh và ứng dụng Android. Kho chứa mã nguồn, dữ liệu khóa học, đề luyện tập, ảnh, âm thanh và bản cài đặt Android trong public/wiuedu.apk.

## Chạy web trên máy mới

Đã dùng Node.js 26 và npm. Chạy trong thư mục vừa clone.

```sh
npm ci --ignore-scripts
node -e "require('node:fs').writeFileSync('.env.local','BETTER_AUTH_SECRET='+require('node:crypto').randomBytes(32).toString('hex')+'\nBETTER_AUTH_URL=http://localhost:3000\n',{flag:'wx'})"
npm run dev
```

Trên Windows x64, tùy chọn --ignore-scripts khi cài đặt giúp sử dụng SQLite biên dịch sẵn trong gói và tránh yêu cầu bộ công cụ C++. Các lệnh npm run dev và npm run build vẫn chạy bước chuẩn bị học liệu.

Mở [Wiuedu](http://localhost:3000). Lệnh tạo cấu hình chỉ cần chạy một lần và không ghi đè tệp đã có. Dùng npm run build rồi npm start để chạy bản production. Các tệp phục vụ học ngoại tuyến trong public được tạo lại tự động khi chạy dev hoặc build. Âm thanh trong data/audio đã có sẵn, không cần chạy trình tạo âm thanh Windows.

## Android

Mở mobile/android trong Android Studio với SDK 35, Gradle 8.11.1 và JDK 17. Có thể dùng bản debug để phát triển. Muốn ký bản phát hành cần cấu hình keystore.properties riêng.

## Dữ liệu riêng

Kho không chứa khóa ký, cấu hình máy, cơ sở dữ liệu tài khoản hoặc tiến độ cá nhân. Sổ luyện câu có bản lưu trên thiết bị và đồng bộ theo tài khoản. Không cần khóa API trả phí để học.

## Web qua Cloudflare

Mở [Wiuedu](https://english-app.nguyentoquyen203.workers.dev/) để đăng nhập, học và thi TOEIC. Trên Android 0.11.0, mở bản web trong ứng dụng bằng chính địa chỉ HTTPS này, đăng nhập cùng tài khoản rồi chọn **Liên kết tiến độ web** và xác nhận hồ sơ.

Cloudflare Workers phân phối tệp tĩnh và nhận yêu cầu HTTPS. Một Durable Object dùng WebSocket để chuyển yêu cầu động tới bản Next.js production. Máy chạy Node cần bật và có mạng. Khi máy ngắt kết nối, trang chủ chuyển tới [Phòng tự học](https://english-app.nguyentoquyen203.workers.dev/tu-hoc/). Phòng này lưu dữ liệu trong trình duyệt, có thể xuất và nhập tệp JSON. Vào từng bài để tải âm thanh trước khi mất mạng.

### Chạy lại trên máy chủ đã thiết lập

Dùng Node 26 và npm trong thư mục dự án. Lần đầu hoặc khi đổi phụ thuộc, chạy `npm ci --ignore-scripts` khi máy chủ đang dừng. Sau khi cập nhật mã, chạy `npm run build`. Để kết nối hoặc kết nối lại sau khi khởi động máy, chạy `npm run start:cloudflare` và giữ tiến trình hoạt động. Tiến trình tự kết nối lại sau gián đoạn mạng. Kiểm tra dòng Wiuedu online và đăng nhập thử.

Thư mục mặc định `~/.wiuedu/hosting` chứa connector.json, session.key, data/app.db và bản build trong releases. Biến WIU_STATE cho phép chọn thư mục khác. Khóa và dữ liệu người dùng không nằm trong Git. Sao lưu bằng cơ chế backup SQLite và giữ khóa riêng khi chuyển máy. Mỗi thời điểm chỉ chạy một máy chủ cho một Worker. Máy mới có cơ sở dữ liệu trống nếu chưa chuyển dữ liệu.

### Thiết lập một Worker mới

1. Chạy `npm ci --ignore-scripts` và `npm run build`. Điền tên dự án của bạn trong wrangler.jsonc.
2. Đăng nhập bằng `npx wrangler login`. Chạy `node cloudflare/setup.mjs ten-worker.ten-tai-khoan.workers.dev` để tạo khóa kết nối riêng.
3. Dùng đường dẫn tệp tạo ở bước 2 với `npx wrangler deploy --secrets-file "<đường dẫn connector.json>" --keep-vars`. Chỉ WIU_HOST và WIU_KEY được gửi lên Workers. Giữ session.key trên máy chủ.
4. Chạy `npm run start:cloudflare`. Các bản cập nhật tiếp theo dùng `npm run build` và `npx wrangler deploy --keep-vars`, sau đó chạy lại máy chủ với bản build mới.

Workers Builds có thể dùng SKIP_DEPENDENCY_INSTALL=true cùng lệnh build `npm ci --ignore-scripts && npm run build:cloudflare` và lệnh deploy `npx wrangler deploy --keep-vars` sau khi cấu hình khóa lần đầu. Build trên Cloudflare chỉ cập nhật Worker và tài nguyên công khai. Cần cập nhật tiến trình Next.js riêng khi mã máy chủ thay đổi.

Thiết kế dùng gói Workers Free và Durable Objects SQLite. Khi vượt hạn mức miễn phí, yêu cầu có thể bị từ chối. Không cần bật gói trả phí. Kết nối dùng máy và mạng sẵn có của người vận hành.
