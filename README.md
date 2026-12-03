# PyQuest – Học Python như chơi game

PyQuest là ứng dụng Next.js để học Python bằng các nhiệm vụ tương tác. Hiện có 45 bài, gồm 4 bài World 0 và 41 bài Core, 10 thế giới trong bản đồ, Playground, trình trực quan hóa, thử thách và tiến độ lưu trên trình duyệt.

## Chạy local

Cần Node.js 22.13+ và npm.

```sh
npm ci
npm run dev
```

Mở http://localhost:3000. Để học, chọn **Bắt đầu hành trình**, thử ví dụ bằng **Nạp ví dụ**, rồi dùng **Đặt lại mã** để trở lại nhiệm vụ. Chọn **Nộp bài** để chạy ca kiểm thử và mở bài tiếp theo.

Lệnh cài đặt sao chép Pyodide và Monaco vào public/runtime. Trình duyệt tải cả hai từ máy chủ của PyQuest. Ô soạn thảo dự phòng xuất hiện trong lúc Monaco tải. Dữ liệu đầu vào được cấp từng dòng. Mỗi ca chấm khởi tạo một worker riêng, có 5 giây chạy sau khi tải môi trường. Đầu ra chuẩn và đầu ra chẩn đoán được giữ riêng.

## Kiểm tra

```sh
npm run lint
npm run typecheck
npm test
npm run audit:curriculum
npx playwright install chromium
npm run test:e2e
npm run build
```

## Phạm vi

Bản đồ dự trù khoảng 165 bài. Thế giới 1 và 2 có đủ 18 bài mỗi thế giới, Thế giới 3 có 5 bài, các thế giới khác hiện mô tả lộ trình. Tiến độ local dùng để theo dõi học tập cá nhân. Công cụ thực thi dành cho mã người học tự nhập hoặc đã đọc. Worker có chính sách giới hạn kết nối ra ngoài origin, nhưng vẫn dùng chung origin với ứng dụng. Phiên bản hiện tại chưa tích hợp đăng nhập, đồng bộ Supabase hoặc bảng xếp hạng.

Xem [CURRICULUM_AUDIT.md](CURRICULUM_AUDIT.md), [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md), [DEPLOYMENT.md](DEPLOYMENT.md), [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) và [AGENTS.md](AGENTS.md).
Để chơi 2D, chọn **Mini Game → Đường tới cổng gỗ**. Xem [hướng dẫn lệnh hero và tiến độ game](GAME_DEVELOPMENT.md), cùng [nguồn tài sản](ASSET_LICENSES.md).
Nếu mới học, mở **Bản đồ học tập → World 0**. Có thể luyện lỗi tại **Phòng sửa lỗi** hoặc tập phân tích đầu vào và ca biên tại **Phòng giải bài toán**. Xem [audit tự học](LEARNING_AUDIT.md) và [tiến độ](SELF_LEARNING_DEVELOPMENT.md).