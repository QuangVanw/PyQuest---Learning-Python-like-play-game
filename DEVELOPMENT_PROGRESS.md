# Tiến độ phát triển PyQuest

| Giai đoạn | Trạng thái | Kết quả và việc tiếp theo |
| --- | --- | --- |
| 1. Audit | Đã triển khai bộ kiểm tra | Đối chiếu đề cương, ID, prerequisite, học liệu, ca chấm và thực thi lời giải mẫu. |
| 2. World 1–3 | Đang thực hiện | World 1 đủ 18 bài. World 2 đủ 18/18 bài, có bài kiểm tra Trạm kiểm hàng và Boss mê cung. World 3 có 5/17 bài. Tiếp tục từ Chèn, xóa và cập nhật list. |
| 3. World 4–6 | Chưa triển khai | Thiết kế bài mẫu cho hàm, xử lý dữ liệu và OOP trước khi mở rộng từng chương. |
| 4. World 7–9 | Chưa triển khai | Cần xác định các giới hạn Pyodide và tài liệu chạy local cho các bài server. |
| 5. World 10 và dự án | Đã bổ sung một dự án đầy đủ | Máy tính đơn giản có hướng dẫn từ phân tích đến kiểm thử. Ba bài dự án trước vẫn chạy. Cần bổ sung các dự án khác và mở rộng hướng dẫn cũ. |
| 6. Mini game và game hóa | Đã bổ sung một phần | Memory Lab, OOP Adventure, bài kiểm tra World 1 và chế độ học tự do. World 2 đã có bài kiểm tra và Boss. World 3–10 còn các bài đánh giá và Boss theo chương. |
| 7. Giao diện | Đã nâng cấp bản đồ | Node kết nối, màu vùng, tiến độ và điểm đến Boss. Bố cục bài học ba vùng và thống kê kỹ năng sâu hơn chưa triển khai. |
| 8. Kiểm thử và deploy | Kiểm thử cục bộ | Chạy audit nội dung, lint, typecheck, unit test, production build và Playwright. Xem CURRICULUM_AUDIT.md. |

## Theo dõi từng bài

Dấu kiểm biểu thị bài có nội dung và ca chấm. Các mục chưa đánh dấu là đề cương trong mã nguồn, chưa mở thành bài học trên giao diện.

### World 1

- [x] Xin chào, Python!
- [x] Ghi chú với dấu #
- [x] Biến và phép gán
- [x] Nhận diện kiểu dữ liệu
- [x] Đọc dữ liệu với input
- [x] Ép kiểu khi đọc số
- [x] Toán tử số học
- [x] So sánh và logic
- [x] Chuỗi định dạng f-string
- [x] Cách print ghép đối số
- [x] Làm tròn số
- [x] Giá trị chân lý
- [x] Dấu gạch dưới trong số
- [x] None và giá trị vắng mặt
- [x] Đọc traceback
- [x] Phân biệt đối tượng và giá trị
- [x] Gán đồng thời
- [x] Ôn tập máy tính kho đồ

### World 2

- [x] Rẽ nhánh với if
- [x] Nhiều nhánh với elif
- [x] Vòng lặp for và range
- [x] Vòng lặp while
- [x] Thoát vòng lặp bằng break
- [x] Bỏ lượt với continue
- [x] Vòng lặp lồng nhau
- [x] Điều kiện lồng và điều kiện ghép
- [x] Toán tử điều kiện
- [x] So khớp bằng match
- [x] Bộ đếm và tổng tích lũy
- [x] Đọc đến giá trị kết thúc
- [x] Mô phỏng trạng thái
- [x] Kiểm tra biên vòng lặp
- [x] else của vòng lặp
- [x] Duyệt ngược với range
- [x] Kiểm tra bất biến vòng lặp
- [x] Boss mê cung có chìa khóa

### World 3

- [x] Chuỗi và chỉ số Unicode
- [x] Cắt chuỗi bằng slicing
- [x] Tách và nối chuỗi
- [x] Tìm và thay văn bản
- [x] Danh sách và chỉ số
- [ ] Chèn, xóa và cập nhật list
- [ ] Sao chép list và alias
- [ ] Tuple và unpacking
- [ ] Tập hợp và phép hợp
- [ ] Giao, hiệu và kiểm tra tập con
- [ ] Từ điển và tra khóa
- [ ] Duyệt khóa và giá trị
- [ ] Cấu trúc dữ liệu lồng
- [ ] List comprehension
- [ ] Dict và set comprehension
- [ ] Sắp xếp theo khóa
- [ ] Ôn tập kho vật phẩm

### World 4

- [ ] Định nghĩa hàm
- [ ] Tham số và đối số
- [ ] Trả kết quả với return
- [ ] Giá trị mặc định
- [ ] Đối số từ khóa
- [ ] Tham số biến độ dài
- [ ] Phạm vi cục bộ và toàn cục
- [ ] Phạm vi bao quanh và nonlocal
- [ ] Hàm như giá trị
- [ ] Lambda và hàm khóa
- [ ] Closure
- [ ] Đệ quy và trường hợp cơ sở
- [ ] Chi phí ngăn xếp
- [ ] Tách hàm thuần
- [ ] Docstring và giao diện hàm
- [ ] Ôn tập bộ kiểm tra giao dịch

