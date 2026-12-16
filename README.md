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

Kho không chứa khóa ký, cấu hình máy, cơ sở dữ liệu tài khoản hoặc tiến độ cá nhân. Sổ luyện câu lưu trong trình duyệt. Không cần khóa API trả phí để học.
