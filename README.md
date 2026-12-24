# GoWork Office – Làm việc đi!

GoWork Office theo [đặc tả V1](GoWork_Office_V1_VibeCoding_VI.md). P01 đã có scene văn phòng 3D, camera quan sát và HUD tiếng Việt. Chưa có avatar, di chuyển, tài khoản hay multiplayer.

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

`test:integration` hiện kiểm tra tích hợp route, giao diện, fallback WebGL và cấu hình trong jsdom; chưa có backend để kiểm tra. Playwright tự khởi chạy Vite ở cổng 4173. CI chạy toàn bộ các lệnh trên. Test không kết nối database.

## Cấu trúc và quy trình

- `src/app`: route và error boundary; `src/services`: cấu hình dịch vụ.
- `src/game/scene`: dữ liệu mặt bằng, vật thể 3D, camera, HUD và fallback WebGL. Chọn **Góc quan sát** để xem từng khu vực; kéo chuột để xoay, cuộn để thu phóng trong giới hạn. `src/features`, `src/game/avatar`, `src/game/navigation`, `src/shared` dành cho các phase sau.
- `tests/unit`, `tests/integration`, `tests/e2e`: kiểm thử theo mức.
- `docs/architecture.md`, `docs/spec.md`: quyết định kỹ thuật và phạm vi; `docs/qa`: bằng chứng QA.
- `AGENTS.md`: quy ước cho agent. Mỗi lần chỉ thực hiện phase được giao; sau nghiệm thu sẽ commit/push theo yêu cầu của người dùng.

## Tài sản P01

Scene hiện dùng hoàn toàn hình khối, vật liệu và màu tự dựng trong mã nguồn, không tải GLB/texture ngoài. Đây là placeholder để đánh giá bố cục; không phải asset nhân vật hoặc nội thất hoàn thiện. Nếu thiết bị thiếu WebGL hoặc mất context, giao diện báo lỗi và có nút thử lại.

Để chụp lại bằng chứng P01 từ bản build: chạy `npm run build`, `npm run preview -- --host 127.0.0.1 --port 4175 --strictPort`, rồi `node scripts/capture-p01.mjs` ở terminal khác. Ảnh lưu tại `docs/qa/evidence/P01/`.
