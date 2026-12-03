import type {Lesson} from "../types/quest";

export const controlLessons: Lesson[] = [
  {
    id:"break", world:1, difficulty:"Medium", title:"Thoát vòng lặp bằng break",
    goal:"Dừng duyệt ngay khi gặp dấu kết thúc và giải thích lệnh nào vẫn chạy sau vòng lặp.",
    theory:"break kết thúc vòng for hoặc while đang chứa nó gần nhất. Hãy dùng khi công việc đã xong trước điểm kết thúc tự nhiên, chẳng hạn gặp bản ghi đánh dấu cuối danh sách.",
    mechanism:"Khi điều kiện if đúng, break chuyển luồng thực thi tới lệnh ngay sau vòng lặp. Lệnh còn lại trong thân vòng không chạy ở lượt đó. Với hai vòng lồng nhau, break bên trong chỉ thoát vòng trong.",
    syntax:"for gia_tri in day:\n    if gia_tri == moc_dung:\n        break",
    simple:"for i in range(4):\n    if i == 2:\n        break\n    print(i)",
    example:"tong = 0\nfor gia_tri in [5, 3, -1, 99]:\n    if gia_tri < 0:\n        break\n    tong += gia_tri\nprint(tong)",
    lines:["Bắt đầu tổng ở 0.","Đọc lần lượt từng bản ghi.","Kiểm tra cờ kết thúc âm.","Thoát trước khi cộng cờ kết thúc.","Cộng các bản ghi đã đọc trước cờ.","In tổng sau khi vòng lặp kết thúc."],
    quiz:{question:"Một break trong vòng lặp trong sẽ thoát bao nhiêu vòng?",choices:["Một vòng","Hai vòng","Tất cả vòng lặp trong hàm"],answer:0,why:"break thoát vòng lặp chứa nó gần nhất."},
    fill:["if gia_tri < 0:\n    ___","break","Dùng lệnh kết thúc vòng lặp hiện tại."],
    bug:["for so in [5, -1, 3]:\n    print(so)\n    if so < 0:\n        break","Đưa kiểm tra và break lên trước print để không in giá trị đánh dấu."],
    prediction:"8",
    prompt:"Đọc một dòng chứa các số nguyên cách nhau bằng khoảng trắng. In tổng các số xuất hiện trước số âm đầu tiên. Nếu dòng trống hoặc số đầu tiên âm, in 0.",
    starter:"day = map(int, input().split())\ntong = 0\n",
    cases:[{input:"5 3 -1 99",expected:"8"},{input:"-1 4",expected:"0"},{input:"2 0 4",expected:"6"},{input:"\n",expected:"0"}],
    hint:"Trong vòng for, kiểm tra số âm trước khi cộng. Sau vòng lặp mới in tổng.",
    solution:"day = map(int, input().split())\ntong = 0\nfor so in day:\n    if so < 0:\n        break\n    tong += so\nprint(tong)",
    explanation:"map cung cấp từng số khi for cần. Sau khi thấy số âm, vòng lặp dừng, nên số đó và mọi số phía sau không tham gia tổng.",
    summary:"Dùng break khi phần còn lại không cần đọc. Dùng continue khi chỉ muốn bỏ bản ghi hiện tại và vẫn xử lý các bản ghi phía sau.",
    xp:50
  },
  {
    id:"continue", world:1, difficulty:"Medium", title:"Bỏ lượt với continue",
    goal:"Bỏ qua bản ghi không hợp lệ và tiếp tục duyệt dữ liệu.",
    theory:"continue kết thúc lượt đang chạy và chuyển tới lần kiểm tra vòng tiếp theo. Với for, Python xin phần tử kế tiếp. Với while, Python kiểm tra lại điều kiện.",
    mechanism:"Các câu lệnh dưới continue trong lượt hiện tại không được thực hiện. Nếu biến điều kiện của while chỉ thay đổi sau continue, vòng lặp có thể đứng mãi ở cùng trạng thái.",
    syntax:"for gia_tri in day:\n    if bo_qua:\n        continue\n    xu_ly(gia_tri)",
    simple:"for i in range(3):\n    if i == 1:\n        continue\n    print(i)",
    example:"tong = 0\nfor sl in [2, -4, 3]:\n    if sl < 0:\n        continue\n    tong += sl\nprint(tong)",
    lines:["Bắt đầu tổng ở 0.","Đọc từng số lượng.","Phát hiện bản ghi âm.","Bỏ qua bản ghi âm rồi đọc tiếp.","Cộng bản ghi hợp lệ.","In tổng sau khi duyệt hết."],
    quiz:{question:"Nếu continue chạy giữa lượt, các lệnh sau nó trong lượt đó thế nào?",choices:["Vẫn chạy một lần","Bị bỏ qua","Chạy sau lượt kế tiếp"],answer:1,why:"continue chuyển luồng tới đầu lượt kế tiếp."},
    fill:["if sl < 0:\n    ___","continue","Dùng lệnh bỏ qua lượt hiện tại."],
    bug:["i = 0\nwhile i < 3:\n    if i == 0:\n        continue\n    i += 1","Cập nhật bộ đếm trước khi continue, hoặc dùng for nếu đã biết dãy giá trị cần duyệt."],
    prediction:"5",
    prompt:"Đọc một dòng gồm các số nguyên cách nhau bằng khoảng trắng. Bỏ các số âm, in tổng và số lượng các bản ghi còn lại, cách nhau một khoảng trắng. Số 0 là bản ghi hợp lệ.",
    starter:"tong = 0\ndem = 0\n",
    cases:[{input:"2 -4 3",expected:"5 2"},{input:"-1 -2",expected:"0 0"},{input:"0 0 -3",expected:"0 2"},{input:"\n",expected:"0 0"}],
    hint:"Kiểm tra số âm trước cả hai phép cộng. Tăng dem khi gặp giá trị không âm.",
    solution:"tong = 0\ndem = 0\nfor so in map(int, input().split()):\n    if so < 0:\n        continue\n    tong += so\n    dem += 1\nprint(tong, dem)",
    explanation:"Điều kiện so < 0 chỉ loại số âm. Khi gặp 0, tổng giữ nguyên nhưng số lượng tăng một.",
    summary:"Dùng continue để giảm thụt lề khi có nhiều điều kiện bỏ qua. Một if bao quanh lệnh xử lý cũng rõ ràng khi chỉ có một kiểm tra đơn giản.",
    xp:50
  }
];