# GoWork Office – Làm việc đi!

Nền tảng P00 cho game văn phòng 3D theo [đặc tả V1](GoWork_Office_V1_VibeCoding_VI.md). Bản này có giao diện tiếng Việt, điều hướng, xử lý lỗi và bộ QA. Chưa có scene 3D, avatar, tài khoản hay multiplayer.

## Yêu cầu

- Node.js 24, npm 11 (phiên bản dùng để xác thực P00); dùng `package-lock.json`.
- Chromium của Playwright cho E2E.

## Cài và chạy

```sh
npm ci
npx playwright install chromium
cp .env.example .env
npm run dev
```

Trên PowerShell: `Copy-Item .env.example .env`. Mở URL do Vite in ra, mặc định `http://localhost:5173/`. P00 chạy khi không có `.env` vì backend đang tắt. Nếu chọn `VITE_BACKEND_MODE=supabase`, giao diện báo rõ khi thiếu URL hoặc anon key; tích hợp Supabase thật thuộc P03. Chỉ dùng anon key công khai ở phía client; không đặt service-role key tại đây.

## Kiểm thử

```sh
npm run lint
npm run typecheck
npm run test
npm run test:integration
npm run test:e2e
npm run build
```

`test:integration` hiện kiểm tra tích hợp route, giao diện và cấu hình trong jsdom; chưa có backend để kiểm tra. Playwright tự khởi chạy Vite ở cổng 4173. CI chạy toàn bộ các lệnh trên. Test không kết nối database.

## Cấu trúc và quy trình

- `src/app`: route và error boundary; `src/services`: cấu hình dịch vụ.
- `src/features`, `src/game/scene`, `src/game/avatar`, `src/game/navigation`, `src/shared`: vị trí module dành cho các phase sau; hiện chưa chứa tính năng.
- `tests/unit`, `tests/integration`, `tests/e2e`: kiểm thử theo mức.
- `docs/architecture.md`, `docs/spec.md`: quyết định kỹ thuật và phạm vi; `docs/qa`: bằng chứng QA.
- `AGENTS.md`: quy ước cho agent. Mỗi lần chỉ thực hiện phase được giao; báo cáo và đợi nghiệm thu trước khi commit hoặc sang phase khác.
