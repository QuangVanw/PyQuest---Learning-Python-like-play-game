# Nguồn và giấy phép tài sản game

| Tài sản | Nguồn | Thông tin sử dụng |
| --- | --- | --- |
| Hiệp sĩ, Elara, slime và Forest Ogre | SVG gốc trong `public/game/assets/characters/` | Tạo riêng cho PyQuest, gồm atlas 32 px của hiệp sĩ. |
| Cây, đá, cổng, nhà và đuốc | SVG gốc trong `public/game/assets/terrain/` | Tạo riêng cho PyQuest. |
| Tinh thể, rương và bình máu | SVG gốc trong `public/game/assets/items/` | Tạo riêng cho PyQuest, dùng cho scene và HUD. |
| Nền, đường, mặt nước, cầu và hiệu ứng môi trường | `src/features/game/scenes/landscape.ts` | Tạo bằng Canvas và Phaser từ mã nguồn dự án. |
| Nhạc cảnh và âm thanh hành động | `workspace-audio.ts` và Web Audio | Các giai điệu và hiệu ứng tổng hợp tại trình duyệt. |
| Phaser 3.90.0 | Gói npm `phaser` | MIT, xem tệp giấy phép trong gói npm. |
| Biểu tượng giao diện | Gói npm `lucide-react` | ISC, xem tệp giấy phép trong gói npm. |

Đã kiểm tra hai gói tham khảo [Tiny Town](https://kenney.nl/assets/tiny-town) và [Tiny Dungeon](https://kenney.nl/assets/tiny-dungeon), đều được Kenney công bố theo CC0. Tệp tải về trong môi trường này không giải nén được. Hai gói đó không được đưa vào dự án. Game tải tài sản từ cùng máy chủ với ứng dụng.