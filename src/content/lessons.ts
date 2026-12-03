import { introLessons } from "./world-00";
import type { Lesson } from "../types/quest";

import { dataStructureLessons } from "./world-03";
import { advancedControlLessons } from "./world-02-advanced";
import { controlLessons } from "./world-02";
import { foundationLessons } from "./world-01";
export const lessons: Lesson[] = [
...introLessons,
{
id:"xin-chao",simple:"print(\"Xin chào\")",world:0,title:"Xin chào, Python!",goal:"Dùng print để gửi thông tin ra màn hình.",
theory:"Một chương trình là một chuỗi chỉ dẫn. Hàm print có sẵn trong Python và ghi các giá trị ra đầu ra chuẩn. Văn bản phải nằm trong cặp dấu nháy khớp nhau. Mỗi lần gọi print mặc định kết thúc bằng một ký tự xuống dòng.",
mechanism:"Python đọc lời gọi từ trái qua phải, tra cứu tên print, tạo chuỗi từ phần giữa dấu nháy rồi truyền chuỗi làm đối số cho hàm.",
syntax:'print("văn bản")',example:'print("PyQuest")\nprint("Cổng đã mở!")',lines:["In tên trò chơi thành dòng thứ nhất.","In thông báo thành dòng thứ hai."],
quiz:{question:"Dấu nháy xuất hiện thế nào khi in một chuỗi?",choices:["Không được in","Luôn in cả hai","Chỉ in dấu nháy đầu"],answer:0,why:"Dấu nháy phân định chuỗi trong mã."},
fill:["___(\"Xin chào\")","print","Dùng tên hàm có sẵn để in."],bug:['print("Hello)',"Thiếu dấu nháy kép trước ngoặc đóng."],prediction:"PyQuest\nCổng đã mở!",
prompt:'In đúng hai dòng: "Chào nhà thám hiểm!" và "Bắt đầu nhiệm vụ!".',starter:"# Viết hai lệnh print ở đây\n",cases:[{expected:"Chào nhà thám hiểm!\nBắt đầu nhiệm vụ!"}],hint:"Mỗi dòng đầu ra tương ứng với một lần gọi print.",solution:'print("Chào nhà thám hiểm!")\nprint("Bắt đầu nhiệm vụ!")',explanation:"Hai lời gọi chạy theo thứ tự và mỗi lời gọi kết thúc bằng một lần xuống dòng.",summary:"print nhận giá trị và ghi giá trị đó ra màn hình.",xp:50
},
{
id:"ghi-chu",simple:"# Bắt đầu chương trình\nprint(1)",world:0,title:"Ghi chú với dấu #",goal:"Phân biệt ghi chú và chuỗi ký tự.",
theory:"Dấu # bên ngoài chuỗi bắt đầu ghi chú kéo dài đến hết dòng. Ghi chú nên giải thích lý do của một quyết định trong mã. Bạn có thể tạm vô hiệu hóa một dòng bằng cách đặt # ở đầu dòng.",
mechanism:"Bộ phân tích từ vựng của Python bỏ qua phần ghi chú. Dấu # nằm giữa dấu nháy trở thành một phần của chuỗi.",
syntax:"# Lý do thực hiện dòng bên dưới",example:'# Cảnh báo khi đuốc sắp tắt\nprint("# Đuốc yếu")',lines:["Python bỏ qua dòng ghi chú.","In nguyên dấu # vì nó nằm trong chuỗi."],
quiz:{question:'print("#") in gì?',choices:["Dòng trống","#","Lỗi"],answer:1,why:"Dấu # nằm trong chuỗi."},
fill:["___ ghi chú đầu dòng","#","Một ký hiệu mở đầu ghi chú."],bug:["Đường hầm chưa mở\nprint(1)","Thêm # trước câu mô tả ở dòng đầu."],prediction:"# Đuốc yếu",
prompt:'Sửa chương trình để chỉ in "Đã lưu".',starter:'Lưu tiến độ nhân vật\nprint("Đã lưu")',cases:[{expected:"Đã lưu"}],hint:"Biến dòng mô tả thành ghi chú.",solution:'# Lưu tiến độ nhân vật\nprint("Đã lưu")',explanation:"Dòng ghi chú được bỏ qua, sau đó Python thực thi print.",summary:"Dùng # để giải thích mã từ vị trí đó đến hết dòng.",xp:50
},
{
id:"bien",simple:"x = 2\nprint(x)",world:0,title:"Biến và phép gán",goal:"Lưu và cập nhật một giá trị bằng tên.",
theory:"Tên biến có thể chứa chữ, số và dấu gạch dưới, nhưng không bắt đầu bằng số. Dấu = thực hiện phép gán. Gán lại cùng một tên giúp chương trình biểu diễn trạng thái thay đổi, chẳng hạn số vàng của người chơi.",
mechanism:"Python tính biểu thức bên phải trước rồi liên kết tên bên trái với đối tượng kết quả. Khi gán lại, tên trỏ tới đối tượng mới.",
syntax:"ten_bien = bieu_thuc",example:"vang = 10\nvang = vang + 5\nprint(vang)",lines:["Gán 10 cho vang.","Đọc giá trị cũ, cộng 5, gán lại.","In giá trị hiện tại."],
quiz:{question:"Sau x = 2 rồi x = x + 1, x bằng bao nhiêu?",choices:["2","3","1"],answer:1,why:"Vế phải sử dụng giá trị cũ là 2."},
fill:["vang ___ 10","=","Dùng toán tử gán."],bug:["2vang = 10","Tên không được bắt đầu bằng chữ số."],prediction:"15",
prompt:"Khởi tạo năng lượng bằng 20, cộng thêm 8 rồi in kết quả.",starter:"nang_luong = 20\n# Cập nhật năng lượng\n",cases:[{expected:"28"}],hint:"Dùng chính tên biến ở cả hai vế của phép gán.",solution:"nang_luong = 20\nnang_luong = nang_luong + 8\nprint(nang_luong)",explanation:"Sau khi tính 20 + 8, phép gán liên kết nang_luong với 28.",summary:"Phép gán luôn tính vế phải trước.",xp:50
},
{
id:"kieu-du-lieu",simple:"print(type(False).__name__)",world:0,title:"Nhận diện kiểu dữ liệu",goal:"Nhận diện int, float, str và bool bằng type.",
theory:"Kiểu mô tả các phép toán mà một giá trị hỗ trợ. int biểu diễn số nguyên, float biểu diễn số dấu phẩy động, str biểu diễn văn bản và bool biểu diễn True hoặc False. Dấu nháy có thể biến chữ số thành văn bản.",
mechanism:"Đối tượng mang kiểu của nó. Hàm type trả về đối tượng kiểu, thuộc tính __name__ cho tên ngắn của kiểu đó.",
syntax:"type(gia_tri).__name__",example:'print(type(7).__name__)\nprint(type("7").__name__)',lines:["7 được đọc là số nguyên.","Dấu nháy tạo chuỗi chứa ký tự 7."],
quiz:{question:"False thuộc kiểu nào?",choices:["int","str","bool"],answer:2,why:"True và False là hai giá trị bool."},
fill:["print(___(10).__name__)","type","Tên hàm trả về kiểu."],bug:["print(type(true))","Viết True với chữ T hoa."],prediction:"int\nstr",
prompt:"In tên kiểu của 2.5, True và chuỗi '42', mỗi kiểu trên một dòng.",starter:"gia_tri = 2.5\n",cases:[{expected:"float\nbool\nstr"}],hint:"Dùng type(...).__name__ cho từng giá trị.",solution:"print(type(2.5).__name__)\nprint(type(True).__name__)\nprint(type('42').__name__)",explanation:"Python phân biệt kiểu theo cách giá trị được tạo trong mã.",summary:"Kiểm tra kiểu để hiểu giá trị hỗ trợ những phép toán nào.",xp:50
},
{
id:"input",simple:"dong = input()",world:0,title:"Đọc dữ liệu với input",goal:"Đọc một dòng và dùng dòng đó trong lời chào.",
theory:"input đọc một dòng từ đầu vào chuẩn rồi trả về chuỗi. Trình thực hành cung cấp trước các dòng ở ô Dữ liệu đầu vào. Gọi input nhiều lần sẽ đọc lần lượt từng dòng. Nếu dữ liệu hết, Python báo EOFError.",
mechanism:"input loại bỏ dấu xuống dòng cuối. Nếu truyền lời nhắc vào input, Python ghi lời nhắc vào đầu ra trước khi đọc.",
syntax:"ten = input()",example:'ten = input()\nprint("Chào", ten)',lines:["Lấy dòng đầu tiên làm tên.","print ghép lời chào và tên bằng khoảng trắng."],
quiz:{question:"input trả về gì khi người dùng nhập 12?",choices:["Số nguyên 12","Chuỗi '12'","Số thực 12.0"],answer:1,why:"input luôn trả về chuỗi."},
fill:["ten = ___()","input","Hàm đọc một dòng."],bug:["ten = input\nprint(ten)","Thêm () để gọi hàm."],prediction:"Chào Linh",
prompt:"Đọc tên và in lời chào theo dạng Chào Linh. Khi chạy thử hãy nhập Linh.",starter:"ten = input()\n",cases:[{input:"Linh",expected:"Chào Linh"},{input:"An Nhiên",expected:"Chào An Nhiên"},{input:"Minh",expected:"Chào Minh"}],hint:"print có thể nhận nhiều đối số phân tách bằng dấu phẩy.",solution:'ten = input()\nprint("Chào", ten)',explanation:"Dùng giá trị nhập làm đối số thứ hai, nên lời chào thay đổi theo tên.",summary:"input đọc một dòng văn bản và không tự đổi kiểu.",xp:50
},
{
id:"ep-kieu",simple:"print(int(\"4\") + 3)",world:0,title:"Ép kiểu khi đọc số",goal:"Chuyển văn bản thành số để tính toán.",
theory:"int chuyển chuỗi biểu diễn số nguyên thành số nguyên, float chuyển chuỗi số thập phân thành số thực, còn str tạo văn bản từ giá trị. Chuỗi '2.5' không hợp lệ với int. Kiểm tra định dạng đầu vào khi chương trình yêu cầu dữ liệu số.",
mechanism:"Python gọi hàm bên trong trước. Với int(input()), input trả chuỗi rồi int phân tích chuỗi. Dữ liệu sai định dạng tạo ValueError.",
syntax:"so = int(input())",example:"so = int(input())\nprint(so + 1)",lines:["Đọc đầu vào rồi đổi sang số nguyên.","Cộng 1 theo phép cộng số học."],
quiz:{question:"int('4') + 3 cho kết quả gì?",choices:["'43'","7","Lỗi"],answer:1,why:"int('4') tạo số nguyên 4."},
fill:["so = ___(input())","int","Hàm tạo số nguyên."],bug:["print(int('3.5'))","Dùng float nếu cần giữ phần thập phân."],prediction:"5",
prompt:"Đọc một số nguyên rồi in gấp đôi giá trị.",starter:"so = int(input())\n",cases:[{input:"4",expected:"8"},{input:"-7",expected:"-14"},{input:"0",expected:"0"}],hint:"Dùng phép nhân với 2.",solution:"so = int(input())\nprint(so * 2)",explanation:"Sau khi chuyển kiểu, phép nhân áp dụng cho số thay vì lặp chuỗi.",summary:"Chuyển đầu vào sang kiểu cần dùng trước khi tính.",xp:50
},
{
id:"toan-tu",simple:"print(7 * 2)",world:0,title:"Toán tử số học",goal:"Tính thương nguyên và số dư để chia tài nguyên.",
theory:"Python có +, -, *, /, //, % và **. Dấu / trả số thực, // lấy thương làm tròn xuống, % lấy phần dư. Ngoặc xác định biểu thức con cần tính trước. Phép chia với mẫu số 0 báo lỗi.",
mechanism:"Với b khác 0, a = (a // b) * b + a % b. Thương làm tròn về âm vô cực, nên -7 // 3 bằng -3.",
syntax:"thuong = a // b\ndu = a % b",example:"vang = 17\nprint(vang // 5)\nprint(vang % 5)",lines:["Có 17 đồng vàng.","Tạo được 3 nhóm gồm 5 đồng.","Còn 2 đồng."],
quiz:{question:"17 % 5 bằng bao nhiêu?",choices:["3","2","3.4"],answer:1,why:"17 = 3 × 5 + 2."},
fill:["du = 17 ___ 5","%","Dùng toán tử phần dư."],bug:["print(17 / 5) # cần số nhóm nguyên","Đổi / thành //."],prediction:"3\n2",
prompt:"Đọc tổng số phút không âm và in số giờ rồi số phút còn lại, trên hai dòng.",starter:"phut = int(input())\n",cases:[{input:"125",expected:"2\n5"},{input:"59",expected:"0\n59"},{input:"180",expected:"3\n0"}],hint:"Một giờ có 60 phút. Dùng // và %.",solution:"phut = int(input())\nprint(phut // 60)\nprint(phut % 60)",explanation:"Thương nguyên đếm đủ giờ, phần dư đo số phút chưa đủ giờ.",summary:"Dùng // và % cùng nhau để chia nhóm và tính phần còn lại.",xp:50
},
{
id:"so-sanh",simple:"print(2 < 5)",world:0,title:"So sánh và logic",goal:"Kết hợp các điều kiện để quyết định quyền truy cập.",
theory:"Các toán tử ==, !=, <, <=, >, >= so sánh giá trị. and yêu cầu cả hai điều kiện, or yêu cầu ít nhất một, còn not đảo kết quả. Dùng == để kiểm tra bằng nhau và = để gán.",
mechanism:"and dừng ở toán hạng sai đầu tiên, or dừng ở toán hạng đúng đầu tiên. Với các biểu thức so sánh, kết quả là True hoặc False.",
syntax:"du_dieu_kien = cap >= 3 and vang >= 10",example:"cap = 4\nvang = 6\nprint(cap >= 3 and vang >= 10)",lines:["Cấp hiện tại là 4.","Số vàng hiện tại là 6.","Điều kiện cấp đúng, điều kiện vàng sai."],
quiz:{question:"True and False có giá trị gì?",choices:["True","False","None"],answer:1,why:"and cần cả hai điều kiện đúng."},
fill:["cap >= 3 ___ vang >= 10","and","Cả hai điều kiện đều phải đúng."],bug:["print(cap = 3)","Dùng == để kiểm tra bằng nhau."],prediction:"False",
prompt:"Đọc cấp và vàng trên hai dòng. In True khi cấp ít nhất 3 và vàng ít nhất 10.",starter:"cap = int(input())\nvang = int(input())\n",cases:[{input:"3\n10",expected:"True"},{input:"4\n9",expected:"False"},{input:"2\n40",expected:"False"}],hint:"Biên 3 và 10 được tính, nên dùng >=.",solution:"cap = int(input())\nvang = int(input())\nprint(cap >= 3 and vang >= 10)",explanation:"Chỉ hai phép so sánh đồng thời đúng mới cho True.",summary:"So sánh tạo giá trị bool để ghép bằng and, or, not.",xp:50
},
...foundationLessons,
{
id:"if",simple:"if True:\n    print(\"Chạy\")",world:1,title:"Rẽ nhánh với if",goal:"Thực thi một khối lệnh khi điều kiện đúng.",
theory:"if chọn chạy khối thụt lề nếu điều kiện đúng. else là nhánh còn lại. Dùng nhất quán bốn dấu cách mỗi mức thụt lề.",
mechanism:"Python tính điều kiện trước. Chỉ một trong hai khối chạy. Sau đó luồng tiếp tục ở dòng có mức thụt lề ban đầu.",
syntax:"if dieu_kien:\n    lenh_a()\nelse:\n    lenh_b()",example:'mau = 3\nif mau > 0:\n    print("Tiếp tục")\nelse:\n    print("Hết máu")',lines:["Gán số máu.","Kiểm tra còn máu.","Nhánh đúng được chạy.","Khai báo nhánh còn lại.","Dòng này bị bỏ qua."],
quiz:{question:"else chạy khi nào?",choices:["Điều kiện if sai","Luôn chạy","Điều kiện if đúng"],answer:0,why:"else xử lý trường hợp điều kiện if sai."},
fill:["if mau > 0___",":","Kết thúc dòng điều kiện bằng dấu hai chấm."],bug:["if mau > 0:\nprint(mau)","Thụt dòng print vào dưới if."],prediction:"Tiếp tục",
prompt:'Đọc số năng lượng. In "Mở cổng" nếu số đó ít nhất 5, ngược lại in "Cổng khóa".',starter:"nang_luong = int(input())\n",cases:[{input:"5",expected:"Mở cổng"},{input:"4",expected:"Cổng khóa"},{input:"8",expected:"Mở cổng"}],hint:"Dùng >= để bao gồm đúng mức 5.",solution:'nang_luong = int(input())\nif nang_luong >= 5:\n    print("Mở cổng")\nelse:\n    print("Cổng khóa")',explanation:"Một điều kiện phân tách các giá trị thành hai nhóm.",summary:"if/else tạo hai nhánh loại trừ nhau.",xp:50
},
{
id:"elif",simple:"if 1 == 0:\n    print(0)\nelif 1 == 1:\n    print(1)",world:1,title:"Nhiều nhánh với elif",goal:"Xếp loại một giá trị theo nhiều ngưỡng.",
theory:"elif nghĩa là nếu các điều kiện trước đều sai thì xét điều kiện này. Bạn có thể có nhiều elif và một else cuối. Đặt ngưỡng cao trước khi dùng các phép so sánh >= lồng nhau.",
mechanism:"Python xét các điều kiện theo thứ tự. Sau nhánh đúng đầu tiên, Python bỏ qua mọi nhánh còn lại.",
syntax:"if dieu_kien_a:\n    xu_ly_a()\nelif dieu_kien_b:\n    xu_ly_b()\nelse:\n    xu_ly_c()",example:'diem = 82\nif diem >= 90:\n    print("Vàng")\nelif diem >= 70:\n    print("Bạc")\nelse:\n    print("Đồng")',lines:["Đặt điểm.","Xét ngưỡng cao nhất.","Dòng này bị bỏ qua.","Xét ngưỡng kế tiếp.","Nhánh này được chạy.","Khai báo mặc định.","Dòng này bị bỏ qua."],
quiz:{question:"Hai điều kiện cùng đúng thì Python chọn nhánh nào?",choices:["Nhánh đúng cuối","Cả hai","Nhánh đúng đầu tiên"],answer:2,why:"Chuỗi if/elif dừng sau nhánh đúng đầu tiên."},
fill:["___ diem >= 70:","elif","Từ khóa cho nhánh có điều kiện tiếp theo."],bug:["if diem >= 70:\n    print('Bạc')\nelif diem >= 90:\n    print('Vàng')","Xét ngưỡng 90 trước ngưỡng 70."],prediction:"Bạc",
prompt:"Đọc điểm. In S từ 90 trở lên, A từ 75 đến 89 và B nếu thấp hơn.",starter:"diem = int(input())\n",cases:[{input:"90",expected:"S"},{input:"75",expected:"A"},{input:"74",expected:"B"}],hint:"Kiểm tra >= 90 trước >= 75.",solution:"diem = int(input())\nif diem >= 90:\n    print('S')\nelif diem >= 75:\n    print('A')\nelse:\n    print('B')",explanation:"Khi đã vào elif, điểm chắc chắn dưới 90.",summary:"Thứ tự xét điều kiện quyết định nhánh chạy.",xp:50
},
{
id:"for",simple:"for i in range(3):\n    print(i)",world:1,title:"Vòng lặp for và range",goal:"Lặp một số lần và dùng biến đếm.",
theory:"for lấy lần lượt từng phần tử của một đối tượng có thể duyệt. range(start, stop) tạo dãy số nguyên từ start đến trước stop. range(n) bắt đầu từ 0. Thụt lề các lệnh cần lặp.",
mechanism:"Mỗi vòng gán phần tử hiện tại vào biến lặp. Khi hết phần tử, Python rời khỏi khối.",
syntax:"for i in range(1, 4):\n    print(i)",example:"tong = 0\nfor i in range(1, 4):\n    tong = tong + i\nprint(tong)",lines:["Khởi tạo tổng.","Lặp với i lần lượt là 1, 2, 3.","Cộng từng số vào tổng.","In tổng sau vòng lặp."],
quiz:{question:"range(1, 4) sinh những số nào?",choices:["1, 2, 3, 4","1, 2, 3","0, 1, 2, 3"],answer:1,why:"Giới hạn cuối bị loại trừ."},
fill:["for i ___ range(3):","in","Từ khóa nối biến lặp với dãy."],bug:["for i in range(1, n):\n    print(i) # cần gồm cả n","Dùng n + 1 ở giới hạn cuối."],prediction:"6",
prompt:"Đọc n không âm và in tổng các số từ 1 đến n.",starter:"n = int(input())\ntong = 0\n",cases:[{input:"4",expected:"10"},{input:"0",expected:"0"},{input:"10",expected:"55"}],hint:"Lặp range(1, n + 1) và cập nhật tổng mỗi lượt.",solution:"n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    tong += i\nprint(tong)",explanation:"Tổng ban đầu là 0. Vòng lặp rỗng khi n bằng 0.",summary:"Dùng for khi có một dãy giá trị cần duyệt.",xp:50
},
{
id:"while",simple:"while False:\n    print(\"Dòng này không chạy\")",world:1,title:"Vòng lặp while",goal:"Lặp cho tới khi điều kiện dừng xảy ra.",
theory:"while kiểm tra điều kiện ở đầu mỗi vòng. Khối có thể chạy 0 lần. Đảm bảo mỗi lượt đưa trạng thái gần điều kiện dừng hơn để tránh vòng lặp vô hạn.",
mechanism:"Sau mỗi lượt, luồng quay lại dòng while và đọc giá trị biến mới. Khi điều kiện sai, luồng đi tiếp sau khối.",
syntax:"while dem > 0:\n    dem -= 1",example:"dem = 3\nwhile dem > 0:\n    print(dem)\n    dem -= 1",lines:["Thiết lập bộ đếm.","Kiểm tra bộ đếm trước mỗi vòng.","In giá trị hiện tại.","Giảm bộ đếm để cuối cùng đạt 0."],
quiz:{question:"Điều kiện while sai từ đầu thì khối chạy mấy lần?",choices:["1","0","Vô hạn"],answer:1,why:"while kiểm tra điều kiện trước khi chạy thân vòng lặp."},
fill:["while dem ___ 0:  # chạy khi dem còn dương",">","Kiểm tra lớn hơn 0."],bug:["while dem > 0:\n    print(dem)","Cập nhật dem ở mỗi vòng để có thể thoát."],prediction:"3\n2\n1",
prompt:"Đọc n không âm, in từng số đếm ngược từ n đến 1 và cuối cùng in Xong.",starter:"n = int(input())\n",cases:[{input:"3",expected:"3\n2\n1\nXong"},{input:"0",expected:"Xong"},{input:"1",expected:"1\nXong"}],hint:"In Xong ngoài khối while.",solution:'n = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Xong")',explanation:"Mỗi vòng giảm n một đơn vị. Dòng kết thúc chạy cả khi n bắt đầu bằng 0.",summary:"Xác định rõ điều kiện dừng và cập nhật trạng thái mỗi lượt.",xp:50
},
...controlLessons,
...advancedControlLessons,
...dataStructureLessons,
];
