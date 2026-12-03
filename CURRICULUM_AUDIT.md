# Kiểm tra nội dung PyQuest

| World | Đã xuất bản | Dự kiến | Còn thiếu |
| --- | ---: | ---: | ---: |
| 1. Khởi đầu Python | 18 | 18 | 0 |
| 2. Điều khiển chương trình | 18 | 18 | 0 |
| 3. Cấu trúc dữ liệu | 5 | 17 | 12 |
| 4. Hàm và tư duy lập trình | 0 | 16 | 16 |
| 5. Xử lý dữ liệu | 0 | 15 | 15 |
| 6. Lập trình hướng đối tượng | 0 | 16 | 16 |
| 7. Python nâng cao | 0 | 16 | 16 |
| 8. Thuật toán | 0 | 19 | 19 |
| 9. Python thực chiến | 0 | 17 | 17 |
| 10. Dự án thực tế | 0 | 13 | 13 |
| **Tổng** | **41** | **165** | **124** |

41 bài học có 205 hoạt động gồm trắc nghiệm, dự đoán đầu ra, điền mã, sửa lỗi và nhiệm vụ Python. Có 128 ca chấm trong bài, 48 ca cho nhiệm vụ tĩnh ngoài bài và 93 ca cho 31 ngày mẫu. Sổ chi tiêu và các dự án độc lập được đếm trong phòng dự án, chưa được đếm thành bài World 10.

Bốn dự án có thể nộp chấm. Máy tính đơn giản có hướng dẫn từ yêu cầu đến kiểm thử. Ba dự án cũ vẫn là bài thực hành theo đề bài. Chín mini game có thể truy cập qua giao diện, trong đó Code Puzzle và Output Master dùng thao tác tại trang, các trò còn lại dùng nhiệm vụ chấm Python. World 1 có một bài tổng hợp, một bài kiểm tra chương và một Boss. World 2 có bài đánh giá Trạm kiểm hàng và Boss mê cung. World 3–10 còn thiếu bài đánh giá theo chương.

Chạy `npm run audit:curriculum` để kiểm tra bài thiếu theo từng World, trường dữ liệu rỗng, placeholder, ID trùng, điều kiện mở, định dạng và kết quả các ca chấm. Kiểm thử trình duyệt kiểm tra các màn hình và một số luồng tương tác. Phạm vi tự động chưa bao phủ mọi tổ hợp thao tác, mức độ sư phạm chi tiết của từng bài hoặc mọi đáp án đúng có thể có. Các nhiệm vụ chấm đầu ra xác minh hành vi chương trình. Chúng không xác nhận người học bắt buộc sử dụng một cú pháp cụ thể.
## Kết quả kiểm tra cục bộ

- ESLint và TypeScript đạt.
- Audit curriculum đạt 5/5 ca. Pyodide chạy lời giải mẫu và đối chiếu đầu ra ví dụ.
- Toàn bộ Vitest đạt 10/10 ca.
- Production build đạt. Playwright Chromium trên bản production đạt 13/13 ca, gồm kiểm tra các màn hình ở 390 px và 1280 px, quyền học của hồ sơ cũ, nộp bài f-string, mở World 3 sau Boss và chấm đúng ca slicing có hai dòng đầu ra trống.
- Chưa xuất bản lên Vercel.