# Phiêu lưu Python 2D

## Trạng thái

| Giai đoạn | Kết quả |
| --- | --- |
| 1. Tích hợp Phaser | Phaser 3.90.0, tải riêng phía client trong màn chơi. |
| 2. Mô phỏng và lệnh | Tile, va chạm, lượt, trạng thái, chỉ số, đòn đánh, phòng thủ, hồi máu, vật phẩm, điều kiện thắng/thua. |
| 3. Pyodide | Worker hiện có chạy Python thật với cầu nối hero. |
| 4. Màn chơi đầu | Đường tới cổng gỗ, Tinh thể trong hang, Chốt gác thành phố, Mê cung vách đá, Kho báu trong lâu đài và Boss Forest Ogre. Kho báu và Boss có hai kịch bản. |
| 5. Bài học và XP | Liên kết từ bài học, Mini Game và bản đồ. Phần thưởng ghi theo ID bằng hệ thống có sẵn. Forest Ogre cũng mở bài đầu World 3. |
| 6. Mở rộng World | Chín Boss 2D còn lại và các màn hàm, OOP, nâng cao, tìm đường chưa triển khai. Các nhiệm vụ luyện tập cũ vẫn có trong danh sách. |
| 7. Trình bày | Tilemap, sprite sheet gốc, hiệu ứng, chỉ số, âm thanh hành động, vùng mở rộng, điều chỉnh chiều rộng và tab mobile. NPC mở gợi ý khi được bấm. Nút Hỏi người gác cổng có cùng chức năng cho bàn phím và thiết bị cảm ứng. |
| 8. Kiểm thử | Có kiểm thử mô phỏng, lời giải chạy bằng Pyodide và luồng trình duyệt. |

## Luồng thực thi

`missions/adventure.ts` cung cấp đầu vào có cấu trúc. `simulation/game.ts` xử lý luật và sự kiện mà không phụ thuộc Phaser. `commands/hero.ts` nối Python đến mô phỏng của kịch bản hiện tại trong `workers/python.ts`. Phaser nhận ảnh chụp trạng thái theo lượt và chỉ dùng chúng để minh họa. Hai nút tạm dừng và từng bước điều khiển phát lại. Nút Dừng Python hủy worker đang chạy. Dòng gắn với sự kiện là vị trí gọi lệnh trong bản mã đã chạy; dòng được hiển thị cạnh sự kiện.

Tọa độ tính từ góc trái trên, x tăng sang phải và y tăng xuống dưới. Khoảng cách dùng Manhattan. Mỗi lượt đi, tấn công, phòng thủ, nhặt, chữa và chờ làm mô phỏng tiến thêm một lượt. Truy vấn đọc tức thời và không tiêu lượt. Tổng số lệnh và truy vấn tối đa 1.500 mỗi kịch bản, thêm giới hạn lượt theo màn và giới hạn 5 giây thực thi bằng worker. Đầu ra bị giới hạn. Bộ nhớ WebAssembly do trình duyệt quản lý, chưa có hạn mức riêng cho từng nhiệm vụ. Worker cùng origin, dành cho mã người học tự nhập hoặc đã đọc.

## API hero

