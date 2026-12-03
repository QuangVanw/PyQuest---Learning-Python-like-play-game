import type {Task} from "../types/quest";
export const projects: Record<string,Task & {goal:string}> = {
  "project-students":{
    title:"Báo cáo điểm học viên",
    goal:"Dùng từ điển để tổng hợp điểm và tra cứu hồ sơ theo tên.",
    prompt:"Đọc số lượt chấm. Mỗi lượt gồm tên học viên (một từ) và điểm nguyên trên một dòng. Cộng dồn điểm theo tên. Đọc tên cần tra cứu trên dòng cuối và in tổng điểm hoặc 0 nếu chưa có lượt chấm.",
    starter:"luot = int(input())\ndiem = {}\n",
    cases:[{input:"3\nAn 8\nBinh 7\nAn 9\nAn",expected:"17"},{input:"2\nLinh 9\nHa 7\nAn",expected:"0"},{input:"0\nMai",expected:"0"}],
    hint:"dict.get(ten, 0) cho phép cộng điểm ngay cả ở lượt đầu.",
    solution:"diem = {}\nfor _ in range(int(input())):\n    ten, moi = input().split()\n    diem[ten] = diem.get(ten, 0) + int(moi)\nprint(diem.get(input(), 0))",
    xp:500,
  },
  "project-library":{
    title:"Quản lý mượn sách",
    goal:"Xử lý giao dịch và giữ số lượng sách luôn không âm.",
    prompt:"Đọc số sách và số giao dịch trên hai dòng. Mỗi giao dịch là MUON hoặc TRA. Với MUON khi còn sách, giảm kho và in OK. Khi kho bằng 0, in HET. Với TRA, tăng kho và in OK. Cuối cùng in số sách còn lại.",
    starter:"kho = int(input())\nluot = int(input())\n",
    cases:[{input:"1\n4\nMUON\nMUON\nTRA\nMUON",expected:"OK\nHET\nOK\nOK\n0"},{input:"0\n2\nMUON\nTRA",expected:"HET\nOK\n1"},{input:"3\n0",expected:"3"}],
    hint:"Kiểm tra trường hợp MUON khi kho bằng 0 trước khi cập nhật kho.",
    solution:"kho = int(input())\nfor _ in range(int(input())):\n    giao_dich = input()\n    if giao_dich == 'MUON' and kho == 0:\n        print('HET')\n    else:\n        kho += 1 if giao_dich == 'TRA' else -1\n        print('OK')\nprint(kho)",
    xp:500,
  },
};