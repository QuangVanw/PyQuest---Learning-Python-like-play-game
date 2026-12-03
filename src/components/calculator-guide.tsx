export function CalculatorGuide() {
  return <details>
    <summary>Hướng dẫn xây dựng máy tính</summary>
    <ol className="list-decimal pl-6 space-y-3">
      <li><strong>Phân tích yêu cầu.</strong> Xác định đầu vào gồm hai số nguyên và một ký hiệu. Chốt trước thông điệp cho phép toán không hỗ trợ và phép chia có mẫu bằng 0.</li>
      <li><strong>Tổ chức chương trình.</strong> Bản Pyodide dùng một tệp. Khi làm trên máy, tạo thư mục <code>calculator/</code> với <code>calculator.py</code> chứa hàm <code>tinh</code> và <code>main.py</code> chứa phần đọc, gọi hàm và in.</li>
      <li><strong>Viết các nhánh.</strong> So sánh ký hiệu bằng <code>==</code>. Mỗi nhánh trả kết quả với <code>return</code>, kết thúc lời gọi ngay tại đó. Đặt nhánh mặc định sau các nhánh hợp lệ.</li>
      <li><strong>Xử lý phép chia.</strong> Kiểm tra mẫu số trước. Với mẫu hợp lệ, toán tử <code>/</code> trả số thực. Ví dụ 8 chia 4 in <code>2.0</code>.</li>
      <li><strong>Kết nối nhập và xuất.</strong> Gọi <code>int(input())</code> hai lần rồi dùng <code>input().strip()</code> cho ký hiệu. Chỉ in một dòng kết quả để đầu ra khớp hợp đồng.</li>
      <li><strong>Kiểm thử.</strong> Chạy từ giao diện với ba dòng <code>7</code>, <code>2</code>, <code>/</code>. Sau đó thử mẫu 0, số âm và ký hiệu lạ. Khi chạy local trong VS Code, mở Terminal ở thư mục dự án, nhập <code>python main.py</code> rồi nhập từng dòng. Dùng Nộp bài để kiểm tra các trường hợp trên PyQuest.</li>
    </ol>
  </details>;
}