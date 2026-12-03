# Triển khai PyQuest lên Vercel

1. Đưa mã nguồn cùng `package-lock.json` lên repository.
2. Tạo dự án Vercel từ repository và dùng preset Next.js.
3. Chọn Node.js 22.x. Dùng `npm ci` để cài và `npm run build` để build.
4. Phiên bản LocalStorage chạy với phần biến môi trường để trống.
5. Sau khi triển khai, vào bài đầu tiên, chạy `print("Xin chào")` rồi nộp bài và tải lại trang để kiểm tra tiến độ.

Python chạy trong Web Worker của trình duyệt. Pyodide và Monaco được chuẩn bị bởi bước postinstall của npm, rồi phục vụ trực tiếp từ public/runtime.