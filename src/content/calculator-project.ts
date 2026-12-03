import type {Task} from "../types/quest";

export const calculatorProject: Task & {goal:string} = {
  title:"Máy tính đơn giản",
  goal:"Phân tích yêu cầu, tách phần tính toán khỏi nhập xuất và kiểm tra trường hợp chia cho 0.",
  prompt:"Đọc hai số nguyên a, b và ký hiệu phép toán trên ba dòng. Hỗ trợ +, -, *, /. Phép / dùng số thực, ví dụ 8 / 4 in 2.0. Nếu chia cho 0, in Không thể chia cho 0. Nếu ký hiệu không được hỗ trợ, in Phép toán không hợp lệ.",
  starter:"def tinh(a, b, phep):\n    pass\n\na = int(input())\nb = int(input())\nphep = input().strip()\nprint(tinh(a, b, phep))",
  cases:[
    {input:"3\n4\n+",expected:"7"},{input:"3\n4\n-",expected:"-1"},
    {input:"-3\n4\n*",expected:"-12"},{input:"7\n2\n/",expected:"3.5"},
    {input:"8\n4\n/",expected:"2.0"},{input:"2\n0\n/",expected:"Không thể chia cho 0"},
    {input:"2\n4\n^",expected:"Phép toán không hợp lệ"},
  ],
  hint:"Trong hàm tinh, chọn phép toán với if. Với phép chia, kiểm tra b == 0 trước khi dùng a / b.",
  solution:"def tinh(a, b, phep):\n    if phep == '+':\n        return a + b\n    if phep == '-':\n        return a - b\n    if phep == '*':\n        return a * b\n    if phep == '/':\n        if b == 0:\n            return 'Không thể chia cho 0'\n        return a / b\n    return 'Phép toán không hợp lệ'\n\na = int(input())\nb = int(input())\nphep = input().strip()\nprint(tinh(a, b, phep))",
  xp:500,
};