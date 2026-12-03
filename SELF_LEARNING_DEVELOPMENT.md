# Tiến độ tự học PyQuest

| Giai đoạn | Trạng thái thực tế |
| --- | --- |
| 1. Audit | Có LEARNING_AUDIT.md, đối chiếu lộ trình và cơ chế chấm, game, dự án, visualizer. |
| 2. World 0 và cấu trúc bài | Bốn bài World 0 theo luồng mới, giữ đường vào World 1 và khóa XP cũ. Chuẩn hóa toàn bộ 41 bài Core còn tiếp tục. |
| 3. Visualizer | Có snapshot thực, kiểu, số đối tượng, tô dòng, điều chỉnh tốc độ và trace đến lúc lỗi. Chưa có đồ thị object lồng và biểu diễn riêng theo thuật toán. |
| 4. Debug và giải bài toán | 15 bài Debug Lab và một bài Problem Solving Lab đủ 10 bước. |
| 5. Bài tập và gợi ý | Ba gợi ý riêng cho World 0 và Lab. Bài cũ có hướng đi tổng quát ở cấp cao hơn. Chưa có ngân hàng bài refactoring, tối ưu và viết test của người học. |
| 6. Review và Skill Mastery | Chưa triển khai. |
| 7. Dự án và Developer Lab | World 0 có hướng dẫn công cụ và tệp hello.py tải về. Developer Lab và ba chế độ dự án còn thiếu. |
| 8. Python Mentor | Mở rộng giải thích traceback và liên kết bài theo Lab. Chưa phân tích AST và chưa tích hợp AI API. |
| 9. Lộ trình chuyên môn | Chưa triển khai. |
| 10. Kiểm thử | Có Vitest, tích hợp Pyodide và Playwright trên Chromium. Chưa xuất bản lên Vercel. |

## Điểm tiếp tục

Chuẩn hóa phần kiến thức tiên quyết và gợi ý của World 1. Biên soạn các bài list tiếp theo của World 3 để có nền cho alias, bản sao và dict. Sau đó mở rộng Problem Solving thành bộ bài nhiều mức độ, rồi lưu bằng chứng ôn tập độc lập với XP. Các bài chạy dịch vụ Python riêng cần môi trường local hoặc máy chủ phù hợp.
## Kết quả kiểm tra

ESLint, TypeScript và production build đạt. Audit curriculum đạt 6/6. Vitest đạt 17/17 gồm thực thi Pyodide cho lỗi starter, lời giải, tham chiếu và snapshot. Playwright trên production đạt 20/20 ca chức năng. Ba ca chụp ảnh game chủ động bỏ qua vì không bật chế độ chụp ảnh. Chưa triển khai lên Vercel.