### World 5

- [ ] Đọc văn bản UTF-8
- [ ] Ghi và nối tệp
- [ ] Path và thư mục
- [ ] Đọc JSON
- [ ] Ghi JSON có cấu trúc
- [ ] Đọc CSV
- [ ] Ghi CSV và quoted fields
- [ ] try và except
- [ ] else và finally
- [ ] raise ngoại lệ
- [ ] Ngoại lệ tùy chỉnh
- [ ] Import module
- [ ] Package và import tương đối
- [ ] Tổ chức công cụ dòng lệnh
- [ ] Ôn tập chuyển đổi hồ sơ

### World 6

- [ ] Lớp và đối tượng
- [ ] Khởi tạo bằng __init__
- [ ] Thuộc tính đối tượng
- [ ] Thuộc tính cấp lớp
- [ ] Phương thức instance
- [ ] Class method
- [ ] Static method
- [ ] Đóng gói bằng property
- [ ] Biểu diễn với __repr__
- [ ] Thành phần và quan hệ has-a
- [ ] Kế thừa
- [ ] Ghi đè phương thức
- [ ] super và thứ tự phân giải
- [ ] Đa hình theo hành vi
- [ ] Lớp cơ sở trừu tượng
- [ ] Ôn tập mô hình nhân vật

### World 7

- [ ] Giao thức iterable
- [ ] Iterator và StopIteration
- [ ] Generator với yield
- [ ] Generator expression
- [ ] Chuỗi xử lý dữ liệu lười
- [ ] Decorator cơ bản
- [ ] Decorator có tham số
- [ ] Giữ metadata với wraps
- [ ] Giao thức context manager
- [ ] contextlib.contextmanager
- [ ] Type hints cho hàm
- [ ] Generic và giao thức kiểu
- [ ] Dataclass và default_factory
- [ ] Tham chiếu và thu gom rác
- [ ] Đo bộ nhớ cấp phát
- [ ] Ôn tập luồng xử lý dữ liệu

### World 8

- [ ] Big O và kích thước đầu vào
- [ ] Tìm kiếm tuyến tính
- [ ] Tìm kiếm nhị phân
- [ ] Sắp xếp nổi bọt
- [ ] Sắp xếp chèn
- [ ] Merge sort
- [ ] Quicksort và cách chọn pivot
- [ ] Sắp xếp ổn định
- [ ] Stack và dấu ngoặc cân bằng
- [ ] Queue với deque
- [ ] Bảng băm và đếm tần suất
- [ ] Heap và hàng đợi ưu tiên
- [ ] Duyệt cây nhị phân
- [ ] Cây tìm kiếm nhị phân
- [ ] Biểu diễn đồ thị
- [ ] BFS và đường đi ít cạnh
- [ ] DFS và thành phần liên thông
- [ ] Quy hoạch động nhập môn
- [ ] Boss đường đi trên bản đồ

### World 9

- [ ] Mô hình quan hệ và SQL
- [ ] SQLite từ Python
- [ ] Giao dịch và truy vấn có tham số
- [ ] HTTP request và response
- [ ] Gọi API JSON
- [ ] Phân trang và lỗi HTTP
- [ ] Unit test với pytest
- [ ] Fixture và kiểm thử biên
- [ ] Kiểm thử tích hợp API
- [ ] Tự động hóa tệp
- [ ] Lập lịch chạy công việc
- [ ] Coroutine với async và await
- [ ] Chạy đồng thời và giới hạn
- [ ] Flask và route
- [ ] Django và ORM
- [ ] FastAPI và xác thực kiểu dữ liệu
- [ ] Ôn tập API quản lý kho

### World 10

- [ ] Sổ chi tiêu
- [ ] Thiết kế dữ liệu sinh viên
- [ ] Tìm kiếm và báo cáo sinh viên
- [ ] Thiết kế danh mục thư viện
- [ ] Mượn trả và kiểm thử thư viện
- [ ] Mô hình tồn kho
- [ ] Đơn hàng và doanh thu
- [ ] Thiết kế vòng lặp game
- [ ] Lưu trạng thái game
- [ ] Làm sạch dữ liệu CSV
- [ ] Tổng hợp báo cáo dữ liệu
- [ ] Ứng dụng web quản lý dự án
- [ ] Kiểm thử và triển khai ứng dụng

## Bảo toàn tiến độ

Các khóa bài, bài nộp, bản nháp và XP đã có tiếp tục sử dụng ID cũ. Điều kiện mở bài if giữ mốc so-sanh. Bài đã hoàn thành vẫn mở để luyện lại. Thuộc tính freeStudy mặc định tắt khi đọc bản lưu cũ. Điều kiện mở Boss cũ vẫn được chấp nhận để người học trước đây giữ quyền truy cập.