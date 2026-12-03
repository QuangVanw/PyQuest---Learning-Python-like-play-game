import type {Task} from "../types/quest";

export const advancedGames: Record<string,Task & {goal:string}> = {
  "memory-lab":{
    title:"Memory Lab",
    goal:"Quan sát ảnh hưởng của phép gán tham chiếu và việc sao chép danh sách phẳng.",
    prompt:"Đọc một dòng gồm các số nguyên cách nhau bởi khoảng trắng (có thể rỗng), rồi đọc một số nguyên k. Tạo hai tên cùng trỏ vào danh sách gốc và một bản sao độc lập trước khi thêm k qua tên tham chiếu. In danh sách gốc sau khi cập nhật và bản sao trên hai dòng, dùng định dạng list của Python.",
    starter:"goc = list(map(int, input().split()))\nk = int(input())\n",
    cases:[{input:"1 2\n3",expected:"[1, 2, 3]\n[1, 2]"},{input:"\n0",expected:"[0]\n[]"},{input:"-3 -3\n-3",expected:"[-3, -3, -3]\n[-3, -3]"}],
    hint:"tham_chieu = goc dùng cùng đối tượng. goc.copy() tạo danh sách khác; sao chép trước khi append.",
    solution:"goc = list(map(int, input().split()))\nk = int(input())\ntham_chieu = goc\nban_sao = goc.copy()\ntham_chieu.append(k)\nprint(goc)\nprint(ban_sao)",
    xp:75,
  },
  "oop-adventure":{
    title:"OOP Adventure",
    goal:"Giữ trạng thái máu độc lập trên hai đối tượng thuộc cùng một lớp.",
    prompt:"Đọc máu ban đầu của hai nhân vật và sát thương trên ba dòng. Mọi số đều không âm. Định nghĩa lớp NhanVat với thuộc tính mau và phương thức nhan_don. Chỉ nhân vật đầu nhận sát thương, máu tối thiểu là 0. In máu của hai nhân vật theo thứ tự, cách nhau một khoảng trắng.",
    starter:"class NhanVat:\n    def __init__(self, mau):\n        self.mau = mau\n\n    def nhan_don(self, sat_thuong):\n        pass\n\nmau_a = int(input())\nmau_b = int(input())\nsat_thuong = int(input())\n",
    cases:[{input:"12\n12\n4",expected:"8 12"},{input:"2\n5\n99",expected:"0 5"},{input:"0\n0\n0",expected:"0 0"}],
    hint:"Tạo hai đối tượng bằng hai lần gọi NhanVat. Trong phương thức, chỉ gán self.mau rồi gọi nhan_don trên đối tượng đầu.",
    solution:"class NhanVat:\n    def __init__(self, mau):\n        self.mau = mau\n\n    def nhan_don(self, sat_thuong):\n        self.mau = max(0, self.mau - sat_thuong)\n\na = NhanVat(int(input()))\nb = NhanVat(int(input()))\na.nhan_don(int(input()))\nprint(a.mau, b.mau)",
    xp:75,
  },
};