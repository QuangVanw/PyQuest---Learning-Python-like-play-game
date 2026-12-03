# So sánh Gaming Workspace

Ảnh chụp Chromium từ bản production cục bộ. Mỗi cặp dùng cùng viewport và cùng nhiệm vụ.

| Nhiệm vụ | Viewport | Trước | Sau |
| --- | --- | --- | --- |
| Đường tới cổng gỗ | 1920 × 1080 | [Trước](before/gate-1920x1080.png) | [Sau](after/gate-1920x1080.png) |
| Đường tới cổng gỗ | 1366 × 768 | [Trước](before/gate-1366x768.png) | [Sau](after/gate-1366x768.png) |
| Đường tới cổng gỗ | 390 × 844 | [Trước](before/gate-390x844.png) | [Sau](after/gate-390x844.png) |
| Forest Ogre | 1920 × 1080 | [Trước](before/ogre-1920x1080.png) | [Sau](after/ogre-1920x1080.png) |
| Forest Ogre | 1366 × 768 | [Trước](before/ogre-1366x768.png) | [Sau](after/ogre-1366x768.png) |
| Forest Ogre | 390 × 844 | [Trước](before/ogre-390x844.png) | [Sau](after/ogre-390x844.png) |

- Cổng gỗ chuyển từ một ô đích sáng trong phòng chữ nhật sang đường qua làng, có cổng, nhà, rừng, sông và cầu. Hội thoại Elara xuất hiện trong khung bản đồ.
- Forest Ogre có đấu trường riêng, đuốc và thanh HP trước khi giao đấu. Khung HP nằm trên canvas để giữ hàng xuất phát có thể nhìn thấy trên mobile.
- Workspace thu gọn sidebar, cân chiều cao Monaco với canvas và gom nút phát lại vào toolbar. Mobile dùng bốn tab và giữ nút chạy ngay phía trên bản đồ.

Khi cần chụp lại, build ứng dụng, đặt `PYQUEST_TEST_PRODUCTION=1` và `PYQUEST_VISUAL_STAGE=after`, rồi chạy `npm run test:e2e -- workspace-visual`.