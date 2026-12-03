import type { Lesson } from "../types/quest";

export const foundationLessons: Lesson[] = [
  {
    "id": "f-string",
    "title": "Chuỗi định dạng f-string",
    "world": 0,
    "goal": "Ghép giá trị vào văn bản và định dạng số.",
    "theory": "F-string bắt đầu bằng f. Biểu thức trong ngoặc nhọn được tính ở thời điểm tạo chuỗi. Sau dấu hai chấm, .2f hiển thị số với hai chữ số thập phân. Dùng {{ và }} để in ngoặc thật.",
    "syntax": "f'{gia:.2f}'",
    "simple": "print(f'{4 + 1} vật phẩm')",
    "example": "gia = 12.5\nprint(f'Đơn giá: {gia:.2f}')",
    "lines": [
      "Gán đơn giá.",
      "Tính biểu thức gia và định dạng hai chữ số thập phân."
    ],
    "prediction": "Đơn giá: 12.50",
    "quiz": {
      "question": "Dấu f nằm ở đâu?",
      "choices": [
        "Trước dấu nháy mở",
        "Sau dấu nháy đóng",
        "Bên trong ngoặc nhọn"
      ],
      "answer": 0,
      "why": "f đứng trước literal chuỗi."
    },
    "fill": [
      "print(___'Giá: {gia:.2f}')",
      "f",
      "f đứng trước literal chuỗi."
    ],
    "bug": [
      "gia = 3\nprint('Giá: {gia}')",
      "Thêm tiền tố f để Python nội suy."
    ],
    "prompt": "Đọc giá dạng số thực và in Đơn giá: theo sau bởi một khoảng trắng và giá có đúng hai chữ số thập phân.",
    "starter": "gia = float(input())\n",
    "solution": "gia = float(input())\nprint(f'Đơn giá: {gia:.2f}')",
    "cases": [
      {
        "input": "0",
        "expected": "Đơn giá: 0.00"
      },
      {
        "input": "12.5",
        "expected": "Đơn giá: 12.50"
      },
      {
        "input": "-1.25",
        "expected": "Đơn giá: -1.25"
      }
    ],
    "hint": "Đặt :.2f ngay sau tên biến trong ngoặc nhọn.",
    "summary": "Dùng f-string khi trình bày văn bản. Chuyển về số trước khi tính tiếp, vì định dạng cho kết quả là str.",
    "mechanism": "Gán đơn giá. Tính biểu thức gia và định dạng hai chữ số thập phân.",
    "explanation": "Dùng f-string khi trình bày văn bản. Chuyển về số trước khi tính tiếp, vì định dạng cho kết quả là str.",
    "difficulty": "Easy",
    "xp": 50
  },
  {
    "id": "print-sep-end",
    "title": "Cách print ghép đối số",
    "world": 0,
    "goal": "Điều khiển ký tự giữa các giá trị và cuối dòng.",
    "theory": "print chuyển mỗi đối số thành văn bản, chèn sep giữa các đối số rồi ghi end. Mặc định sep là khoảng trắng và end là ký tự xuống dòng. Với một đối số, sep không xuất hiện.",
    "syntax": "print(a, b, sep=':', end='!')",
    "simple": "print(1, 2, sep='-')",
    "example": "print('Mã', 7, sep='-', end=' ')\nprint('đã lưu')",
    "lines": [
      "In hai giá trị trên cùng dòng và kết thúc bằng khoảng trắng.",
      "Viết tiếp trên dòng đang mở rồi xuống dòng."
    ],
    "prediction": "Mã-7 đã lưu",
    "quiz": {
      "question": "sep dùng ở đâu?",
      "choices": [
        "Giữa hai đối số",
        "Sau toàn bộ dòng",
        "Trước giá trị đầu tiên"
      ],
      "answer": 0,
      "why": "sep chỉ xuất hiện giữa hai đối số."
    },
    "fill": [
      "print('a', 'b', ___='-')",
      "sep",
      "sep chỉ xuất hiện giữa hai đối số."
    ],
    "bug": [
      "print('a', 'b', sep=3)",
      "sep cần chuỗi hoặc None."
    ],
    "prompt": "Đọc tên nhóm và mã vật phẩm trên hai dòng. In nhóm/mã! trên một dòng.",
    "starter": "nhom = input()\nma = input()\n",
    "solution": "nhom = input()\nma = input()\nprint(nhom, ma, sep='/', end='!\\n')",
    "cases": [
      {
        "input": "do\n007",
        "expected": "do/007!"
      },
      {
        "input": "a\n",
        "expected": "a/!"
      },
      {
        "input": "Bạc\n9",
        "expected": "Bạc/9!"
      }
    ],
    "hint": "Dùng sep='/' và thêm dấu ! vào end.",
    "summary": "Dùng sep để trình bày một số giá trị. Với CSV thực, csv.writer xử lý cả nội dung chứa dấu phân cách.",
    "mechanism": "In hai giá trị trên cùng dòng và kết thúc bằng khoảng trắng. Viết tiếp trên dòng đang mở rồi xuống dòng.",
    "explanation": "Dùng sep để trình bày một số giá trị. Với CSV thực, csv.writer xử lý cả nội dung chứa dấu phân cách.",
    "difficulty": "Easy",
    "xp": 50
  },
  {
    "id": "lam-tron",
    "title": "Làm tròn số",
    "world": 0,
    "goal": "Phân biệt làm tròn và cắt phần thập phân.",
    "theory": "round(x, n) làm tròn x đến n chữ số thập phân. Khi hai lựa chọn cách đều, Python ưu tiên giá trị chẵn gần nhất. Số float dùng biểu diễn nhị phân nên một số giá trị thập phân không nằm đúng giữa hai lựa chọn.",
    "syntax": "round(x, 2)",
    "simple": "print(round(2.5))",
    "example": "trung_binh = 17 / 8\nprint(round(trung_binh, 2))",
    "lines": [
      "Tính 2.125, giá trị biểu diễn chính xác bằng nhị phân.",
      "Làm tròn điểm giữa 2.12 và 2.13 về 2.12 vì 12 chẵn."
    ],
    "prediction": "2.12",
    "quiz": {
      "question": "round(3.5) bằng bao nhiêu?",
      "choices": [
        "3",
        "4",
        "3.5"
      ],
      "answer": 1,
      "why": "3.5 nằm giữa 3 và 4. Python chọn 4 vì là số chẵn."
    },
    "fill": [
      "print(___(2.5))",
      "round",
      "3.5 nằm giữa 3 và 4. Python chọn 4 vì là số chẵn."
    ],
    "bug": [
      "print(round('2.5'))",
      "Chuyển chuỗi sang số trước khi gọi round."
    ],
    "prompt": "Đọc một số rồi in số nguyên gần nhất theo quy tắc round của Python.",
    "starter": "x = float(input())\n",
    "solution": "x = float(input())\nprint(round(x))",
    "cases": [
      {
        "input": "2.5",
        "expected": "2"
      },
      {
        "input": "3.5",
        "expected": "4"
      },
      {
        "input": "-3.6",
        "expected": "-4"
      }
    ],
    "hint": "Gọi round mà không truyền số chữ số.",
    "summary": "int cắt về 0, còn round chọn giá trị gần nhất. Dùng Decimal khi yêu cầu nghiệp vụ quy định chính xác cách làm tròn tiền.",
    "mechanism": "Tính 2.125, giá trị biểu diễn chính xác bằng nhị phân. Làm tròn điểm giữa 2.12 và 2.13 về 2.12 vì 12 chẵn.",
    "explanation": "int cắt về 0, còn round chọn giá trị gần nhất. Dùng Decimal khi yêu cầu nghiệp vụ quy định chính xác cách làm tròn tiền.",
    "difficulty": "Easy",
    "xp": 50
  },
  {
    "id": "chan-ly",
    "title": "Giá trị chân lý",
    "world": 0,
    "goal": "Nhận biết giá trị rỗng và chuyển chúng thành bool.",
    "theory": "Python coi None, False, số 0 và chuỗi rỗng là sai. Chuỗi có ký tự luôn đúng, kể cả '0' và 'False'. bool dùng cùng cơ chế mà if áp dụng khi xét điều kiện.",
    "syntax": "bool(gia_tri)",
    "simple": "print(bool('0'))",
    "example": "ma_nhap = ''\nma_kho = ma_nhap or 'CHUA-GAN'\nprint(ma_kho)",
    "lines": [
      "Mã nhập là chuỗi rỗng.",
      "or thấy toán hạng đầu sai và trả về chuỗi mặc định.",
      "In mã đã chọn."
    ],
    "prediction": "CHUA-GAN",
    "quiz": {
      "question": "bool('False') trả gì?",
      "choices": [
        "True",
        "False",
        "None"
      ],
      "answer": 0,
      "why": "Chuỗi 'False' có ký tự nên được xem là đúng."
    },
    "fill": [
      "print(___(0))",
      "bool",
      "Chuỗi 'False' có ký tự nên được xem là đúng."
    ],
    "bug": [
      "print(bool('0'))  # cần xét giá trị số",
      "Đổi sang int trước khi kiểm tra chân lý của giá trị số."
    ],
    "prompt": "Đọc số nguyên còn trong kho và in True nếu khác 0, False nếu bằng 0.",
    "starter": "ton = int(input())\n",
    "solution": "ton = int(input())\nprint(bool(ton))",
    "cases": [
      {
        "input": "0",
        "expected": "False"
      },
      {
        "input": "7",
        "expected": "True"
      },
      {
        "input": "-2",
        "expected": "True"
      }
    ],
    "hint": "Dùng bool trên giá trị đã chuyển sang int.",
    "summary": "Dùng kiểm tra chân lý khi rỗng và 0 có cùng ý nghĩa. Dùng is None nếu cần phân biệt chưa có dữ liệu với số 0 hợp lệ.",
    "mechanism": "Mã nhập là chuỗi rỗng. or thấy toán hạng đầu sai và trả về chuỗi mặc định. In mã đã chọn.",
    "explanation": "Dùng kiểm tra chân lý khi rỗng và 0 có cùng ý nghĩa. Dùng is None nếu cần phân biệt chưa có dữ liệu với số 0 hợp lệ.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "gach-duoi-so",
    "title": "Dấu gạch dưới trong số",
    "world": 0,
    "goal": "Viết số lớn dễ đọc và định dạng khi hiển thị.",
    "theory": "Trong literal số, dấu gạch dưới giữa các chữ số giúp mắt đọc nhóm. Python bỏ dấu này khi phân tích literal. Muốn đưa dấu gạch dưới vào văn bản đầu ra, dùng đặc tả :_ trong f-string.",
    "syntax": "han_muc = 1_000_000",
    "simple": "print(1_500 + 500)",
    "example": "han_muc = 1_000_000\ncon_lai = han_muc - 25_000\nprint(f'{con_lai:_}')",
    "lines": [
      "Đặt hạn mức một triệu.",
      "Trừ khoản chi 25 nghìn.",
      "Định dạng số nguyên thành nhóm ba chữ số."
    ],
    "prediction": "975_000",
    "quiz": {
      "question": "1_000 và 1000 khác nhau thế nào?",
      "choices": [
        "Cùng giá trị",
        "1_000 là chuỗi",
        "1_000 lớn hơn"
      ],
      "answer": 0,
      "why": "Dấu gạch dưới trong literal chỉ hỗ trợ đọc mã."
    },
    "fill": [
      "ngan_sach = 1___000",
      "_",
      "Dấu gạch dưới trong literal chỉ hỗ trợ đọc mã."
    ],
    "bug": [
      "han_muc = 10__000",
      "Chỉ dùng một dấu gạch dưới giữa hai chữ số."
    ],
    "prompt": "Đọc lượng đã chi, trừ khỏi hạn mức 1_000_000 và in số dư với nhóm chữ số cách nhau bằng dấu _.",
    "starter": "chi = int(input())\n",
    "solution": "chi = int(input())\nprint(f'{1_000_000 - chi:_}')",
    "cases": [
      {
        "input": "25000",
        "expected": "975_000"
      },
      {
        "input": "1000000",
        "expected": "0"
      },
      {
        "input": "1000123",
        "expected": "-123"
      }
    ],
    "hint": "Trừ số nguyên trước rồi áp dụng định dạng :_.",
    "summary": "Dùng dấu phân nhóm trong mã và đầu ra cho người đọc. Khi giao tiếp với hệ thống khác, theo đúng định dạng đã thống nhất.",
    "mechanism": "Đặt hạn mức một triệu. Trừ khoản chi 25 nghìn. Định dạng số nguyên thành nhóm ba chữ số.",
    "explanation": "Dùng dấu phân nhóm trong mã và đầu ra cho người đọc. Khi giao tiếp với hệ thống khác, theo đúng định dạng đã thống nhất.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "none",
    "title": "None và giá trị vắng mặt",
    "world": 0,
    "goal": "Phân biệt chưa có dữ liệu với dữ liệu bằng 0.",
    "theory": "None là đối tượng duy nhất của NoneType, thường biểu diễn sự vắng mặt. Dùng is None để kiểm tra danh tính. Một bản ghi có điểm 0 vẫn có dữ liệu, nên kiểm tra bool sẽ làm mất sự phân biệt này.",
    "syntax": "gia_tri is None",
    "simple": "print(None is None)",
    "example": "diem = 0\nprint(diem is None)\nprint(bool(diem))",
    "lines": [
      "Lưu một điểm hợp lệ.",
      "Kiểm tra danh tính với None và nhận False.",
      "Kiểm tra chân lý của 0, cũng nhận False nhưng với ý nghĩa khác."
    ],
    "prediction": "False\nFalse",
    "quiz": {
      "question": "Giá trị nào thể hiện điểm chưa có?",
      "choices": [
        "0",
        "None",
        "False"
      ],
      "answer": 1,
      "why": "None dành cho trạng thái chưa có giá trị."
    },
    "fill": [
      "print(diem ___ None)",
      "is",
      "None dành cho trạng thái chưa có giá trị."
    ],
    "bug": [
      "print(none)",
      "Viết đúng tên None, chữ N hoa."
    ],
    "prompt": "Đọc một dòng. Dòng trống biểu diễn chưa có điểm, dòng khác chứa số nguyên. In True nếu điểm vắng mặt, False nếu đã có.",
    "starter": "dong = input()\n",
    "solution": "dong = input()\ndiem = None if dong == '' else int(dong)\nprint(diem is None)",
    "cases": [
      {
        "input": "\n",
        "expected": "True"
      },
      {
        "input": "0",
        "expected": "False"
      },
      {
        "input": "-5",
        "expected": "False"
      }
    ],
    "hint": "Dùng biểu thức điều kiện để tạo None cho dòng trống.",
    "summary": "Dùng None khi cần đại diện sự vắng mặt. Giữ 0 cho giá trị số hợp lệ. Trong chuỗi, 'None' chỉ là văn bản.",
    "mechanism": "Lưu một điểm hợp lệ. Kiểm tra danh tính với None và nhận False. Kiểm tra chân lý của 0, cũng nhận False nhưng với ý nghĩa khác.",
    "explanation": "Dùng None khi cần đại diện sự vắng mặt. Giữ 0 cho giá trị số hợp lệ. Trong chuỗi, 'None' chỉ là văn bản.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "traceback",
    "title": "Đọc traceback",
    "world": 0,
    "goal": "Xác định loại lỗi và dòng phát sinh để sửa đúng chỗ.",
    "theory": "Khi ngoại lệ chưa được xử lý, traceback liệt kê các khung gọi từ ngoài vào trong. Dòng cuối ghi loại lỗi và thông điệp. Đọc khung cuối thuộc mã của bạn trước khi lần theo dữ liệu từ các khung gọi phía trên.",
    "syntax": "# Traceback ghi tên tệp, dòng, hàm và loại lỗi",
    "simple": "print(10 // 2)",
    "example": "tong = 12\nso_nguoi = 3\nprint(tong // so_nguoi)",
    "lines": [
      "Lưu tổng số phần.",
      "Lưu số người. Thay bằng 0 để tái hiện lỗi.",
      "Tính thương, dòng sẽ báo ZeroDivisionError nếu mẫu bằng 0."
    ],
    "prediction": "4",
    "quiz": {
      "question": "Nên tìm loại lỗi ở đâu?",
      "choices": [
        "Dòng cuối traceback",
        "Dòng import đầu tiên",
        "Tên biến đầu tiên"
      ],
      "answer": 0,
      "why": "Dòng cuối cho cả loại và mô tả lỗi."
    },
    "fill": [
      "print(10 ___ 2)",
      "//",
      "Dòng cuối cho cả loại và mô tả lỗi."
    ],
    "bug": [
      "print(10 // 0)",
      "Mẫu số bằng 0 gây ZeroDivisionError."
    ],
    "prompt": "Đọc tổng và số người. In thương nguyên nếu có người, hoặc Khong chia duoc khi số người bằng 0.",
    "starter": "tong = int(input())\nnguoi = int(input())\n",
    "solution": "tong = int(input())\nnguoi = int(input())\nprint('Khong chia duoc' if nguoi == 0 else tong // nguoi)",
    "cases": [
      {
        "input": "12\n3",
        "expected": "4"
      },
      {
        "input": "3\n0",
        "expected": "Khong chia duoc"
      },
      {
        "input": "2\n5",
        "expected": "0"
      }
    ],
    "hint": "Kiểm tra mẫu số trước khi Python tính phép chia.",
    "summary": "Kiểm tra được lỗi nào từ dữ liệu đầu vào thì xử lý cụ thể lỗi đó. Traceback vẫn hữu ích cho lỗi ngoài dự đoán.",
    "mechanism": "Lưu tổng số phần. Lưu số người. Thay bằng 0 để tái hiện lỗi. Tính thương, dòng sẽ báo ZeroDivisionError nếu mẫu bằng 0.",
    "explanation": "Kiểm tra được lỗi nào từ dữ liệu đầu vào thì xử lý cụ thể lỗi đó. Traceback vẫn hữu ích cho lỗi ngoài dự đoán.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "doi-tuong-gia-tri",
    "title": "Phân biệt đối tượng và giá trị",
    "world": 0,
    "goal": "Chọn đúng giữa phép so sánh bằng và so sánh danh tính.",
    "theory": "== hỏi hai đối tượng có bằng nhau theo quy tắc kiểu dữ liệu hay không. is hỏi hai tên có trỏ tới cùng đối tượng hay không. Hai danh sách có cùng phần tử có thể cho == đúng và is sai. Python có thể tái sử dụng một số đối tượng bất biến.",
    "syntax": "a == b\na is b",
    "simple": "print([1] == [1])",
    "example": "a = [7]\nb = [7]\nc = a\nprint(a == b, a is b, a is c)",
    "lines": [
      "Tạo danh sách thứ nhất.",
      "Tạo một danh sách khác có nội dung giống nhau.",
      "Liên kết c tới danh sách a đã trỏ tới.",
      "So sánh lần lượt giá trị và danh tính."
    ],
    "prediction": "True False True",
    "quiz": {
      "question": "Sau b = a, a is b có giá trị gì?",
      "choices": [
        "False",
        "True",
        "Phụ thuộc độ dài"
      ],
      "answer": 1,
      "why": "Phép gán lưu cùng tham chiếu."
    },
    "fill": [
      "print(a ___ b)  # kiểm tra cùng đối tượng",
      "is",
      "Phép gán lưu cùng tham chiếu."
    ],
    "bug": [
      "print(a is b)  # cần so sánh nội dung hai chuỗi",
      "Dùng == nếu yêu cầu so sánh giá trị."
    ],
    "prompt": "Đọc hai số nguyên. Tạo hai danh sách riêng, mỗi danh sách chứa một số. In kết quả so sánh bằng và danh tính cách nhau một khoảng trắng.",
    "starter": "x = int(input())\ny = int(input())\n",
    "solution": "x = int(input())\ny = int(input())\na = [x]\nb = [y]\nprint(a == b, a is b)",
    "cases": [
      {
        "input": "2\n2",
        "expected": "True False"
      },
      {
        "input": "2\n3",
        "expected": "False False"
      },
      {
        "input": "0\n0",
        "expected": "True False"
      }
    ],
    "hint": "Dùng hai cặp dấu [] riêng để tạo hai đối tượng danh sách.",
    "summary": "Dùng == để so sánh dữ liệu. Dùng is cho None hoặc khi chương trình cần biết hai tên có dùng chung đối tượng.",
    "mechanism": "Tạo danh sách thứ nhất. Tạo một danh sách khác có nội dung giống nhau. Liên kết c tới danh sách a đã trỏ tới. So sánh lần lượt giá trị và danh tính.",
    "explanation": "Dùng == để so sánh dữ liệu. Dùng is cho None hoặc khi chương trình cần biết hai tên có dùng chung đối tượng.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "gan-dong-thoi",
    "title": "Gán đồng thời",
    "world": 0,
    "goal": "Đổi chỗ biến và giải nén hai giá trị.",
    "theory": "Python tính toàn bộ vế phải trước khi gán các đích ở vế trái. Dấu phẩy tạo một nhóm giá trị có thứ tự. Nếu không dùng đích có dấu *, số giá trị phải bằng số tên đích.",
    "syntax": "a, b = b, a",
    "simple": "x, y = 1, 2\nprint(x, y)",
    "example": "vao = 'Bắc'\nra = 'Nam'\nvao, ra = ra, vao\nprint(vao, ra)",
    "lines": [
      "Gán hướng vào.",
      "Gán hướng ra.",
      "Đọc cả hai giá trị cũ rồi mới gán lại.",
      "In hướng sau khi đổi."
    ],
    "prediction": "Nam Bắc",
    "quiz": {
      "question": "a,b = b,a đọc giá trị cũ của a vào lúc nào?",
      "choices": [
        "Trước các phép gán",
        "Sau khi a đã đổi",
        "Không đọc a"
      ],
      "answer": 0,
      "why": "Vế phải được tính hoàn toàn trước khi gán."
    },
    "fill": [
      "a, b = ___  # đổi chỗ",
      "b, a",
      "Vế phải được tính hoàn toàn trước khi gán."
    ],
    "bug": [
      "x, y = 1, 2, 3",
      "Số giá trị phải bằng số đích nếu không dùng đích có dấu *."
    ],
    "prompt": "Đọc hai số nguyên và in chúng theo thứ tự ngược lại, trên hai dòng.",
    "starter": "a = int(input())\nb = int(input())\n",
    "solution": "a = int(input())\nb = int(input())\na, b = b, a\nprint(a)\nprint(b)",
    "cases": [
      {
        "input": "5\n7",
        "expected": "7\n5"
      },
      {
        "input": "0\n0",
        "expected": "0\n0"
      },
      {
        "input": "-2\n9",
        "expected": "9\n-2"
      }
    ],
    "hint": "Đặt b, a ở vế phải và a, b ở vế trái.",
    "summary": "Dùng gán đồng thời cho một nhóm giá trị liên quan. Tách các bước khi biểu thức dài hoặc có tác dụng phụ khó theo dõi.",
    "mechanism": "Gán hướng vào. Gán hướng ra. Đọc cả hai giá trị cũ rồi mới gán lại. In hướng sau khi đổi.",
    "explanation": "Dùng gán đồng thời cho một nhóm giá trị liên quan. Tách các bước khi biểu thức dài hoặc có tác dụng phụ khó theo dõi.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "may-tinh-kho",
    "title": "Ôn tập máy tính kho đồ",
    "world": 0,
    "goal": "Kết hợp nhập số, phép chia nguyên, phần dư và định dạng báo cáo.",
    "theory": "Muốn đóng gói số món vào các kiện cùng cỡ, dùng // cho kiện đầy và % cho món còn lại. Kiểm tra mã đầu vào trước khi biến đổi. Giá trị sức chứa phải dương để phép chia có ý nghĩa.",
    "syntax": "kien = so_mon // suc_chua\nle = so_mon % suc_chua",
    "simple": "print(17 // 5, 17 % 5)",
    "example": "mon = 23\nkinh_co = 5\nkien = mon // kinh_co\nle = mon % kinh_co\nprint(f'{kien} kiện; {le} lẻ')",
    "lines": [
      "Gán tổng số món.",
      "Gán sức chứa mỗi kiện.",
      "Tính số kiện đầy.",
      "Tính món lẻ.",
      "Gộp kết quả thành báo cáo."
    ],
    "prediction": "4 kiện; 3 lẻ",
    "quiz": {
      "question": "Nếu tổng nhỏ hơn sức chứa thì kiện đầy bằng bao nhiêu?",
      "choices": [
        "0",
        "1",
        "Bằng sức chứa"
      ],
      "answer": 0,
      "why": "Số món không đủ để đầy một kiện."
    },
    "fill": [
      "le = mon ___ kinh_co",
      "%",
      "Số món không đủ để đầy một kiện."
    ],
    "bug": [
      "kien = mon / kinh_co  # cần số kiện đầy",
      "Dùng // để lấy thương nguyên."
    ],
    "prompt": "Đọc tổng số món không âm và sức chứa dương. In K kiện; L lẻ, trong đó K là số kiện đầy và L là số món chưa đóng.",
    "starter": "mon = int(input())\nsuc_chua = int(input())\n",
    "solution": "mon = int(input())\nsuc_chua = int(input())\nprint(f'{mon // suc_chua} kiện; {mon % suc_chua} lẻ')",
    "cases": [
      {
        "input": "23\n5",
        "expected": "4 kiện; 3 lẻ"
      },
      {
        "input": "0\n5",
        "expected": "0 kiện; 0 lẻ"
      },
      {
        "input": "10\n5",
        "expected": "2 kiện; 0 lẻ"
      },
      {
        "input": "3\n5",
        "expected": "0 kiện; 3 lẻ"
      }
    ],
    "hint": "Tách thương và dư rồi dùng f-string để in.",
    "summary": "Giữ phép tính trong biến hoặc biểu thức riêng trước khi in. Có thể kiểm tra lại bằng kiện × sức chứa + lẻ = tổng số món.",
    "mechanism": "Gán tổng số món. Gán sức chứa mỗi kiện. Tính số kiện đầy. Tính món lẻ. Gộp kết quả thành báo cáo.",
    "explanation": "Giữ phép tính trong biến hoặc biểu thức riêng trước khi in. Có thể kiểm tra lại bằng kiện × sức chứa + lẻ = tổng số món.",
    "difficulty": "Hard",
    "xp": 50
  }
];