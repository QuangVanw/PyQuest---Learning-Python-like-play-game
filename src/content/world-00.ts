import type {Lesson} from "../types/quest";
export const introLessons: Lesson[] = [
  {
    "id": "may-tinh-va-chuong-trinh",
    "title": "Máy tính và chương trình",
    "goal": "Phân biệt phần cứng, dữ liệu và chỉ dẫn; đọc chương trình ngắn từ trên xuống.",
    "theory": "Một chương trình là tập chỉ dẫn được viết để máy thực hiện. Mã nguồn là văn bản con người đọc và sửa được. Python là một ngôn ngữ dùng để viết chỉ dẫn; trình thông dịch là phần mềm thực thi chương trình Python.",
    "mechanism": "CPU thực thi lệnh máy. Trình thông dịch Python chạy trên môi trường thực thi và tổ chức việc thực hiện mã theo quy tắc của Python. CPython thường biên dịch mã thành bytecode trước khi thực thi. Bộ nhớ giữ dữ liệu đang dùng; thiết bị lưu trữ có thể giữ tệp mã giữa các lần chạy.",
    "syntax": "print(gia_tri)",
    "simple": "print(1)",
    "example": "print('Số lượt mượn')\nprint(3)",
    "lines": [
      "Gửi văn bản trong dấu nháy ra đầu ra.",
      "Gửi giá trị số 3 trên dòng kế tiếp."
    ],
    "quiz": {
      "question": "Python và trình thông dịch khác nhau ở điểm nào?",
      "choices": [
        "Python quy định cách viết và ý nghĩa; trình thông dịch thực thi chương trình",
        "Cả hai đều là một tệp mã nguồn",
        "Trình thông dịch là tên khác của CPU"
      ],
      "answer": 0,
      "why": "Một ngôn ngữ có thể có nhiều triển khai. CPU thực thi lệnh máy do phần mềm sử dụng."
    },
    "fill": [
      "___(3)",
      "print",
      "Dùng hàm hiển thị đầu ra."
    ],
    "bug": [
      "print('Chào)",
      "Đóng dấu nháy sau chữ Chào; sau đó Python mới đọc được cả câu lệnh."
    ],
    "prediction": "Số lượt mượn\n3",
    "prompt": "In Tủ sách trên dòng thứ nhất và 3 trên dòng thứ hai.",
    "starter": "# Viết hai câu lệnh\n",
    "cases": [
      {
        "expected": "Tủ sách\n3"
      }
    ],
    "hint": "Mỗi dòng đầu ra có thể dùng một lời gọi print.",
    "solution": "print('Tủ sách')\nprint(3)",
    "explanation": "Câu đầu in chuỗi, câu sau in số. Mỗi lời gọi mặc định thêm một ký tự xuống dòng.",
    "summary": "Mã nguồn là chỉ dẫn có thể đọc và sửa; trình thông dịch thực hiện các chỉ dẫn theo quy tắc ngôn ngữ.",
    "world": -1,
    "xp": 50,
    "study": {
      "context": "Quầy nhận sách muốn hiện cùng một lời nhắc và số lượt mượn mỗi lần mở màn hình.",
      "prior": "Chỉ cần biết gõ văn bản. Có thể học và chạy bài ngay trong trình duyệt.",
      "guided": "Nạp ví dụ rồi đổi riêng giá trị 3 thành 5. Trước khi chạy, dự đoán dòng nào thay đổi.",
      "challenge": "In một thông báo ba dòng bằng hai cách: nhiều lời gọi print và một chuỗi chứa \\n. So sánh khả năng đọc.",
      "comparison": "Nhiều lời gọi giúp thấy từng bước. Một chuỗi nhiều dòng tiện khi các dòng luôn được in cùng nhau.",
      "hints": [
        "Mỗi thông báo cần xuất hiện theo thứ tự trong đề.",
        "Dùng print; đặt chữ trong dấu nháy, số nguyên thì không cần.",
        "In tên tủ trước. Ở câu lệnh kế tiếp, in số lượt."
      ]
    }
  },
  {
    "id": "thuat-toan-ipo",
    "title": "Thuật toán và luồng nhập – xử lý – xuất",
    "goal": "Chuyển tình huống thành các bước có đầu vào và đầu ra.",
    "theory": "Thuật toán mô tả các bước để giải một bài toán. Có thể viết bằng câu tiếng Việt hoặc pseudocode trước khi viết Python. Tách dữ liệu nhận vào, phép xử lý và kết quả cần xuất giúp kiểm tra xem đề đã đủ rõ.",
    "mechanism": "input nhận một dòng dưới dạng str; int chuyển văn bản hợp lệ thành số nguyên. Phép nhân bên phải dấu = được tính trước khi tên ở bên trái được liên kết với kết quả.",
    "syntax": "so = int(input())\nprint(so * 2)",
    "simple": "print(3 * 2)",
    "example": "nhom = 3\nso_ban = nhom * 2\nprint(so_ban)",
    "lines": [
      "Dùng số nhóm mẫu bằng 3.",
      "Tính hai bản nhân với số nhóm.",
      "Hiển thị kết quả 6."
    ],
    "quiz": {
      "question": "Trong bài kiểm kê, bước nào thuộc xử lý?",
      "choices": [
        "Nhập số nhóm",
        "Nhân số nhóm với 2",
        "Hiển thị tổng"
      ],
      "answer": 1,
      "why": "Phép nhân biến dữ liệu đầu vào thành giá trị cần báo."
    },
    "fill": [
      "tong = nhom ___ 2",
      "*",
      "Dùng dấu sao để nhân."
    ],
    "bug": [
      "nhom = input()\nprint(nhom * 2)",
      "Nếu nhập 3 thì đoạn mã in 33 vì nó lặp chuỗi. Chuyển đầu vào bằng int trước khi nhân."
    ],
    "prediction": "6",
    "prompt": "Đọc số nhóm nguyên không âm trên một dòng. Mỗi nhóm có hai bản sách. In tổng số bản, chỉ in số.",
    "starter": "nhom = int(input())\n",
    "cases": [
      {
        "input": "3",
        "expected": "6"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "12",
        "expected": "24"
      }
    ],
    "hint": "Tách phép tính khỏi thao tác in.",
    "solution": "nhom = int(input())\ntong = nhom * 2\nprint(tong)",
    "explanation": "Dữ liệu vào trở thành số nguyên trước phép nhân. Lưu kết quả vào tên tong giúp quan sát bước xử lý rõ hơn.",
    "summary": "Viết hợp đồng đầu vào và đầu ra, sau đó kiểm tra dữ liệu thường gặp và dữ liệu biên.",
    "world": -1,
    "xp": 50,
    "study": {
      "context": "Bạn kiểm kê sách theo các nhóm hai bản và cần biết tổng số bản.",
      "prior": "Biết chạy một lệnh print và đọc kết quả trong Terminal.",
      "guided": "Nạp ví dụ, đổi 3 thành 0 và thử chế độ trực quan hóa để theo dõi tên so_ban.",
      "challenge": "Mỗi nhóm có 2 bản và kệ có thêm 1 bản mẫu. Viết lại thuật toán và dự đoán đầu ra khi nhập 0.",
      "comparison": "Số mẫu gán sẵn tiện khi làm thử. input cho phép cùng thuật toán chạy với nhiều dữ liệu.",
      "hints": [
        "Bắt đầu bằng cách hỏi: mỗi nhóm đóng góp bao nhiêu bản?",
        "Dữ liệu đã được int chuyển thành số. Dùng toán tử nhân trong bước xử lý.",
        "Đọc nhóm → nhân với 2 → in giá trị đã tính."
      ]
    }
  },
  {
    "id": "tep-thu-muc-terminal",
    "title": "Tệp mã, thư mục và Terminal",
    "goal": "Biết tệp .py nằm ở đâu và đọc lệnh chạy từ đúng thư mục.",
    "theory": "Tệp chứa dữ liệu; thư mục gom các tệp. Tên hello.py thường dùng cho mã Python. Terminal cho phép tương tác với shell bằng lệnh văn bản. Terminal trong PyQuest hiển thị đầu ra chương trình và không phải shell của máy bạn.",
    "mechanism": "Khi nhập lệnh chạy tệp bằng đường dẫn tương đối, vị trí tìm tệp phụ thuộc thư mục làm việc của tiến trình. Lời gọi print gửi văn bản tới đầu ra chuẩn. Terminal của ứng dụng diễn lại đầu ra do worker thu được.",
    "syntax": "py hello.py  # PowerShell trên Windows, nếu có launcher\npython3 hello.py  # macOS hoặc Linux",
    "simple": "print('hello.py')",
    "example": "ten_tep = 'hello.py'\nprint(ten_tep)\nprint('Đã chạy')",
    "lines": [
      "Lưu tên tệp dưới dạng văn bản.",
      "In tên đã lưu.",
      "In thông báo hoàn tất."
    ],
    "quiz": {
      "question": "Lệnh chạy hello.py tìm theo vị trí nào khi dùng đường dẫn tương đối?",
      "choices": [
        "Thư mục làm việc",
        "Luôn là Desktop",
        "Luôn là thư mục cài Python"
      ],
      "answer": 0,
      "why": "Đường dẫn tương đối được giải theo thư mục làm việc của tiến trình."
    },
    "fill": [
      "print(___)  # in tên đang lưu",
      "ten_tep",
      "Dùng tên biến thay vì đặt tên đó trong dấu nháy."
    ],
    "bug": [
      "print(hello.py)",
      "Nếu chỉ muốn in tên tệp, đặt hello.py trong dấu nháy. Dấu chấm trong biểu thức Python dùng cho truy cập thuộc tính."
    ],
    "prediction": "hello.py\nĐã chạy",
    "prompt": "Viết mã Python in Xin chào từ tệp! trên một dòng.",
    "starter": "# Đây là mã trong hello.py\n",
    "cases": [
      {
        "expected": "Xin chào từ tệp!"
      }
    ],
    "hint": "Chỉ viết nội dung tệp Python trong ô soạn thảo.",
    "solution": "print('Xin chào từ tệp!')",
    "explanation": "Mã chứa một lời gọi hàm. Lệnh shell chạy tệp là một thao tác riêng ngoài mã nguồn.",
    "summary": "Phân biệt tệp mã nguồn, thư mục làm việc, lệnh shell và đầu ra.",
    "world": -1,
    "xp": 50,
    "study": {
      "context": "Bạn muốn gửi chương trình lời chào cho bạn học và chạy lại vào ngày mai.",
      "prior": "Đã biết mã nguồn là gì; đã từng chạy ví dụ trong PyQuest.",
      "guided": "Chạy ví dụ. Sau đó đổi tên hiển thị thành bai-dau.py và quan sát đầu ra.",
      "challenge": "Tạo một thư mục có khoảng trắng trong tên, lưu hello.py ở đó và thử gọi bằng đường dẫn trong dấu nháy trên máy cá nhân.",
      "comparison": "VS Code quản lý tệp và soạn mã. Terminal chạy lệnh. Nút chạy trong PyQuest dùng worker và không truy cập tự do tệp trên máy.",
      "hints": [
        "Đầu ra cần một dòng văn bản.",
        "Dùng print và cặp dấu nháy khớp nhau.",
        "Truyền nguyên câu trong đề làm một đối số chuỗi."
      ]
    }
  },
  {
    "id": "chay-python-tren-may",
    "title": "Cài Python và chạy bài đầu trong VS Code",
    "goal": "Kiểm tra trình thông dịch, chọn đúng Python trong VS Code và chạy tệp .py.",
    "theory": "Cài Python 3 từ nguồn chính thức và cài VS Code cùng extension Python của Microsoft khi học trên máy. Mở một thư mục trong VS Code, tạo hello.py và dùng Python: Select Interpreter để chọn trình thông dịch đã cài.",
    "mechanism": "Trong PyQuest, Pyodide chạy CPython biên dịch sang WebAssembly trong Web Worker. Trên máy, VS Code gọi trình thông dịch đã chọn. Chương trình nhỏ thường cho cùng kết quả, nhưng quyền truy cập tệp và khả năng dùng thư viện phụ thuộc môi trường.",
    "syntax": "py --version  # Windows nếu có launcher; hoặc python --version\npython3 --version  # macOS hoặc Linux",
    "simple": "print('Python sẵn sàng')",
    "example": "thong_bao = 'Python sẵn sàng'\nprint(thong_bao)",
    "lines": [
      "Đặt văn bản vào tên thong_bao.",
      "In giá trị được liên kết với tên đó."
    ],
    "quiz": {
      "question": "Nếu VS Code chạy sai phiên bản Python, nên kiểm tra gì trước?",
      "choices": [
        "Python: Select Interpreter và lệnh kiểm tra phiên bản",
        "Đổi tên .py thành .txt",
        "Xóa tất cả mã"
      ],
      "answer": 0,
      "why": "Trình thông dịch được chọn quyết định phiên bản và môi trường chạy tệp."
    },
    "fill": [
      "___(thong_bao)",
      "print",
      "Dùng cùng lời gọi trên trình duyệt và máy cá nhân."
    ],
    "bug": [
      "python3 hello.py",
      "Đây là lệnh shell. Nhập vào Terminal trên máy, không dán vào tệp Python."
    ],
    "prediction": "Python sẵn sàng",
    "prompt": "In Python sẵn sàng trên một dòng để có đầu ra đối chiếu với bản chạy local.",
    "starter": "# Dùng cùng mã trong PyQuest và hello.py\n",
    "cases": [
      {
        "expected": "Python sẵn sàng"
      }
    ],
    "hint": "Bài nộp chạy trong trình duyệt. Thử local là một bước tự kiểm tra.",
    "solution": "print('Python sẵn sàng')",
    "explanation": "Lệnh print có cùng hành vi cơ bản trong hai môi trường, vì đều thực thi Python 3.",
    "summary": "Kiểm tra phiên bản và chọn đúng trình thông dịch trước khi chẩn đoán lỗi môi trường.",
    "world": -1,
    "xp": 50,
    "study": {
      "context": "Bạn đã chạy mã trên PyQuest và muốn thực hiện cùng bài tập trên máy của mình.",
      "prior": "Biết phân biệt tệp mã, thư mục và lệnh terminal. Có thể tiếp tục trong trình duyệt nếu chưa cài phần mềm.",
      "guided": "Chạy ví dụ ở đây. Trên máy, kiểm tra phiên bản, mở thư mục trong VS Code, lưu hello.py và chạy py hello.py trên Windows hoặc python3 hello.py trên macOS/Linux.",
      "challenge": "Thử mở terminal ở thư mục khác và đọc thông báo khi tệp không được tìm thấy. Mở lại terminal đúng thư mục và chạy lại.",
      "comparison": "Trình duyệt tiện luyện cú pháp. Môi trường local cần thiết khi dùng công cụ hệ điều hành, gói phụ thuộc riêng hoặc dự án nhiều tệp.",
      "hints": [
        "Đối chiếu đúng nội dung cần in.",
        "Dùng print với chuỗi Unicode trong dấu nháy.",
        "In một dòng duy nhất rồi so với terminal trên máy nếu đang cài local."
      ]
    }
  }
];