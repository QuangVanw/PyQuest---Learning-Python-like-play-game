import type {Mission, Scenario} from "../simulation/types";

const clearing = ["#########","#.......#","#.......#","#.......#","#.......#","#########"];
const village = ["################","#====.....##...#","#....===..~....#","###.#.##..~..#.#","#..#..=..~...#.#","#....==+++.....#","#....==~~~~....#","#..#...~.......#","#.....~~...##..#","################"];
const arena = ["################","#========..#...#","#.###.====.....#","#==========..#.#","#..#..=====..#.#","#...===.===....#","#..#..==.##....#","#...==...##.#..#","#..............#","################"];
const maze = ["#########","#...#...#","###.#.#.#","#...#.#.#","#.....#.#","#########"];
const base = {map:clearing,start:{x:1,y:1},health:10,mana:6,maxTurns:40};
const ogre = (x:number,y:number,health:number):Scenario => ({
  ...base,map:arena,start:{x:1,y},health:9,maxTurns:32,
  enemies:[{id:"Ogre",kind:"ogre",x,y,health,damage:5}],goal:{defeat:true,blockCharge:true},
});
export const missions:Mission[] = [
  {id:"game-tutorial",title:"Đường tới cổng gỗ",story:"Người gác cổng chỉ đường qua bìa rừng. Đưa lữ khách đến cổng xanh.",skill:"Gọi lệnh Python theo thứ tự.",hint:"Cổng ở (3, 1). Gọi hero.move_right() hai lần.",starter:"hero.move_right()\n",xp:30,theme:"forest",scenarios:[{...base,map:village,goal:{exit:{x:3,y:1}}}]},
  {id:"game-crystals",title:"Tinh thể trong hang",story:"Thu thập ba tinh thể để thắp đèn đường hầm.",skill:"Dùng biến, tọa độ và phép cộng.",hint:"Các tinh thể ở x = 2, 3, 4, y = 1. Đi tới từng vật phẩm rồi gọi collect.",starter:"items = hero.find_items()\n# item có x, y và id\n",xp:50,theme:"cave",requires:"game-tutorial",scenarios:[{...base,items:[2,3,4].map((x,i)=>({x,y:1,id:"Tinh thể "+(i+1),kind:"gem"})),goal:{collect:3}}]},
  {id:"game-battle",title:"Chốt gác thành phố",story:"Một slime chắn đường đội tiếp tế. Đánh bại nó trước khi hết máu.",skill:"Kiểm tra khoảng cách và dùng if để quyết định.",hint:"Áp sát tới khoảng cách 1 rồi tấn công hai lần. find_nearest_enemy trả None sau khi hạ quái.",starter:"enemy = hero.find_nearest_enemy()\nif enemy:\n    pass\n",xp:60,theme:"town",requires:"game-crystals",scenarios:[{...base,enemies:[{id:"Slime",kind:"slime",x:4,y:1,health:4,damage:1}],goal:{defeat:true}}]},
  {id:"game-maze",title:"Mê cung vách đá",story:"Tìm cổng thoát sau dãy tường đá. Va vào tường mất lượt.",skill:"Lặp lại một bước di chuyển bằng for.",hint:"Thứ tự đường đi: phải 2, xuống 3, phải 2, lên 3, phải 2, xuống 3.",starter:"for _ in range(2):\n    hero.move_right()\n",xp:75,theme:"cave",requires:"game-battle",scenarios:[{...base,map:maze,goal:{exit:{x:7,y:4}}}]},
  {id:"game-treasure",title:"Kho báu trong lâu đài",story:"Tìm hai rương còn nguyên khóa giữa các vật phẩm dự phòng.",skill:"Duyệt list và lọc vật phẩm bằng khóa kind trong dict.",hint:"Lọc item['kind'] == 'chest', sau đó dùng x và y của từng rương.",starter:"for item in hero.find_items():\n    pass\n",xp:90,theme:"castle",requires:"game-maze",scenarios:[
    {...base,items:[{id:"Rương bạc",x:5,y:1,kind:"chest"},{id:"Bình máu",x:3,y:2,kind:"potion"},{id:"Rương vàng",x:6,y:3,kind:"chest"}],goal:{collect:2}},
    {...base,items:[{id:"Rương bạc",x:3,y:3,kind:"chest"},{id:"Bình máu",x:2,y:1,kind:"potion"},{id:"Rương vàng",x:7,y:1,kind:"chest"}],goal:{collect:2}},
  ]},
  {id:"game-forest-ogre",title:"Boss · Forest Ogre",story:"Ogre lấy đà trước cú nện. Chặn cú nện ít nhất một lần rồi hạ nó ở cả hai kịch bản.",skill:"Dùng while và if để đọc khoảng cách, trạng thái lấy đà và HP.",hint:"Tiến tới cách Ogre một ô. Gọi defend khi windup là True. Làm mới enemy mỗi lượt. spark tốn 3 mana và đánh 4 HP.",starter:"enemy = hero.find_nearest_enemy()\nif enemy:\n    # Viết vòng lặp kiểm tra khoảng cách và enemy['windup']\n    print(enemy['id'])\n",xp:200,theme:"forest",scenarios:[ogre(4,1,9),ogre(6,3,12)]},
];
export const missionForLesson:Record<string,string> = {bien:"game-crystals","if":"game-battle","for":"game-maze","while":"game-maze","danh-sach-chi-so":"game-treasure","boss-me-cung":"game-forest-ogre"};