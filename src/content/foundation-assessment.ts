import type {Task} from "../types/quest";

export const foundationAssessment: Task & {goal:string} = {
  title:"Kiểm tra cuối chương: Đóng kiện và tính phí",
  goal:"Kết hợp nhập liệu, phép chia nguyên, phần dư, phép nhân và định dạng báo cáo.",
  prompt:"Đọc số món không âm, sức chứa mỗi kiện dương và phí mỗi kiện không âm trên ba dòng. In hai số kiện đầy và món lẻ trên dòng đầu. Món lẻ chiếm thêm một kiện nếu có. In Phí: X ở dòng hai, với X là tổng phí nguyên.",
  starter:"mon = int(input())\nsuc_chua = int(input())\nphi = int(input())\n",
  cases:[
    {input:"23\n5\n12",expected:"4 3\nPhí: 60"},
    {input:"10\n5\n12",expected:"2 0\nPhí: 24"},
    {input:"0\n5\n12",expected:"0 0\nPhí: 0"},
    {input:"1\n5\n0",expected:"0 1\nPhí: 0"},
  ],
  hint:"Tính số kiện đầy và số dư trước. int(le > 0) cho biết có cần thêm kiện không.",
  solution:"mon = int(input())\nsuc_chua = int(input())\nphi = int(input())\nkien, le = divmod(mon, suc_chua)\nprint(kien, le)\nprint(f'Phí: {(kien + int(le > 0)) * phi}')",
  xp:100,
};