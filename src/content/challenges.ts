import type { Task } from "../types/quest";
import { controlAssessment } from "./control-assessment";
import { foundationAssessment } from "./foundation-assessment";
import { advancedGames } from "./advanced-games";
import { calculatorProject } from "./calculator-project";
import { projects } from "./projects";
export const challenges: Record<string, Task & {goal:string}> = {
  ...projects,
  "project-calculator":calculatorProject,
  ...advancedGames,
  "world-1-assessment":foundationAssessment,
  "world-2-assessment":controlAssessment,
  boss:{title:"Vệ binh Hổ phách",goal:"Kết hợp rẽ nhánh và phép chia lấy dư.",prompt:"Đọc n. In Mở nếu n là số dương và chia hết cho 3, ngược lại in Khóa.",starter:"n = int(input())\n",cases:[{input:"9",expected:"Mở"},{input:"0",expected:"Khóa"},{input:"7",expected:"Khóa"},{input:"-3",expected:"Khóa"}],hint:"Kết hợp n > 0 và n % 3 == 0.",solution:"n = int(input())\nprint('Mở' if n > 0 and n % 3 == 0 else 'Khóa')",xp:200},
  "project-expenses":{title:"Sổ chi tiêu",goal:"Xây công cụ xử lý nhiều giao dịch và kiểm tra số dư.",prompt:"Đọc ngân sách và số giao dịch trên hai dòng. Đọc từng khoản chi, trừ vào ngân sách rồi in số dư. Dòng tiếp theo in Vượt nếu số dư âm, hoặc Hợp lệ.",starter:"ngan_sach = int(input())\nso_giao_dich = int(input())\n",cases:[{input:"100\n2\n30\n40",expected:"30\nHợp lệ"},{input:"20\n2\n10\n15",expected:"-5\nVượt"},{input:"0\n0",expected:"0\nHợp lệ"}],hint:"Duyệt range(so_giao_dich) với một input mỗi lượt.",solution:"so_du = int(input())\nn = int(input())\nfor _ in range(n):\n    so_du -= int(input())\nprint(so_du)\nprint('Vượt' if so_du < 0 else 'Hợp lệ')",xp:500},
  battle:{title:"Code Battle",goal:"Dùng phép tính và max để giới hạn máu của quái vật.",prompt:"Đọc máu và sát thương. In máu còn lại, tối thiểu là 0.",starter:"mau = int(input())\nsat_thuong = int(input())\n",cases:[{input:"15\n4",expected:"11"},{input:"10\n20",expected:"0"},{input:"10\n10",expected:"0"}],hint:"max(0, ...) kẹp giá trị ở cận dưới.",solution:"mau = int(input())\nsat_thuong = int(input())\nprint(max(0, mau - sat_thuong))",xp:50},
  hunter:{title:"Bug Hunter",goal:"Nhận ra lỗi cộng chuỗi và số.",prompt:"Sửa lỗi để chương trình in số nhập vào cộng 1.",starter:"n = input()\nprint(n + 1)",cases:[{input:"3",expected:"4"},{input:"-8",expected:"-7"}],hint:"Đổi kiểu của n trước khi cộng.",solution:"n = int(input())\nprint(n + 1)",xp:50},
  dungeon:{title:"Loop Dungeon",goal:"Giữ và cập nhật trạng thái qua từng bước.",prompt:"Quái đuổi sau lưng. Đọc số ô n, in các vị trí từ 1 đến n rồi in Thoát.",starter:"n = int(input())\nvi_tri = 0\n",cases:[{input:"3",expected:"1\n2\n3\nThoát"},{input:"0",expected:"Thoát"},{input:"1",expected:"1\nThoát"}],hint:"Tăng vị trí trước khi in trong while.",solution:"n = int(input())\nvi_tri = 0\nwhile vi_tri < n:\n    vi_tri += 1\n    print(vi_tri)\nprint('Thoát')",xp:50},
  arena:{title:"Algorithm Arena",goal:"Tự cài đặt tìm kiếm tuyến tính.",prompt:"Đọc một dòng số nguyên cách nhau bởi khoảng trắng và số cần tìm trên dòng sau. In chỉ số xuất hiện đầu tiên, hoặc -1.",starter:"day = list(map(int, input().split()))\nmuc_tieu = int(input())\n",cases:[{input:"5 2 9 2\n2",expected:"1"},{input:"4 4\n1",expected:"-1"},{input:"9 1\n9",expected:"0"}],hint:"enumerate trả về chỉ số và giá trị. Dừng khi tìm thấy.",solution:"day = list(map(int, input().split()))\nmuc_tieu = int(input())\nvi_tri = -1\nfor i, so in enumerate(day):\n    if so == muc_tieu:\n        vi_tri = i\n        break\nprint(vi_tri)",xp:75},
  robot:{title:"Robot Mission",goal:"Xử lý một chuỗi lệnh theo thứ tự.",prompt:"Robot bắt đầu ở (0, 0). Đọc chuỗi lệnh gồm N, S, E, W để di chuyển lên, xuống, phải, trái một ô mỗi lệnh. In x và y cách nhau một dấu cách.",starter:"lenh = input()\nx, y = 0, 0\n",cases:[{input:"NNE",expected:"1 2"},{input:"SWNE",expected:"0 0"},{input:"WW",expected:"-2 0"}],hint:"Dùng for để duyệt chuỗi và if/elif để cập nhật tọa độ.",solution:"x, y = 0, 0\nfor c in input():\n    if c == 'N': y += 1\n    elif c == 'S': y -= 1\n    elif c == 'E': x += 1\n    elif c == 'W': x -= 1\nprint(x, y)",xp:50},
};
export function daily(date = new Date()): Task {
  const target = 2 + date.getDate() % 8;
  return {title:"Kho đá mỗi ngày",prompt:"Đọc số đá và in số nhóm đủ " + target + " viên.",starter:"da = int(input())\n",cases:[{input:String(target*3+1),expected:"3"},{input:String(target-1),expected:"0"},{input:String(target*5),expected:"5"}],hint:"Dùng phép chia lấy phần nguyên.",solution:"print(int(input()) // " + target + ")",xp:75};
}