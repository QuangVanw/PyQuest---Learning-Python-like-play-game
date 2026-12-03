import {moreDebugLabs} from "./debug-more";
import type {Task} from "../types/quest";

export type LabTask=Task & {focus:string;prevent:string;hints:[string,string,string];lessonId:string};
export const debugLabs: Record<string,LabTask> = {
  ...moreDebugLabs,
  "debug-syntax":{
    title:"SyntaxError · Dấu nháy chưa đóng",focus:"Dấu nháy mở và đóng phải khớp.",
    prompt:"Chạy mã ban đầu để đọc lỗi. Sửa để chương trình in Chào bạn trên một dòng.",
    starter:"print('Chào bạn)\n",cases:[{expected:"Chào bạn"}],
    hint:"Đọc dòng cuối traceback rồi nhìn điểm bắt đầu của chuỗi.",
    hints:["Python chưa chạy được lệnh print. Tìm chỗ câu lệnh chưa hoàn chỉnh.","Chuỗi bắt đầu bằng dấu nháy đơn.","Đóng chuỗi ngay trước dấu ngoặc đóng."],
    solution:"print('Chào bạn')",prevent:"Khi thấy lỗi cú pháp, đọc cả dòng được đánh dấu lẫn dòng ngay trước nó. Dấu chỉ vị trí có thể xuất hiện sau chỗ thiếu ký tự.",lessonId:"xin-chao",xp:25,
  },
  "debug-name":{
    title:"NameError · Tên chưa được gán",focus:"Mỗi tên đọc ra phải được liên kết trước khi dùng.",
    prompt:"Đọc số sách và số bạn trên hai dòng, sau đó in số sách mỗi bạn nhận. Số bạn dương.",
    starter:"sach = int(input())\nban = int(input())\nprint(sach // nguoi)\n",
    cases:[{input:"8\n2",expected:"4"},{input:"2\n7",expected:"0"},{input:"0\n3",expected:"0"}],
    hint:"Đối chiếu tên ở lời gọi print với những tên đã được gán.",
    hints:["Kiểm tra các tên trong biểu thức gây lỗi.","Đã gán ban trên dòng 2. Chưa có phép gán cho nguoi.","Dùng tên ở dòng 2 làm mẫu số."],
    solution:"sach = int(input())\nban = int(input())\nprint(sach // ban)",prevent:"Dùng tên nhất quán. Với lỗi tên, hỏi Python tìm thấy tên đó ở phạm vi nào và tên đã được tạo vào lúc nào.",lessonId:"bien",xp:25,
  },
  "debug-type":{
    title:"TypeError · Cộng chuỗi với số",focus:"Kiểm tra kiểu trước khi tính.",
    prompt:"Đọc số nguyên n và in n cộng 1. Sửa đoạn mã đang cộng chuỗi với int.",
    starter:"n = input()\nprint(n + 1)\n",cases:[{input:"3",expected:"4"},{input:"-1",expected:"0"},{input:"0",expected:"1"}],
    hint:"input trả chuỗi, dù người dùng gõ chữ số.",
    hints:["Xác định kiểu của hai toán hạng.","Dùng int để chuyển văn bản số nguyên về số.","Đọc chuỗi, chuyển sang int rồi cộng 1."],
    solution:"n = int(input())\nprint(n + 1)",prevent:"Đặt việc chuyển đổi ở biên nhập liệu để phép tính bên trong dùng kiểu đã xác định.",lessonId:"ep-kieu",xp:25,
  },
  "debug-index":{
    title:"IndexError · Vượt biên danh sách",focus:"Xác định chỉ số hợp lệ từ độ dài dữ liệu.",
    prompt:"Đọc một dòng số nguyên. In phần tử cuối hoặc Rỗng nếu không có phần tử.",
    starter:"day = list(map(int, input().split()))\nprint(day[len(day)])\n",
    cases:[{input:"4 7",expected:"7"},{input:"-3",expected:"-3"},{input:"\n",expected:"Rỗng"}],
    hint:"Chỉ số không âm cuối cùng là len(day) - 1 khi dãy có phần tử.",
    hints:["Thử một dãy có đúng một phần tử và một dãy rỗng.","Nếu có phần tử, dùng chỉ số -1 để đọc phần tử cuối.","Kiểm tra if day trước khi đọc day[-1], in Rỗng ở nhánh còn lại."],
    solution:"day = list(map(int, input().split()))\nprint(day[-1] if day else 'Rỗng')",prevent:"Kiểm tra đầu vào rỗng riêng. Lát cắt và truy cập một chỉ số có quy tắc biên khác nhau.",lessonId:"danh-sach-chi-so",xp:25,
  },
  "debug-loop":{
    title:"Vòng lặp vô hạn · Bộ đếm đứng yên",focus:"Mỗi lượt phải làm trạng thái tiến về điều kiện dừng.",
    prompt:"Đọc n không âm. In n, n-1, …, 1 rồi in Xong trên dòng cuối. Chương trình hiện không giảm n khi n dương.",
    starter:"n = int(input())\nwhile n > 0:\n    print(n)\nprint('Xong')\n",
    cases:[{input:"3",expected:"3\n2\n1\nXong"},{input:"0",expected:"Xong"},{input:"1",expected:"1\nXong"}],
    hint:"Đặt câu hỏi n thay đổi thế nào sau mỗi lượt.",
    hints:["Theo dõi n qua hai lượt liên tiếp.","Dùng phép gán giảm n một đơn vị ở thân while.","In n, giảm n, quay lại kiểm tra. In Xong bên ngoài vòng."],
    solution:"n = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1\nprint('Xong')",prevent:"Xác định trạng thái phải tiến về điểm dừng. Nếu không dừng, dùng nút Dừng hoặc đợi worker báo hết thời gian.",lessonId:"while",xp:25,
  },
};

export const problemTask:LabTask = {
  title:"Chia sách vào thùng",
  focus:"Phân tích hợp đồng, lập pseudocode và kiểm tra biên.",
  prompt:"Đọc số sách không âm và sức chứa dương trên hai dòng. In số thùng đầy và số sách còn lại trên cùng một dòng, cách nhau bằng khoảng trắng.",
  starter:"sach = int(input())\nsuc_chua = int(input())\n",
  cases:[{input:"14\n5",expected:"2 4"},{input:"10\n5",expected:"2 0"},{input:"0\n5",expected:"0 0"},{input:"3\n5",expected:"0 3"}],
  hint:"Mỗi thùng đầy chứa cùng một số sách.",
  hints:["Tự nhóm 14 sách thành các cụm 5 và đếm phần lẻ.","Dùng // để lấy thương, % để lấy dư.","Đọc hai số → tính thương và dư → in hai số trên cùng một dòng."],
  solution:"sach = int(input())\nsuc_chua = int(input())\nprint(sach // suc_chua, sach % suc_chua)",
  prevent:"Kiểm tra bất biến: thùng đầy × sức chứa + sách lẻ = số sách. Có thể dùng divmod để lấy cả hai giá trị một lần.",
  lessonId:"toan-tu",xp:30,
};