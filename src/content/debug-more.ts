import type {LabTask} from "./learning-labs";
export const moreDebugLabs:Record<string,LabTask> = {
  "debug-indent": {
    "title": "IndentationError · Thân if lệch lề",
    "focus": "Trình phân tích cần biết lệnh nào thuộc khối if.",
    "prompt": "Đọc n. In Dương nếu n > 0, mọi trường hợp đều in Xong ở dòng cuối.",
    "starter": "n = int(input())\nif n > 0:\nprint('Dương')\nprint('Xong')",
    "solution": "n = int(input())\nif n > 0:\n    print('Dương')\nprint('Xong')",
    "cases": [
      {
        "input": "2",
        "expected": "Dương\nXong"
      },
      {
        "input": "0",
        "expected": "Xong"
      },
      {
        "input": "-1",
        "expected": "Xong"
      }
    ],
    "hint": "Đọc dòng đầu tiên sau dấu hai chấm.",
    "hints": [
      "Đọc dòng đầu tiên sau dấu hai chấm.",
      "Thân if cần thụt lề, thường dùng bốn khoảng trắng.",
      "Chỉ đưa lệnh in Dương vào khối if."
    ],
    "prevent": "Bật hiển thị khoảng trắng trong trình soạn thảo để phát hiện tab lẫn dấu cách.",
    "lessonId": "if",
    "xp": 25
  },
  "debug-value": {
    "title": "ValueError · Văn bản rỗng",
    "focus": "Kiểu nguồn có thể đúng nhưng nội dung chưa chuyển đổi được.",
    "prompt": "Đọc một dòng, có thể là chuỗi rỗng hoặc số nguyên hợp lệ. In 0 nếu rỗng, ngược lại in số đó.",
    "starter": "dong = input()\nprint(int(dong))",
    "solution": "dong = input()\nprint(int(dong) if dong else 0)",
    "cases": [
      {
        "input": "\n",
        "expected": "0"
      },
      {
        "input": "9",
        "expected": "9"
      },
      {
        "input": "-5",
        "expected": "-5"
      }
    ],
    "hint": "Thử chạy với một dòng trống.",
    "hints": [
      "Thử chạy với một dòng trống.",
      "Kiểm tra dữ liệu trống trước khi gọi int.",
      "Nếu dòng rỗng thì chọn 0, nếu có số thì chuyển và in."
    ],
    "prevent": "Nêu chính xác định dạng đầu vào. Khi có chuỗi không hợp lệ ngoài hợp đồng, xử lý ValueError tại biên nhập.",
    "lessonId": "ep-kieu",
    "xp": 25
  },
  "debug-key": {
    "title": "KeyError · Mã ngoài danh mục",
    "focus": "Chỉ tra cứu trực tiếp khóa được đảm bảo có mặt.",
    "prompt": "Đọc mã. A có giá 3, B có giá 5. In 0 cho mã chưa biết.",
    "starter": "gia = {'A': 3, 'B': 5}\nprint(gia[input()])",
    "solution": "gia = {'A': 3, 'B': 5}\nprint(gia.get(input(), 0))",
    "cases": [
      {
        "input": "X",
        "expected": "0"
      },
      {
        "input": "A",
        "expected": "3"
      },
      {
        "input": "B",
        "expected": "5"
      }
    ],
    "hint": "Chạy với mã X để xem khóa bị thiếu.",
    "hints": [
      "Chạy với mã X để xem khóa bị thiếu.",
      "dict.get nhận đối số mặc định cho khóa chưa có.",
      "Đọc mã rồi lấy giá với giá mặc định bằng 0."
    ],
    "prevent": "Chỉ dùng giá mặc định khi nó có ý nghĩa nghiệp vụ. Nếu khóa bắt buộc, báo thiếu dữ liệu rõ ràng.",
    "lessonId": "doi-tuong-gia-tri",
    "xp": 25
  },
  "debug-attribute": {
    "title": "AttributeError · Gọi nhầm phương thức",
    "focus": "Phương thức có sẵn tùy theo kiểu đối tượng.",
    "prompt": "Đọc một dòng có thể có khoảng trắng. Bỏ khoảng trắng hai đầu và in chữ hoa.",
    "starter": "s = input().split()\nprint(s.upper())",
    "solution": "s = input().strip()\nprint(s.upper())",
    "cases": [
      {
        "input": "  ab cd  ",
        "expected": "AB CD"
      },
      {
        "input": "Việt",
        "expected": "VIỆT"
      },
      {
        "input": "\n",
        "expected": ""
      }
    ],
    "hint": "Xem dòng báo lỗi nói đối tượng thuộc kiểu nào.",
    "hints": [
      "Xem dòng báo lỗi nói đối tượng thuộc kiểu nào.",
      "split trả list, còn strip trả str.",
      "Dùng strip sau input rồi áp dụng upper trên chuỗi."
    ],
    "prevent": "Khi xâu chuỗi nhiều lời gọi, lần lượt xác định kiểu trả về ở mỗi bước.",
    "lessonId": "tach-noi-chuoi",
    "xp": 25
  },
  "debug-zero": {
    "title": "ZeroDivisionError · Mẫu số bằng 0",
    "focus": "Kiểm tra điều kiện phép chia trước khi thực hiện.",
    "prompt": "Đọc a, b nguyên trên hai dòng. Nếu b bằng 0, in Không chia được. Ngược lại in a // b.",
    "starter": "a = int(input())\nb = int(input())\nprint(a // b)",
    "solution": "a = int(input())\nb = int(input())\nprint('Không chia được' if b == 0 else a // b)",
    "cases": [
      {
        "input": "5\n0",
        "expected": "Không chia được"
      },
      {
        "input": "7\n3",
        "expected": "2"
      },
      {
        "input": "-7\n3",
        "expected": "-3"
      }
    ],
    "hint": "Thử đầu vào có b bằng 0.",
    "hints": [
      "Thử đầu vào có b bằng 0.",
      "Kiểm tra b trước phép chia; dùng if hoặc biểu thức điều kiện.",
      "Chọn thông báo ở nhánh b bằng 0, tính thương ở nhánh còn lại."
    ],
    "prevent": "Kiểm thử mẫu bằng 0 và số âm. Phép // làm tròn xuống, kể cả với thương âm.",
    "lessonId": "toan-tu",
    "xp": 25
  },
  "debug-recursion": {
    "title": "RecursionError · Đối số không giảm",
    "focus": "Lời gọi đệ quy phải tiến về trường hợp cơ sở.",
    "prompt": "Đọc n từ 0 đến 30 và in tổng từ 1 đến n.",
    "starter": "def tong(n):\n    if n == 0:\n        return 0\n    return n + tong(n)\nprint(tong(int(input())))",
    "solution": "def tong(n):\n    if n == 0:\n        return 0\n    return n + tong(n - 1)\nprint(tong(int(input())))",
    "cases": [
      {
        "input": "4",
        "expected": "10"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "1",
        "expected": "1"
      }
    ],
    "hint": "Hỏi lần gọi tiếp theo nhận n bằng bao nhiêu.",
    "hints": [
      "Hỏi lần gọi tiếp theo nhận n bằng bao nhiêu.",
      "Điều kiện cơ sở là n == 0. Đối số mỗi lời gọi cần nhỏ hơn.",
      "Cộng n với tổng của n - 1, giữ nguyên nhánh n = 0."
    ],
    "prevent": "Kiểm tra trường hợp cơ sở và một lần chuyển tiếp. Với n lớn, vòng lặp tránh phụ thuộc độ sâu ngăn xếp.",
    "lessonId": "while",
    "xp": 25
  },
  "debug-import": {
    "title": "ImportError · Tên không có trong module",
    "focus": "Phân biệt tìm được module và tìm được tên trong module.",
    "prompt": "Đọc một số nguyên n, in giá trị tuyệt đối. Sửa lời import hoặc dùng hàm có sẵn phù hợp.",
    "starter": "from math import absolute\nprint(absolute(int(input())))",
    "solution": "print(abs(int(input())))",
    "cases": [
      {
        "input": "-5",
        "expected": "5"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "8",
        "expected": "8"
      }
    ],
    "hint": "Module math có tồn tại, nhưng thông báo báo thiếu tên nào?",
    "hints": [
      "Module math có tồn tại, nhưng thông báo báo thiếu tên nào?",
      "abs là hàm có sẵn và không yêu cầu import.",
      "Bỏ lời import sai rồi gọi abs trên số nguyên đã đọc."
    ],
    "prevent": "Tra tài liệu để xác minh module, tên hàm và kiểu trả về trước khi import.",
    "lessonId": "toan-tu",
    "xp": 25
  },
  "debug-module": {
    "title": "ModuleNotFoundError · Sai tên module",
    "focus": "Tìm module trong đúng môi trường thực thi.",
    "prompt": "Đọc hai số nguyên và in ước chung lớn nhất không âm. Sửa tên module thư viện chuẩn.",
    "starter": "import maths\na = int(input())\nb = int(input())\nprint(maths.gcd(a, b))",
    "solution": "import math\na = int(input())\nb = int(input())\nprint(math.gcd(a, b))",
    "cases": [
      {
        "input": "12\n8",
        "expected": "4"
      },
      {
        "input": "0\n0",
        "expected": "0"
      },
      {
        "input": "-6\n9",
        "expected": "3"
      }
    ],
    "hint": "Dòng lỗi có liên quan đến tên cả module.",
    "hints": [
      "Dòng lỗi có liên quan đến tên cả module.",
      "Tên module chuẩn là math.",
      "Sửa tên trong câu import và trong lời gọi gcd."
    ],
    "prevent": "Đối chiếu tên module với tài liệu và kiểm tra đúng môi trường. Một gói cài bằng pip có thể dùng tên import khác.",
    "lessonId": "traceback",
    "xp": 25
  },
  "debug-file": {
    "title": "FileNotFoundError · Chưa có tệp nhật ký",
    "focus": "Xử lý tệp vắng mặt khi lần chạy đầu là bình thường.",
    "prompt": "Trong worker mới, tệp nhat-ky-pyquest-mau.txt chưa có. In Nhật ký trống nếu không tìm được tệp; nếu có thì in nội dung.",
    "starter": "with open('nhat-ky-pyquest-mau.txt', encoding='utf-8') as tep:\n    print(tep.read(), end='')",
    "solution": "try:\n    with open('nhat-ky-pyquest-mau.txt', encoding='utf-8') as tep:\n        print(tep.read(), end='')\nexcept FileNotFoundError:\n    print('Nhật ký trống')",
    "cases": [
      {
        "expected": "Nhật ký trống"
      }
    ],
    "hint": "Lần chạy đầu là trường hợp hợp lệ dù tệp chưa tồn tại.",
    "hints": [
      "Lần chạy đầu là trường hợp hợp lệ dù tệp chưa tồn tại.",
      "Python nêu đúng loại FileNotFoundError khi mở đường dẫn vắng mặt.",
      "Bao lời mở tệp bằng try, chỉ xử lý FileNotFoundError trong except."
    ],
    "prevent": "Phân biệt tệp vắng mặt với lỗi quyền. Không bắt mọi ngoại lệ. Hệ tệp worker tách khỏi tệp trên máy của bạn.",
    "lessonId": "tep-thu-muc-terminal",
    "xp": 25
  },
  "debug-logic": {
    "title": "Logic Error · Bỏ mất điểm vừa đạt",
    "focus": "Kết quả có thể sai dù runtime không báo ngoại lệ.",
    "prompt": "Đọc điểm nguyên từ 0 đến 100. In Đạt khi từ 5 trở lên, ngược lại in Chưa đạt.",
    "starter": "diem = int(input())\nprint('Đạt' if diem > 5 else 'Chưa đạt')",
    "solution": "diem = int(input())\nprint('Đạt' if diem >= 5 else 'Chưa đạt')",
    "cases": [
      {
        "input": "5",
        "expected": "Đạt"
      },
      {
        "input": "4",
        "expected": "Chưa đạt"
      },
      {
        "input": "6",
        "expected": "Đạt"
      }
    ],
    "hint": "Thử dữ liệu bằng đúng ngưỡng.",
    "hints": [
      "Thử dữ liệu bằng đúng ngưỡng.",
      "Từ 5 trở lên bao gồm 5.",
      "Dùng >= cho điều kiện nhánh Đạt."
    ],
    "prevent": "Viết ba ca ngay dưới, đúng và ngay trên ngưỡng. Python không thể tự biết quy tắc nghiệp vụ bạn cần.",
    "lessonId": "so-sanh",
    "xp": 25
  }
};