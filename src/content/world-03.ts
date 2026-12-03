import type { Lesson } from "../types/quest";

export const dataStructureLessons: Lesson[] = [
  {
    "id": "chi-so-unicode",
    "title": "Chuỗi và chỉ số Unicode",
    "world": 2,
    "goal": "Dùng chỉ số để đọc từng điểm mã Unicode và xử lý chuỗi rỗng.",
    "theory": "str là dãy điểm mã Unicode bất biến, chỉ số bắt đầu từ 0. len đo số điểm mã. Một chữ hiển thị có thể gồm nhiều điểm mã, ví dụ chữ e cộng dấu tổ hợp, nên độ dài không phải lúc nào cũng bằng số chữ nhìn thấy. Chỉ số âm đếm ngược từ cuối.",
    "syntax": "s[0]\ns[-1]\nlen(s)",
    "simple": "print('Việt'[0])",
    "example": "ten = 'Cá'\nprint(len(ten))\nprint(ten[0], ten[-1])",
    "lines": [
      "Tạo chuỗi mẫu.",
      "Đếm hai điểm mã.",
      "In điểm mã đầu và cuối."
    ],
    "prediction": "2\nC á",
    "quiz": {
      "question": "Với s = 'abc', s[-1] là gì?",
      "choices": [
        "a",
        "b",
        "c"
      ],
      "answer": 2,
      "why": "-1 trỏ tới phần tử cuối."
    },
    "fill": [
      "print(s[___])  # phần tử cuối",
      "-1",
      "Xem lại cú pháp và giới hạn chỉ số trong ví dụ."
    ],
    "bug": [
      "print(''[0])",
      "Kiểm tra chuỗi rỗng trước khi truy cập chỉ số."
    ],
    "prompt": "Đọc một dòng Unicode, in độ dài trên dòng đầu. Nếu không rỗng, in ký tự đầu và cuối trên dòng hai, phân cách bằng |. Với dòng rỗng chỉ in 0.",
    "starter": "s = input()\n",
    "solution": "s = input()\nprint(len(s))\nif s:\n    print(s[0], s[-1], sep='|')",
    "cases": [
      {
        "input": "Cá",
        "expected": "2\nC|á"
      },
      {
        "input": "\n",
        "expected": "0"
      },
      {
        "input": "🙂",
        "expected": "1\n🙂|🙂"
      },
      {
        "input": "é",
        "expected": "2\ne|́"
      }
    ],
    "hint": "Dùng if s trước khi truy cập các chỉ số.",
    "summary": "len và chỉ số đều dựa trên điểm mã, nên chạy nhất quán với dấu tổ hợp dù dấu được hiển thị ghép vào chữ trước.",
    "mechanism": "Tạo chuỗi mẫu. Đếm hai điểm mã. In điểm mã đầu và cuối.",
    "explanation": "len và chỉ số đều dựa trên điểm mã, nên chạy nhất quán với dấu tổ hợp dù dấu được hiển thị ghép vào chữ trước.",
    "difficulty": "Easy",
    "xp": 50
  },
  {
    "id": "cat-chuoi",
    "title": "Cắt chuỗi bằng slicing",
    "world": 2,
    "goal": "Lấy cửa sổ con mà vẫn xử lý được chuỗi ngắn.",
    "theory": "Cú pháp s[start:stop:step] chọn từ start và dừng trước stop. Khi bỏ start hay stop, Python lấy đầu hoặc cuối phụ thuộc bước. Vượt biên với lát cắt được điều chỉnh về giới hạn hợp lệ, còn truy cập một chỉ số vượt biên gây IndexError.",
    "syntax": "s[:n]\ns[-n:]\ns[::-1]",
    "simple": "print('Python'[1:4])",
    "example": "ma = 'VN-2048'\nvung = ma[:2]\nlo = ma[3:]\nprint(vung, lo)",
    "lines": [
      "Tạo mã ghép.",
      "Lấy hai điểm mã đầu.",
      "Bỏ tiền tố cùng dấu gạch.",
      "In hai phần."
    ],
    "prediction": "VN 2048",
    "quiz": {
      "question": "'abcd'[:2] trả gì?",
      "choices": [
        "ab",
        "abc",
        "cd"
      ],
      "answer": 0,
      "why": "Chỉ số 2 là mốc dừng bị loại."
    },
    "fill": [
      "s[:___]  # ba vị trí đầu",
      "3",
      "Xem lại cú pháp và giới hạn chỉ số trong ví dụ."
    ],
    "bug": [
      "print('ab'[4])  # cần tối đa bốn ký tự đầu",
      "Dùng 'ab'[:4] để lát cắt tự điều chỉnh nếu chuỗi ngắn."
    ],
    "prompt": "Đọc một chuỗi và số k không âm. In tối đa k ký tự đầu, rồi một dòng chứa tối đa k ký tự cuối theo thứ tự gốc. Với k = 0 in hai dòng rỗng.",
    "starter": "s = input()\nk = int(input())\n",
    "solution": "s = input()\nk = int(input())\nprint(s[:k])\nprint(s[-k:] if k else '')",
    "cases": [
      {
        "input": "Python\n2",
        "expected": "Py\non"
      },
      {
        "input": "Việt\n10",
        "expected": "Việt\nViệt"
      },
      {
        "input": "abc\n0",
        "expected": "\n"
      }
    ],
    "hint": "Phải xét riêng k = 0 vì -0 chính là 0.",
    "summary": "s[:0] rỗng nhưng s[-0:] tương đương s[0:] và lấy cả chuỗi. Hai lát cắt cần cách xử lý khác nhau ở biên này.",
    "mechanism": "Tạo mã ghép. Lấy hai điểm mã đầu. Bỏ tiền tố cùng dấu gạch. In hai phần.",
    "explanation": "s[:0] rỗng nhưng s[-0:] tương đương s[0:] và lấy cả chuỗi. Hai lát cắt cần cách xử lý khác nhau ở biên này.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "tach-noi-chuoi",
    "title": "Tách và nối chuỗi",
    "world": 2,
    "goal": "Chuẩn hóa khoảng trắng rồi ghép danh sách từ.",
    "theory": "split() không truyền đối số gộp các cụm khoảng trắng liên tiếp và bỏ phần trống ở đầu cuối. split(' ') tách đúng tại từng dấu cách và có thể giữ chuỗi rỗng. sep.join ghép các chuỗi, đặt sep giữa các phần tử chứ không thêm ở hai đầu.",
    "syntax": "tu = dong.split()\nket_qua = '-'.join(tu)",
    "simple": "print('|'.join(['A', 'B']))",
    "example": "dong = '  hành   trình  '\ntu = dong.split()\nprint('-'.join(tu))",
    "lines": [
      "Đọc văn bản có khoảng trắng dư.",
      "Tách thành hai từ.",
      "Ghép với dấu gạch ngang."
    ],
    "prediction": "hành-trình",
    "quiz": {
      "question": "' a  b '.split() có bao nhiêu phần tử?",
      "choices": [
        "2",
        "4",
        "5"
      ],
      "answer": 0,
      "why": "split() gộp các khoảng trắng liên tiếp và bỏ chúng ở hai đầu."
    },
    "fill": [
      "ket_qua = '-'.___(tu)",
      "join",
      "Xem lại cú pháp và giới hạn chỉ số trong ví dụ."
    ],
    "bug": [
      "print('-'.join([1, 2]))",
      "Chuyển số thành chuỗi trước khi ghép, ví dụ map(str, ...)."
    ],
    "prompt": "Đọc một dòng tên mặt hàng. Chuẩn hóa theo quy tắc bỏ khoảng trắng đầu cuối và ghép các từ bằng dấu gạch ngang. In một dòng kết quả.",
    "starter": "dong = input()\n",
    "solution": "dong = input()\nprint('-'.join(dong.split()))",
    "cases": [
      {
        "input": "  trà   sen  ",
        "expected": "trà-sen"
      },
      {
        "input": "một",
        "expected": "một"
      },
      {
        "input": "\n",
        "expected": ""
      },
      {
        "input": "a\tb   c",
        "expected": "a-b-c"
      }
    ],
    "hint": "Dùng split() không tham số rồi join bằng '-'.",
    "summary": "Tách và ghép là hai bước riêng. Một dòng không có từ trả danh sách rỗng và join tạo chuỗi rỗng.",
    "mechanism": "Đọc văn bản có khoảng trắng dư. Tách thành hai từ. Ghép với dấu gạch ngang.",
    "explanation": "Tách và ghép là hai bước riêng. Một dòng không có từ trả danh sách rỗng và join tạo chuỗi rỗng.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "tim-thay-van-ban",
    "title": "Tìm và thay văn bản",
    "world": 2,
    "goal": "Phân biệt tìm vị trí, kiểm tra chứa và thay thế nội dung.",
    "theory": "find trả chỉ số đầu tiên hoặc -1. Dùng in khi chỉ cần câu trả lời có hoặc không. replace tạo chuỗi mới vì chuỗi cũ bất biến. Tham số count giới hạn số lần thay, tính từ trái sang phải với các khớp không chồng nhau.",
    "syntax": "chi_so = s.find(mau)\nsua = s.replace(mau, moi, 1)",
    "simple": "print('banana'.find('na'))",
    "example": "ma = 'ID-8-ID'\nvi_tri = ma.find('ID')\nprint(vi_tri)\nprint(ma.replace('ID', 'NV', 1))",
    "lines": [
      "Tạo mã có hai lần xuất hiện.",
      "Tìm vị trí đầu.",
      "In chỉ số 0.",
      "In chuỗi đã thay duy nhất lần đầu."
    ],
    "prediction": "0\nNV-8-ID",
    "quiz": {
      "question": "find trả gì khi mẫu không tồn tại?",
      "choices": [
        "0",
        "None",
        "-1"
      ],
      "answer": 2,
      "why": "-1 là tín hiệu không tìm thấy, còn 0 là một chỉ số hợp lệ."
    },
    "fill": [
      "chi_so = s.___(mau)",
      "find",
      "Xem lại cú pháp và giới hạn chỉ số trong ví dụ."
    ],
    "bug": [
      "if s.find(mau):\n    print('Có')",
      "Dùng mau in s hoặc kiểm tra s.find(mau) != -1."
    ],
    "prompt": "Đọc văn bản, một mẫu không rỗng và chuỗi thay thế trên ba dòng. In vị trí đầu tiên của mẫu hoặc -1. Dòng sau in văn bản đã thay đúng lần xuất hiện đầu tiên nếu có.",
    "starter": "s = input()\nmau = input()\nmoi = input()\n",
    "solution": "s = input()\nmau = input()\nmoi = input()\nprint(s.find(mau))\nprint(s.replace(mau, moi, 1))",
    "cases": [
      {
        "input": "ID-8-ID\nID\nNV",
        "expected": "0\nNV-8-ID"
      },
      {
        "input": "banana\nna\nX",
        "expected": "2\nbaXna"
      },
      {
        "input": "abc\nz\nX",
        "expected": "-1\nabc"
      },
      {
        "input": "aaa\na\n",
        "expected": "0\naa"
      }
    ],
    "hint": "Gọi replace với đối số thứ ba là 1.",
    "summary": "Gọi find trước khi thay vì đề yêu cầu vị trí trong chuỗi gốc.",
    "mechanism": "Tạo mã có hai lần xuất hiện. Tìm vị trí đầu. In chỉ số 0. In chuỗi đã thay duy nhất lần đầu.",
    "explanation": "Gọi find trước khi thay vì đề yêu cầu vị trí trong chuỗi gốc.",
    "difficulty": "Medium",
    "xp": 50
  },
  {
    "id": "danh-sach-chi-so",
    "title": "Danh sách và chỉ số",
    "world": 2,
    "goal": "Đọc một phần tử theo vị trí và kiểm tra phạm vi trước khi truy cập.",
    "theory": "List là dãy có thứ tự, hỗ trợ chỉ số âm và có thể thay đổi phần tử. Một phần tử có thể là bất kỳ đối tượng nào, kể cả một list khác. Thứ tự và vị trí là đặc tính quan trọng, phù hợp với dãy điểm hoặc thứ tự đặt hàng.",
    "syntax": "day[i]\n-len(day) <= i < len(day)",
    "simple": "print([7, 4, 1][-1])",
    "example": "diem = [6, 9, 4]\nvi_tri = -2\nprint(diem[vi_tri])",
    "lines": [
      "Tạo danh sách ba điểm.",
      "Chọn vị trí thứ hai từ cuối.",
      "In điểm tương ứng là 9."
    ],
    "prediction": "9",
    "quiz": {
      "question": "Chỉ số âm nhỏ nhất hợp lệ của list dài 3 là gì?",
      "choices": [
        "-4",
        "-3",
        "-1"
      ],
      "answer": 1,
      "why": "-3 trỏ tới phần tử đầu tiên của list ba phần tử."
    },
    "fill": [
      "day[___]  # phần tử đầu",
      "0",
      "Xem lại cú pháp và giới hạn chỉ số trong ví dụ."
    ],
    "bug": [
      "print([6, 9, 4][3])",
      "Vị trí cuối của list ba phần tử là 2; kiểm tra giới hạn trước khi truy cập."
    ],
    "prompt": "Đọc danh sách số nguyên trên một dòng, có thể rỗng, rồi đọc chỉ số nguyên i. In giá trị tại i theo quy tắc chỉ số Python hoặc in Ngoai pham vi.",
    "starter": "day = list(map(int, input().split()))\ni = int(input())\n",
    "solution": "day = list(map(int, input().split()))\ni = int(input())\nif -len(day) <= i < len(day):\n    print(day[i])\nelse:\n    print('Ngoai pham vi')",
    "cases": [
      {
        "input": "6 9 4\n-3",
        "expected": "6"
      },
      {
        "input": "6 9 4\n2",
        "expected": "4"
      },
      {
        "input": "6 9 4\n3",
        "expected": "Ngoai pham vi"
      },
      {
        "input": "\n0",
        "expected": "Ngoai pham vi"
      }
    ],
    "hint": "Chỉ truy cập list trong nhánh đã xác nhận cả hai biên.",
    "summary": "Chỉ số -len(day) hợp lệ nếu danh sách không rỗng; len(day) luôn nằm ngoài biên.",
    "mechanism": "Tạo danh sách ba điểm. Chọn vị trí thứ hai từ cuối. In điểm tương ứng là 9.",
    "explanation": "Chỉ số -len(day) hợp lệ nếu danh sách không rỗng; len(day) luôn nằm ngoài biên.",
    "difficulty": "Medium",
    "xp": 50
  }
];