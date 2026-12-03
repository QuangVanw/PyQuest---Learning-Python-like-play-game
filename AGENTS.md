# PyQuest

## Kiến trúc

- `src/app` chứa App Router và CSS toàn cục.
- `src/components` chứa giao diện. Đặt thành phần dùng chung trong `ui`.
- `src/content` chứa thế giới, bài học, nhiệm vụ và ca chấm.
- `src/workers/python.ts` chạy Python và theo dõi từng bước. Giữ phần thực thi bên ngoài luồng giao diện.
- `src/hooks/use-python.ts` quản lý tải, giới hạn thời gian và dừng worker.
- `src/features/game/progress.ts` xử lý XP, huy hiệu và mở khóa.
- `src/stores/progress.ts` chứa hợp đồng lưu tiến độ và adapter LocalStorage.

Dùng TypeScript nghiêm ngặt và viết toàn bộ giao diện bằng tiếng Việt. Bài mới cần mục tiêu, cơ chế thực thi, ví dụ, câu hỏi, bài tập, ca chấm và lời giải có giải thích. Giữ ID bài và khóa XP ổn định qua các phiên bản. So sánh kết quả Python khi chấm bài. Mã cần môi trường máy tính phải ghi rõ yêu cầu và có hướng dẫn riêng.

Chạy ESLint, TypeScript, Vitest, Playwright và production build trước khi bàn giao thay đổi có ảnh hưởng rộng.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
