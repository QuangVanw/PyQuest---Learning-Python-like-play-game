import type { Lesson } from "../types/quest";

export const advancedControlLessons: Lesson[] = [
  {
    "id": "vong-lap-long",
    "title": "Vòng lặp lồng nhau",
    "world": 1,
    "goal": "Duyệt mọi cặp hàng và cột theo thứ tự hàng trước.",
    "theory": "Vòng trong bắt đầu lại với mỗi lượt của vòng ngoài. h hàng và c cột tạo h × c lượt, kể cả khi giá trị hai chỉ số trùng nhau. Dùng cấu trúc này khi cần xử lý mỗi ô hoặc mỗi cặp.",
    "syntax": "for hang in range(h):\n    for cot in range(c):\n        xu_ly(hang, cot)",
    "simple": "for r in range(2):\n    for c in range(2):\n        print(r, c)",
    "example": "for r in range(1, 3):\n    for c in range(1, 3):\n        print(f'{r}:{c}')",
    "lines": [
      "Duyệt hàng 1 rồi hàng 2.",
      "Bắt đầu lại hai cột với từng hàng.",
      "In tọa độ ô đang ghé thăm."
    ],
    "prediction": "1:1\n1:2\n2:1\n2:2",
    "quiz": {
      "question": "Có bao nhiêu lượt in với 2 hàng và 3 cột?",
      "choices": [
        "5",
        "6",
        "3"
      ],
      "answer": 1,
      "why": "Mỗi hàng có đủ ba cột, nên 2 × 3 = 6."
    },
    "fill": [
      "for cot ___ range(c):",
      "in",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "for r in range(2):\nfor c in range(2):\n    print(r, c)",
      "Thụt vòng c và thân của nó vào vòng r."
    ],
    "prompt": "Đọc số hàng và số cột không âm trên hai dòng. In tọa độ hàng:cột của mỗi ô, đánh số từ 1 và duyệt theo thứ tự hàng. Không in gì nếu một chiều bằng 0.",
    "starter": "h = int(input())\nc = int(input())\n",
    "solution": "h = int(input())\nc = int(input())\nfor hang in range(1, h + 1):\n    for cot in range(1, c + 1):\n        print(f'{hang}:{cot}')",
    "cases": [
      {
        "input": "2\n2",
        "expected": "1:1\n1:2\n2:1\n2:2"
      },
      {
        "input": "1\n3",
        "expected": "1:1\n1:2\n1:3"
      },
      {
        "input": "2\n0",
        "expected": ""
      }
    ],
    "hint": "Đặt vòng cột trong thân vòng hàng.",
    "summary": "range(1, n + 1) bao gồm n. Nếu một vòng có dãy rỗng thì thân in không được chạy.",
    "mechanism": "Duyệt hàng 1 rồi hàng 2. Bắt đầu lại hai cột với từng hàng. In tọa độ ô đang ghé thăm.",
    "explanation": "range(1, n + 1) bao gồm n. Nếu một vòng có dãy rỗng thì thân in không được chạy.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "dieu-kien-ghep",
    "title": "Điều kiện lồng và điều kiện ghép",
    "world": 1,
    "goal": "Kết hợp điều kiện truy cập với and và phân biệt các nhánh có thông báo riêng.",
    "theory": "Dùng điều kiện ghép khi một hành động chỉ cần thực hiện nếu nhiều điều kiện cùng đúng. Dùng điều kiện lồng khi lỗi ở từng nhánh cần báo riêng. Python ưu tiên not, rồi and, rồi or. Dùng ngoặc để thể hiện cách nhóm.",
    "syntax": "if dieu_kien_a and dieu_kien_b:\n    xu_ly()",
    "simple": "print(True and False)",
    "example": "cap = 4\nma = 'ABC'\nif cap >= 3 and ma == 'ABC':\n    print('Mở')",
    "lines": [
      "Gán cấp người chơi.",
      "Gán mã mà người chơi nhập.",
      "Kiểm tra cấp trước rồi so mã nếu đạt cấp.",
      "In khi cả hai kiểm tra thành công."
    ],
    "prediction": "Mở",
    "quiz": {
      "question": "Khi vế trái của and là False, vế phải có được tính không?",
      "choices": [
        "Có",
        "Không",
        "Chỉ khi chứa not"
      ],
      "answer": 1,
      "why": "and dừng sớm vì vế trái đã khiến điều kiện thất bại."
    },
    "fill": [
      "if cap >= 3 ___ ma == 'ABC':",
      "and",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "if cap >= 3 or ma == 'ABC':\n    print('Mở')",
      "Dùng and nếu cả cấp lẫn mã đều bắt buộc."
    ],
    "prompt": "Đọc cấp nguyên và mã trên hai dòng. In Mo nếu cấp từ 3 trở lên và mã bằng PY. Ngược lại in Khoa.",
    "starter": "cap = int(input())\nma = input()\n",
    "solution": "cap = int(input())\nma = input()\nif cap >= 3 and ma == 'PY':\n    print('Mo')\nelse:\n    print('Khoa')",
    "cases": [
      {
        "input": "3\nPY",
        "expected": "Mo"
      },
      {
        "input": "2\nPY",
        "expected": "Khoa"
      },
      {
        "input": "9\nSai",
        "expected": "Khoa"
      }
    ],
    "hint": "Kiểm tra hai điều kiện bằng and.",
    "summary": "Chỉ một nhánh chạy. Cận 3 thuộc nhóm được mở, với điều kiện có đúng mã.",
    "mechanism": "Gán cấp người chơi. Gán mã mà người chơi nhập. Kiểm tra cấp trước rồi so mã nếu đạt cấp. In khi cả hai kiểm tra thành công.",
    "explanation": "Chỉ một nhánh chạy. Cận 3 thuộc nhóm được mở, với điều kiện có đúng mã.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "toan-tu-dieu-kien",
    "title": "Toán tử điều kiện",
    "world": 1,
    "goal": "Chọn một giá trị trong biểu thức Python.",
    "theory": "Biểu thức điều kiện viết giá trị khi đúng trước if, rồi điều kiện, rồi giá trị khi sai. Python tính điều kiện trước và chỉ tính biểu thức của nhánh được chọn. Dùng khi cả hai nhánh đều tạo một giá trị ngắn.",
    "syntax": "ket_qua = a if dieu_kien else b",
    "simple": "print('chẵn' if 2 % 2 == 0 else 'lẻ')",
    "example": "trong_luong = 8\nphi = 0 if trong_luong < 5 else 20\nprint(phi)",
    "lines": [
      "Gán trọng lượng.",
      "Kiểm tra ngưỡng rồi chọn mức phí.",
      "In mức phí đã chọn."
    ],
    "prediction": "20",
    "quiz": {
      "question": "Một biểu thức điều kiện tính bao nhiêu nhánh giá trị mỗi lần?",
      "choices": [
        "Cả hai",
        "Một",
        "Không nhánh nào"
      ],
      "answer": 1,
      "why": "Chỉ nhánh được chọn mới được tính."
    },
    "fill": [
      "phi = 0 if tien >= 100 ___ 15",
      "else",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "phi = if tien >= 100: 0 else 15",
      "Đặt giá trị 0 trước if và bỏ dấu hai chấm."
    ],
    "prompt": "Đọc giá trị đơn hàng nguyên không âm. Phí là 0 nếu đơn từ 100 trở lên, ngược lại là 15. In tổng đơn hàng và phí.",
    "starter": "tien = int(input())\n",
    "solution": "tien = int(input())\nphi = 0 if tien >= 100 else 15\nprint(tien + phi)",
    "cases": [
      {
        "input": "100",
        "expected": "100"
      },
      {
        "input": "99",
        "expected": "114"
      },
      {
        "input": "0",
        "expected": "15"
      }
    ],
    "hint": "Gán phí bằng biểu thức điều kiện trước khi cộng.",
    "summary": "Tách biểu thức chọn phí khỏi phép tính tổng để người đọc dễ thấy quy tắc.",
    "mechanism": "Gán trọng lượng. Kiểm tra ngưỡng rồi chọn mức phí. In mức phí đã chọn.",
    "explanation": "Tách biểu thức chọn phí khỏi phép tính tổng để người đọc dễ thấy quy tắc.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "match-case",
    "title": "So khớp bằng match",
    "world": 1,
    "goal": "Phân luồng theo mã lệnh cố định với case.",
    "theory": "match tính chủ thể một lần rồi thử các pattern theo thứ tự. case chứa literal so khớp với giá trị đó. case _ là mặc định và đặt cuối. Một tên viết trần có thể bắt giá trị thay vì so sánh, nên dùng dấu nháy cho mã chữ.",
    "syntax": "match lenh:\n    case 'mo':\n        print('Mở')\n    case _:\n        print('Lệnh lạ')",
    "simple": "match 1:\n    case 1:\n        print('một')",
    "example": "lenh = 'dong'\nmatch lenh:\n    case 'mo':\n        print('Mở')\n    case 'dong':\n        print('Đóng')\n    case _:\n        print('Lệnh lạ')",
    "lines": [
      "Gán lệnh.",
      "Đọc chủ thể.",
      "Thử literal thứ nhất.",
      "Bỏ dòng này vì không khớp.",
      "Thử literal thứ hai.",
      "Chạy nhánh khớp.",
      "Nhánh mặc định chỉ dùng khi các nhánh trước đều không khớp.",
      "Không chạy mặc định trong ví dụ."
    ],
    "prediction": "Đóng",
    "quiz": {
      "question": "case _ đặt ở đâu?",
      "choices": [
        "Đầu",
        "Cuối",
        "Vị trí bất kỳ"
      ],
      "answer": 1,
      "why": "Pattern _ khớp mọi giá trị nên đặt cuối."
    },
    "fill": [
      "match lenh:\n    ___ 'mo':\n        print('Mở')",
      "case",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "match lenh:\n    case mo:\n        print('Mở')",
      "Viết case 'mo': nếu muốn khớp mã chữ mo."
    ],
    "prompt": "Đọc một mã. In Len nếu là N, in Xuong nếu là S và in Khong ro cho mọi mã khác.",
    "starter": "ma = input()\n",
    "solution": "ma = input()\nmatch ma:\n    case 'N':\n        print('Len')\n    case 'S':\n        print('Xuong')\n    case _:\n        print('Khong ro')",
    "cases": [
      {
        "input": "N",
        "expected": "Len"
      },
      {
        "input": "S",
        "expected": "Xuong"
      },
      {
        "input": "n",
        "expected": "Khong ro"
      }
    ],
    "hint": "Dùng một case literal cho mỗi mã hợp lệ và case _ cho phần còn lại.",
    "summary": "Literal chữ phân biệt hoa thường. Nếu cần xử lý khoảng trị số, if với phép so sánh thường dễ đọc hơn.",
    "mechanism": "Gán lệnh. Đọc chủ thể. Thử literal thứ nhất. Bỏ dòng này vì không khớp. Thử literal thứ hai. Chạy nhánh khớp. Nhánh mặc định chỉ dùng khi các nhánh trước đều không khớp. Không chạy mặc định trong ví dụ.",
    "explanation": "Literal chữ phân biệt hoa thường. Nếu cần xử lý khoảng trị số, if với phép so sánh thường dễ đọc hơn.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "dem-va-tong",
    "title": "Bộ đếm và tổng tích lũy",
    "world": 1,
    "goal": "Theo dõi số lượng bản ghi và tổng giá trị bằng hai biến độc lập.",
    "theory": "Bộ đếm tăng một mỗi khi gặp bản ghi hợp lệ. Tổng tích lũy tăng đúng giá trị của bản ghi đó. Khởi tạo cả hai trước vòng lặp để giá trị được giữ qua các lượt.",
    "syntax": "dem = 0\ntong = 0\nfor so in day:\n    dem += 1\n    tong += so",
    "simple": "tong = 0\nfor x in [2, 3]:\n    tong += x\nprint(tong)",
    "example": "dem = tong = 0\nfor diem in [2, 8, 7]:\n    if diem >= 5:\n        dem += 1\n        tong += diem\nprint(dem, tong)",
    "lines": [
      "Khởi tạo hai trạng thái.",
      "Duyệt điểm.",
      "Chọn điểm đạt.",
      "Đếm thêm một điểm đạt.",
      "Cộng giá trị điểm đó.",
      "In thống kê sau khi duyệt."
    ],
    "prediction": "2 15",
    "quiz": {
      "question": "Bộ đếm tăng bao nhiêu cho mỗi điểm đạt?",
      "choices": [
        "Giá trị điểm",
        "Một",
        "Năm"
      ],
      "answer": 1,
      "why": "Đếm số bản ghi khác với cộng giá trị."
    },
    "fill": [
      "dem ___ 1",
      "+=",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "for x in [2, 3]:\n    dem = 0\n    dem += 1",
      "Đặt dem = 0 trước vòng lặp."
    ],
    "prompt": "Đọc một dòng các điểm nguyên cách nhau bằng khoảng trắng. In số điểm từ 5 trở lên và tổng của riêng những điểm đó. In 0 0 nếu dòng rỗng.",
    "starter": "dem = 0\ntong = 0\n",
    "solution": "dem = tong = 0\nfor diem in map(int, input().split()):\n    if diem >= 5:\n        dem += 1\n        tong += diem\nprint(dem, tong)",
    "cases": [
      {
        "input": "2 8 7",
        "expected": "2 15"
      },
      {
        "input": "5 5 4",
        "expected": "2 10"
      },
      {
        "input": "0 4",
        "expected": "0 0"
      },
      {
        "input": "\n",
        "expected": "0 0"
      }
    ],
    "hint": "Cập nhật hai biến trong cùng nhánh điểm đạt.",
    "summary": "Đặt phép in ngoài vòng lặp để chỉ đưa ra kết quả cuối cùng.",
    "mechanism": "Khởi tạo hai trạng thái. Duyệt điểm. Chọn điểm đạt. Đếm thêm một điểm đạt. Cộng giá trị điểm đó. In thống kê sau khi duyệt.",
    "explanation": "Đặt phép in ngoài vòng lặp để chỉ đưa ra kết quả cuối cùng.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "doc-den-moc-dung",
    "title": "Đọc đến giá trị kết thúc",
    "world": 1,
    "goal": "Đọc luồng bản ghi có dấu hiệu kết thúc mà không cần biết số lượng trước.",
    "theory": "Khi đầu vào có giá trị báo dừng, dùng while để đọc từng dòng. Kiểm tra giá trị đó trước khi chuyển kiểu hoặc cập nhật kết quả. Khi đầu vào có thể bị cắt, cần quy định cách xử lý EOF.",
    "syntax": "while True:\n    dong = input()\n    if dong == 'END':\n        break",
    "simple": "for x in [1, 0, 2]:\n    if x == 0:\n        break\n    print(x)",
    "example": "tong = 0\nfor dong in ['4', 'END', '6']:\n    if dong == 'END':\n        break\n    tong += int(dong)\nprint(tong)",
    "lines": [
      "Bắt đầu tổng.",
      "Mô phỏng nhận từng dòng.",
      "So sánh với dấu kết thúc.",
      "Dừng tại END.",
      "Chuyển dòng dữ liệu sang số và cộng.",
      "In tổng đã nhận."
    ],
    "prediction": "4",
    "quiz": {
      "question": "Cần so sánh END trước hay sau int(dong)?",
      "choices": [
        "Trước",
        "Sau",
        "Cả hai đều được"
      ],
      "answer": 0,
      "why": "END không phải số nguyên nên int sẽ báo ValueError."
    },
    "fill": [
      "if dong == 'END':\n    ___",
      "break",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "so = int(input())\nif so == 'END':\n    print('kết thúc')",
      "Đọc chuỗi và xét END trước khi chuyển đổi."
    ],
    "prompt": "Đọc từng dòng, mỗi dòng là số nguyên hoặc END. Đầu vào luôn có END. In tổng các số trước END và bỏ qua những dòng sau nó.",
    "starter": "tong = 0\n",
    "solution": "tong = 0\nwhile True:\n    dong = input()\n    if dong == 'END':\n        break\n    tong += int(dong)\nprint(tong)",
    "cases": [
      {
        "input": "4\nEND\n6",
        "expected": "4"
      },
      {
        "input": "END",
        "expected": "0"
      },
      {
        "input": "-3\n0\n3\nEND",
        "expected": "0"
      }
    ],
    "hint": "Dùng một lần input trên mỗi vòng và break khi thấy END.",
    "summary": "Giá trị kết thúc thuộc giao thức điều khiển, nên không tham gia phép cộng.",
    "mechanism": "Bắt đầu tổng. Mô phỏng nhận từng dòng. So sánh với dấu kết thúc. Dừng tại END. Chuyển dòng dữ liệu sang số và cộng. In tổng đã nhận.",
    "explanation": "Giá trị kết thúc thuộc giao thức điều khiển, nên không tham gia phép cộng.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "mo-phong-trang-thai",
    "title": "Mô phỏng trạng thái",
    "world": 1,
    "goal": "Cập nhật tồn kho theo từng giao dịch hợp lệ.",
    "theory": "Trạng thái tóm tắt thông tin cần cho sự kiện tiếp theo. Tồn kho chỉ cần giữ số hiện tại, rồi tăng hoặc giảm theo từng giao dịch. Có thể từ chối sự kiện nếu thực hiện nó sẽ làm sai quy tắc.",
    "syntax": "for thay_doi in giao_dich:\n    if ton + thay_doi >= 0:\n        ton += thay_doi",
    "simple": "ton = 3\nton += 2\nprint(ton)",
    "example": "ton = 2\nfor x in [-3, 2, -1]:\n    if ton + x >= 0:\n        ton += x\nprint(ton)",
    "lines": [
      "Khởi tạo 2 món.",
      "Đọc giao dịch theo thứ tự.",
      "Thử xem kho có bị âm không.",
      "Chỉ áp dụng giao dịch hợp lệ.",
      "In tồn kho cuối."
    ],
    "prediction": "3",
    "quiz": {
      "question": "Giao dịch -3 khi tồn kho 2 thay đổi kho thế nào?",
      "choices": [
        "Về -1",
        "Về 0",
        "Giữ 2"
      ],
      "answer": 2,
      "why": "Giao dịch làm âm kho nên bị từ chối hoàn toàn."
    },
    "fill": [
      "if ton + x ___ 0:",
      ">=",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "ton += x\nif ton < 0:\n    ton = 0",
      "Kiểm tra trước khi gán để giao dịch bị từ chối giữ nguyên tồn kho."
    ],
    "prompt": "Đọc tồn kho ban đầu không âm rồi một dòng các thay đổi nguyên, có thể rỗng. Chấp nhận thay đổi nếu kho còn không âm. In tồn kho cuối và số giao dịch bị từ chối.",
    "starter": "ton = int(input())\nbi_tu_choi = 0\n",
    "solution": "ton = int(input())\nbi_tu_choi = 0\nfor x in map(int, input().split()):\n    if ton + x >= 0:\n        ton += x\n    else:\n        bi_tu_choi += 1\nprint(ton, bi_tu_choi)",
    "cases": [
      {
        "input": "2\n-3 2 -1",
        "expected": "3 1"
      },
      {
        "input": "0\n-1 0 2 -2",
        "expected": "0 1"
      },
      {
        "input": "7\n",
        "expected": "7 0"
      }
    ],
    "hint": "Chỉ gọi phép cộng gán trong nhánh giao dịch hợp lệ.",
    "summary": "Thứ tự giao dịch quan trọng vì kết quả của một lượt ảnh hưởng khả năng xử lý lượt sau.",
    "mechanism": "Khởi tạo 2 món. Đọc giao dịch theo thứ tự. Thử xem kho có bị âm không. Chỉ áp dụng giao dịch hợp lệ. In tồn kho cuối.",
    "explanation": "Thứ tự giao dịch quan trọng vì kết quả của một lượt ảnh hưởng khả năng xử lý lượt sau.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "bien-vong-lap",
    "title": "Kiểm tra biên vòng lặp",
    "world": 1,
    "goal": "Chọn đúng điểm bắt đầu và điểm dừng cho đoạn bao gồm hai đầu.",
    "theory": "range(start, stop) gồm start và loại stop. Để bao gồm điểm cuối b, dùng b + 1. Đoạn đảo hoặc rỗng cần một ca kiểm thử riêng để phát hiện sai một lượt.",
    "syntax": "for i in range(a, b + 1):\n    xu_ly(i)",
    "simple": "print(list(range(1, 4)))",
    "example": "dem = 0\nfor gio in range(9, 11 + 1):\n    dem += 1\nprint(dem)",
    "lines": [
      "Khởi tạo bộ đếm.",
      "Duyệt giờ 9, 10, 11.",
      "Cộng một lượt cho mỗi giờ.",
      "In số mốc giờ."
    ],
    "prediction": "3",
    "quiz": {
      "question": "range(4, 4) có bao nhiêu phần tử?",
      "choices": [
        "1",
        "0",
        "4"
      ],
      "answer": 1,
      "why": "Giới hạn cuối bị loại nên không còn phần tử nào."
    },
    "fill": [
      "range(a, b + ___)",
      "1",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "for i in range(a, b):\n    print(i)  # cần in cả b",
      "Dùng range(a, b + 1)."
    ],
    "prompt": "Đọc a và b không âm. In tổng các số chẵn trong đoạn bao gồm hai đầu a và b. Nếu a lớn hơn b, in 0.",
    "starter": "a = int(input())\nb = int(input())\n",
    "solution": "a = int(input())\nb = int(input())\ntong = 0\nfor i in range(a, b + 1):\n    if i % 2 == 0:\n        tong += i\nprint(tong)",
    "cases": [
      {
        "input": "2\n6",
        "expected": "12"
      },
      {
        "input": "4\n4",
        "expected": "4"
      },
      {
        "input": "5\n4",
        "expected": "0"
      },
      {
        "input": "1\n1",
        "expected": "0"
      }
    ],
    "hint": "Kiểm thử trường hợp a bằng b để phát hiện lỗi ở điểm dừng.",
    "summary": "range tăng dần mặc định. Khi a > b, thân vòng không chạy và tổng vẫn là 0.",
    "mechanism": "Khởi tạo bộ đếm. Duyệt giờ 9, 10, 11. Cộng một lượt cho mỗi giờ. In số mốc giờ.",
    "explanation": "range tăng dần mặc định. Khi a > b, thân vòng không chạy và tổng vẫn là 0.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "else-vong-lap",
    "title": "else của vòng lặp",
    "world": 1,
    "goal": "Dùng else để xử lý khi tìm kiếm kết thúc mà không gặp break.",
    "theory": "else của for chạy khi dãy đã hết, kể cả dãy rỗng. Với while, else chạy khi điều kiện trở thành sai. break bỏ qua else. Dùng cấu trúc này khi break biểu thị tìm thấy hoặc hoàn thành sớm.",
    "syntax": "for x in day:\n    if x == muc_tieu:\n        break\nelse:\n    xu_ly_khong_tim_thay()",
    "simple": "for x in []:\n    print(x)\nelse:\n    print('Rỗng')",
    "example": "for ma in ['X', 'Y']:\n    if ma == 'Z':\n        print('Có')\n        break\nelse:\n    print('Không')",
    "lines": [
      "Duyệt hai mã.",
      "Tìm mã Z.",
      "Chỉ in nếu tìm thấy.",
      "Nếu tìm thấy thì thoát bằng break.",
      "Dãy hết mà không break nên vào else.",
      "In rằng chưa tìm thấy."
    ],
    "prediction": "Không",
    "quiz": {
      "question": "else của for có chạy khi dãy rỗng không?",
      "choices": [
        "Có",
        "Không",
        "Chỉ khi dùng range"
      ],
      "answer": 0,
      "why": "Vòng lặp kết thúc bình thường vì không có phần tử, nên else chạy."
    },
    "fill": [
      "for x in day:\n    if x == muc_tieu:\n        break\n___:\n    print(-1)",
      "else",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "for x in [1, 2]:\n    if x == 1:\n        print('Có')\n    else:\n        print('Không')",
      "Đưa else thẳng hàng với for và dùng break khi tìm thấy giá trị."
    ],
    "prompt": "Đọc dòng các mã phân cách bằng khoảng trắng và một dòng mã cần tìm. In chỉ số lần xuất hiện đầu tiên tính từ 0, hoặc -1 nếu không có.",
    "starter": "day = input().split()\nmuc_tieu = input()\n",
    "solution": "day = input().split()\nmuc_tieu = input()\nfor i, ma in enumerate(day):\n    if ma == muc_tieu:\n        print(i)\n        break\nelse:\n    print(-1)",
    "cases": [
      {
        "input": "A B A\nA",
        "expected": "0"
      },
      {
        "input": "X Y\nY",
        "expected": "1"
      },
      {
        "input": "X Y\nZ",
        "expected": "-1"
      },
      {
        "input": "\nZ",
        "expected": "-1"
      }
    ],
    "hint": "Dùng enumerate để lấy chỉ số và mã; đặt else cùng mức với for.",
    "summary": "break đảm bảo chỉ in vị trí đầu. Nếu không có break thì nhánh else sinh giá trị mặc định.",
    "mechanism": "Duyệt hai mã. Tìm mã Z. Chỉ in nếu tìm thấy. Nếu tìm thấy thì thoát bằng break. Dãy hết mà không break nên vào else. In rằng chưa tìm thấy.",
    "explanation": "break đảm bảo chỉ in vị trí đầu. Nếu không có break thì nhánh else sinh giá trị mặc định.",
    "difficulty": "Hard",
    "xp": 50
  },
  {
    "id": "duyet-nguoc-range",
    "title": "Duyệt ngược với range",
    "world": 1,
    "goal": "Chọn bước âm và giới hạn đúng khi duyệt từ lớn xuống nhỏ.",
    "theory": "range(start, stop, -1) giảm mỗi lượt một đơn vị và vẫn loại stop. Muốn bao gồm 0 thì stop phải là -1. Chọn bước âm khi cần chính các chỉ số hoặc dãy số giảm.",
    "syntax": "range(n, -1, -1)",
    "simple": "print(list(range(3, -1, -1)))",
    "example": "for gio in range(3, 0, -1):\n    print(gio)\nprint('Bắt đầu')",
    "lines": [
      "Sinh 3, 2, 1, loại 0.",
      "In thời gian còn lại.",
      "In thông báo sau vòng đếm."
    ],
    "prediction": "3\n2\n1\nBắt đầu",
    "quiz": {
      "question": "range(3, 0, -1) có gồm 0 không?",
      "choices": [
        "Có",
        "Không",
        "Chỉ khi đảo dãy"
      ],
      "answer": 1,
      "why": "stop luôn bị loại, dù bước âm hay dương."
    },
    "fill": [
      "range(n, -1, ___)",
      "-1",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "for i in range(3, 0):\n    print(i)",
      "Thêm bước -1 nếu cần dãy giảm."
    ],
    "prompt": "Đọc n không âm. In các số chẵn từ n về 0 theo thứ tự giảm dần, cách nhau một khoảng trắng. Luôn in số 0.",
    "starter": "n = int(input())\n",
    "solution": "n = int(input())\nlon_nhat = n - n % 2\nprint(*range(lon_nhat, -1, -2))",
    "cases": [
      {
        "input": "5",
        "expected": "4 2 0"
      },
      {
        "input": "4",
        "expected": "4 2 0"
      },
      {
        "input": "0",
        "expected": "0"
      }
    ],
    "hint": "Bắt đầu từ số chẵn không vượt n rồi giảm hai đơn vị.",
    "summary": "Bước -2 giữ tính chẵn. Dừng trước -1 giúp 0 được in đúng một lần.",
    "mechanism": "Sinh 3, 2, 1, loại 0. In thời gian còn lại. In thông báo sau vòng đếm.",
    "explanation": "Bước -2 giữ tính chẵn. Dừng trước -1 giúp 0 được in đúng một lần.",
    "difficulty": "Hard",
    "xp": 50
  },
  {
    "id": "bat-bien-vong-lap",
    "title": "Kiểm tra bất biến vòng lặp",
    "world": 1,
    "goal": "Diễn đạt và kiểm tra tính đúng của bộ tìm cực đại qua từng lượt.",
    "theory": "Bất biến là điều đúng lúc bắt đầu mỗi lượt. Với tìm cực đại, biến lon_nhat lưu cực đại của phần dãy đã xử lý. Khởi tạo từ dữ liệu thực giúp xử lý cả dãy toàn số âm.",
    "syntax": "lon_nhat = day[0]\nfor gia_tri in day[1:]:\n    if gia_tri > lon_nhat:\n        lon_nhat = gia_tri",
    "simple": "print(max(-9, -2))",
    "example": "day = [-5, -8, -2]\nlon_nhat = day[0]\nfor x in day[1:]:\n    if x > lon_nhat:\n        lon_nhat = x\nprint(lon_nhat)",
    "lines": [
      "Tạo dãy mẫu toàn số âm.",
      "Khởi tạo cực đại của đúng một phần tử.",
      "Bắt đầu so sánh từ phần tử thứ hai.",
      "Chỉ đổi cực đại khi gặp số lớn hơn.",
      "Giữ bất biến cho phần đã đọc.",
      "In cực đại của cả dãy."
    ],
    "prediction": "-2",
    "quiz": {
      "question": "Vì sao lon_nhat = 0 có thể sai?",
      "choices": [
        "Vòng lặp không chạy",
        "Dãy có thể toàn số âm",
        "Số 0 không so sánh được"
      ],
      "answer": 1,
      "why": "Khi mọi phần tử âm, 0 thắng mọi lần so sánh dù không có trong dãy."
    },
    "fill": [
      "lon_nhat = day[___]",
      "0",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "lon_nhat = 0  # dãy có thể chỉ chứa số âm",
      "Dùng phần tử đầu nếu đề bài đảm bảo dãy không rỗng."
    ],
    "prompt": "Đọc một dòng số nguyên không rỗng. In giá trị lớn nhất và số lần nó xuất hiện, cách nhau một khoảng trắng.",
    "starter": "day = list(map(int, input().split()))\nlon_nhat = day[0]\ndem = 1\n",
    "solution": "day = list(map(int, input().split()))\nlon_nhat = day[0]\ndem = 1\nfor x in day[1:]:\n    if x > lon_nhat:\n        lon_nhat, dem = x, 1\n    elif x == lon_nhat:\n        dem += 1\nprint(lon_nhat, dem)",
    "cases": [
      {
        "input": "-5 -8 -2",
        "expected": "-2 1"
      },
      {
        "input": "5 1 5 5",
        "expected": "5 3"
      },
      {
        "input": "7",
        "expected": "7 1"
      },
      {
        "input": "2 2 3 3",
        "expected": "3 2"
      }
    ],
    "hint": "Khi thấy cực đại mới, đặt lại bộ đếm về 1. Khi gặp số bằng cực đại, tăng bộ đếm.",
    "summary": "Sau mỗi lượt, cả hai biến phải mô tả đúng cùng một phần dãy đã xử lý.",
    "mechanism": "Tạo dãy mẫu toàn số âm. Khởi tạo cực đại của đúng một phần tử. Bắt đầu so sánh từ phần tử thứ hai. Chỉ đổi cực đại khi gặp số lớn hơn. Giữ bất biến cho phần đã đọc. In cực đại của cả dãy.",
    "explanation": "Sau mỗi lượt, cả hai biến phải mô tả đúng cùng một phần dãy đã xử lý.",
    "difficulty": "Hard",
    "xp": 50
  },
  {
    "id": "boss-me-cung",
    "title": "Boss mê cung có chìa khóa",
    "world": 1,
    "goal": "Phối hợp vòng lặp, nhiều nhánh, trạng thái chìa khóa và điều kiện kết thúc.",
    "theory": "Mô phỏng người chơi qua một chuỗi sự kiện. Chìa khóa thay đổi trạng thái, tường bị bỏ qua và cổng là cơ hội thoát. Mô tả chính xác quy tắc rời vòng bằng break để các sự kiện sau khi thoát không làm đổi kết quả.",
    "syntax": "if su_kien == 'C' and co_khoa:\n    thoat = True\n    break",
    "simple": "khoa = False\nfor lenh in 'K':\n    if lenh == 'K':\n        khoa = True\nprint(khoa)",
    "example": "khoa = False\nfor o in 'TK':\n    if o == 'T':\n        continue\n    khoa = True\nprint(khoa)",
    "lines": [
      "Bắt đầu chưa có khóa.",
      "Mô phỏng đi qua tường rồi chìa khóa.",
      "Nhận diện tường.",
      "Chuyển ngay sang ô tiếp theo.",
      "Khi gặp ô còn lại là chìa khóa thì cập nhật trạng thái.",
      "In kết quả trạng thái."
    ],
    "prediction": "True",
    "quiz": {
      "question": "Nếu gặp cổng trước khi có khóa, phải làm gì?",
      "choices": [
        "Thoát ngay",
        "Dừng toàn bộ",
        "Đi tiếp"
      ],
      "answer": 2,
      "why": "Chỉ cổng gặp sau khi đã có chìa khóa mới cho thoát."
    },
    "fill": [
      "if o == 'C' ___ khoa:",
      "and",
      "Xét cách cú pháp hoạt động trong ví dụ."
    ],
    "bug": [
      "if o == 'C' or khoa:\n    thoat = True",
      "Đổi or thành and để yêu cầu cả cổng lẫn chìa khóa."
    ],
    "prompt": "Đọc một chuỗi có thể rỗng gồm K (chìa khóa), C (cổng), T (tường), O (ô trống). Bỏ qua tường. Đếm mỗi ô còn lại đã đọc. Giữ chìa khóa sau khi gặp K. Dừng ở cổng C đầu tiên đi qua với chìa khóa. In THOAT hoặc KET, rồi số ô đã đếm, cách nhau một khoảng trắng.",
    "starter": "duong = input()\nkhoa = False\nbuoc = 0\nthoat = False\n",
    "solution": "duong = input()\nkhoa = thoat = False\nbuoc = 0\nfor o in duong:\n    if o == 'T':\n        continue\n    buoc += 1\n    if o == 'K':\n        khoa = True\n    elif o == 'C' and khoa:\n        thoat = True\n        break\nprint('THOAT' if thoat else 'KET', buoc)",
    "cases": [
      {
        "input": "CTKOCOT",
        "expected": "THOAT 4"
      },
      {
        "input": "COT",
        "expected": "KET 2"
      },
      {
        "input": "KCOT",
        "expected": "THOAT 2"
      },
      {
        "input": "TT",
        "expected": "KET 0"
      },
      {
        "input": "\n",
        "expected": "KET 0"
      }
    ],
    "hint": "Cộng bước sau khi loại tường. Chỉ break ở nhánh cổng đã có chìa khóa.",
    "summary": "Trạng thái khóa được giữ qua các lượt. Bỏ qua tường trước khi đếm và dừng ngay ở cổng hợp lệ.",
    "mechanism": "Bắt đầu chưa có khóa. Mô phỏng đi qua tường rồi chìa khóa. Nhận diện tường. Chuyển ngay sang ô tiếp theo. Khi gặp ô còn lại là chìa khóa thì cập nhật trạng thái. In kết quả trạng thái.",
    "explanation": "Trạng thái khóa được giữ qua các lượt. Bỏ qua tường trước khi đếm và dừng ngay ở cổng hợp lệ.",
    "difficulty": "Challenge",
    "xp": 200
  }
];