| Phương thức hoặc thuộc tính | Hành vi |
| --- | --- |
| `move_up()`, `move_down()`, `move_left()`, `move_right()` | Đi một ô, trả True nếu đi được. Va chạm tiêu một lượt. |
| `move_to(x, y)` | Đi từng ô theo trục x trước, y sau. Dừng khi gặp vật cản, không tự tìm đường vòng. |
| `find_nearest_enemy()`, `find_enemies()` | Trả dict của quái gần nhất hoặc None, và list các quái còn sống. Có thể đọc x, y, health, windup. Hãy truy vấn lại sau mỗi hành động cần thông tin mới. |
| `find_items()` | Trả list vật phẩm còn trên bản đồ. Mỗi dict có id, kind, x, y. |
| `distance_to(target)`, `can_attack(enemy)` | Đo khoảng cách đến mục tiêu hiện hữu và kiểm tra quái đứng liền kề. |
| `attack(enemy)`, `use_skill("spark")` | Đánh 2 HP lên mục tiêu liền kề. Spark đánh 4 HP vào quái liền kề đầu tiên và tốn 3 mana. |
| `defend()` | Giảm sát thương thường. Chặn cú nện lấy đà của Ogre và làm nó choáng trong lượt kế tiếp. |
| `collect(item)`, `heal()` | Nhặt vật phẩm cùng ô. Dùng một bình để hồi tối đa 4 HP, giới hạn bởi max_health. |
| `wait()` | Cho quái xử lý lượt hiện tại. |
| `get_inventory()` | Trả dict số lượng gem, potion và chest. |
| `health`, `max_health`, `mana`, `position` | Thuộc tính đọc tức thời. position là tuple (x, y). |

```python
enemy = hero.find_nearest_enemy()
if enemy and hero.can_attack(enemy):
    if enemy["windup"]:
        hero.defend()
    else:
        hero.attack(enemy)
print(hero.position, hero.health)
```

## Phần tiếp theo

Tạo các nhiệm vụ kỹ năng hàm và OOP trước khi thêm Boss tương ứng, với cơ chế kiểm thử khác nhau theo chương. Mở rộng NPC thành hội thoại nhiều bước, bổ sung nhạc và thiết kế nhiều bản đồ hơn. Có thể mở rộng đồng bộ dòng chạy bằng trang trí trực tiếp trong Monaco. Kiểm thử tích hợp trên Vercel vẫn cần môi trường triển khai thực tế.
## Kết quả kiểm tra cục bộ

ESLint, TypeScript và production build đạt. Vitest đạt 15/15, gồm lời giải Python cho mọi kịch bản của sáu màn. Playwright Chromium trên production đạt 17/17, gồm phát lại, mở màn, XP không lặp, thất bại không nhận XP, Boss đa kịch bản và tab mobile. npm audit báo 0 lỗ hổng. Chưa xuất bản lên Vercel.
## Gaming Workspace

Hai cảnh chuẩn là Đường tới cổng gỗ và Forest Ogre. Hai bản đồ 16×10 dùng tile 32 px, địa hình nhiều lớp và SVG gốc. Cổng gỗ có đường, nhà, sông, cầu và cây. Forest Ogre có đấu trường, đuốc và thanh HP riêng. Va chạm với sông cập nhật trong mô phỏng. Tọa độ và điều kiện thắng của bài cũ vẫn được giữ.

Workspace thu gọn sidebar khi vào trận. Vạch chia kéo được và dùng được bằng phím trái, phải. Ctrl+Enter hoặc Cmd+Enter chạy Python. Console thu gọn được. Tab mobile gồm Game, Code, Nhiệm vụ và Console. Monaco có gợi ý sau hero., hover và tô dòng hành động hoặc lỗi khi bản mã đang xem khớp bản đã chạy. Âm thanh chỉ phát sau thao tác người dùng, có bộ giai điệu Web Audio theo cảnh và ghi tùy chọn tại trình duyệt.

Quest Log đọc trực tiếp trạng thái mô phỏng. Màn kết quả công bố số kịch bản đạt, lượt và XP theo kết quả thật. Sao dựa trên lượng HP còn lại và số lượt của kịch bản đang xem. Thông tin kỹ năng mô tả mục tiêu học của bài. Bộ chấm chưa xác nhận cấu trúc cú pháp như việc bắt buộc dùng vòng lặp.

Xem [ảnh so sánh trước và sau](docs/game-visual/README.md) và [nguồn tài sản](ASSET_LICENSES.md). Bốn màn còn lại dùng chung workspace và renderer. Các vùng có bản đồ riêng, bộ nhân vật còn thiếu và chín Boss 2D khác vẫn cần triển khai.