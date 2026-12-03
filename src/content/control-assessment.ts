import type { Task } from "../types/quest";

export const controlAssessment: Task & {goal:string} = {
  title:"Kiểm tra cuối chương: Trạm kiểm hàng",
  goal:"Kết hợp vòng lặp lồng nhau, bộ đếm, tổng tích lũy và quy tắc dừng theo lô.",
  prompt:"Đọc số lô không âm. Mỗi lô gồm một dòng các số nguyên cách nhau bằng khoảng trắng, có thể rỗng. Trong mỗi lô, bỏ qua số âm, cộng mọi số dương cho đến số 0 đầu tiên rồi bỏ phần còn lại của lô. Số 0 đánh dấu lô đóng; lô không có 0 vẫn đóng góp tổng nhưng được xem là còn mở. In Tổng: X và Lô mở: Y trên hai dòng.",
  starter:"so_lo = int(input())\ntong = 0\nlo_mo = 0\n",
  cases:[
    {input:"3\n1 -2 4 0 10\n-2 8\n0",expected:"Tổng: 13\nLô mở: 1"},
    {input:"0",expected:"Tổng: 0\nLô mở: 0"},
    {input:"2\n\n-3 -2 5",expected:"Tổng: 5\nLô mở: 2"},
    {input:"2\n0 3\n2 0 5",expected:"Tổng: 2\nLô mở: 0"},
  ],
  hint:"Vòng ngoài đọc từng dòng. Trong vòng trong, dùng break khi gặp 0, continue khi gặp số âm và else để đếm các lô không gặp break.",
  solution:"so_lo = int(input())\ntong = lo_mo = 0\nfor _ in range(so_lo):\n    for so in map(int, input().split()):\n        if so == 0:\n            break\n        if so < 0:\n            continue\n        tong += so\n    else:\n        lo_mo += 1\nprint(f'Tổng: {tong}')\nprint(f'Lô mở: {lo_mo}')",
  xp:100,
};