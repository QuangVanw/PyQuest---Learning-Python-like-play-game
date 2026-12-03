# Audit tự học Python

## Hiện trạng curriculum

| Khu vực | Thực tế | Nhận xét |
| --- | --- | --- |
| World 0 | 4 bài mới | Máy tính, mã nguồn và trình thông dịch, thuật toán và nhập/xử lý/xuất, tệp và Terminal, VS Code và chạy local. Bốn bài có câu hỏi, thực hành và gợi ý ba cấp theo đề. |
| World 1 | 18/18 bài | Xây nền print, nhập liệu, kiểu và toán tử. Bài None đưa biểu thức điều kiện vào lời giải trước bài dạy chuyên đề. Bài danh tính có list trước World 3. Cần bổ sung điểm dẫn và cách viết thay thế ở những chỗ này. |
| World 2 | 18/18 bài | Có bài kiểm tra Trạm kiểm hàng và Boss mê cung. Một số bài dùng map, split, enumerate hoặc unpacking trước khi các chủ đề này được dạy đầy đủ. |
| World 3 | 5/17 bài | Đã có chuỗi và truy cập list. Còn thiếu cập nhật list, alias và bản sao, tuple, set, dict, cấu trúc lồng, comprehension và bài tổng hợp. |
| World 4–10 | 0 bài curriculum | Hàm, tệp, OOP, thuật toán, thực chiến và dự án nâng cao vẫn ở đề cương. Bài tập riêng trong Phòng dự án và Mini Game cung cấp thực hành một phần. |

World 0 được tính riêng khỏi đề cương Core 165 bài. Tổng đang xuất bản là 45 bài. Các bài mới có tình huống, nền tảng cần biết, tài liệu giải thích, ví dụ thực thi, luyện có hướng dẫn và thử thách tùy chọn. 41 bài cũ dùng chung giao diện chia phần nhưng chưa được biên tập đầy đủ theo cấu trúc mới. Bài in văn bản cố định có thể dùng đúng một ca chấm; bài nhận dữ liệu cần cả ca thường và ca biên. Chấm theo đầu ra có thể chấp nhận mã cho kết quả đúng dù không dùng cấu trúc mà bài đang dạy.

## Công cụ

- **Python Engine:** Pyodide chạy trong Web Worker và chấm ca độc lập. Trọng tâm là giới hạn thời gian và đầu ra. Hệ tệp worker khác hệ tệp máy của học viên. Các bài phía máy chủ cần Python local.
- **Visualizer:** Trace thật có ngăn xếp, vị trí dòng, kiểu và định danh tham chiếu trong một lần chạy. Giá trị hiển thị là biểu diễn rút gọn. Một số object có repr tùy biến. Chưa có đồ thị object lồng, sơ đồ thuật toán riêng hay đầy đủ snapshot của thư viện gốc.
- **Debug Lab:** Có 15 bài với starter lỗi thật hoặc sai hành vi, lời giải mở sau lần nộp, gợi ý và nội dung phòng tránh. Lỗi vòng lặp dùng timeout của worker. Lỗi logic cần đối chiếu kết quả thay vì traceback.
- **Problem Solving Lab:** Một bài từ phân tích đến tối ưu có ca chấm thật. Chưa có bộ bài theo độ khó.
- **Mini Game và Boss:** Sáu màn 2D cùng các trò tương tác hoặc nhiệm vụ chấm trước đó. Forest Ogre kiểm tra hai kịch bản. XP từ game không phải thước đo năng lực Python. Các bài dẫn tới game theo chủ đề đã có được giữ lại.
- **Dự án:** Bốn dự án chấm được. Máy tính đơn giản có hướng dẫn đầy đủ hơn ba dự án còn lại. Chưa có đủ ba chế độ, dự án backend local hoặc luồng đóng gói dự án nhiều file.
- **Tự học:** Từ điển, tiếp tục học, lịch sử lần nộp và lưu bản nháp đã hoạt động. Chưa có Review Center, phép đo Skill Mastery, kiểm tra đầu vào, lộ trình chuyên môn, ghi chú toàn khóa hay gia sư AI. Mentor hiện gồm giải thích lỗi, gợi ý theo đề và liên kết bài liên quan.

## Nguồn kiểm chứng

- [Python 3.12 · Sử dụng trình thông dịch](https://docs.python.org/3.12/tutorial/interpreter.html)
- [Python 3.12 · Mô hình dữ liệu](https://docs.python.org/3.12/reference/datamodel.html)
- [Python 3.12 · sys.settrace](https://docs.python.org/3.12/library/sys.html#sys.settrace)
- [Microsoft · Bắt đầu với Python trong VS Code](https://code.visualstudio.com/docs/python/python-tutorial)