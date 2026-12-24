# Ma trận truy vết P00

| ID yêu cầu | Tiêu chí | ID test | Kết quả | Bằng chứng |
|---|---|---|---|---|
| GW-P00-R01 | Fresh install, localhost, tiêu đề, route | GW-P00-T01 | PASS | `docs/qa/P00.md` — npm ci, Playwright Chromium |
| GW-P00-R02 | Lint, typecheck, unit, integration, E2E, build | GW-P00-T02 | PASS | `docs/qa/P00.md` — lệnh/exit code; GitHub Actions run 51630468251 success |
| GW-P00-R03 | 404, error boundary, console/network | GW-P00-T03 | PASS | `docs/qa/P00.md` — unit và E2E |
| GW-P00-R04 | Thiếu cấu hình báo rõ, không lộ secret | GW-P00-T04 | PASS | `docs/qa/P00.md` — unit/integration và rà mã |
| GW-P00-R05 | Cấu trúc, README, CI, script, test | GW-P00-T05 | PASS | `docs/qa/P00.md` — kiểm file và script |

Các phase P02–P13 chỉ được bổ sung khi được giao.

## P01 — Office Scene

| ID yêu cầu | Tiêu chí | ID test | Kết quả | Bằng chứng |
|---|---|---|---|---|
| GW-P01-R01 | Từ phòng giám đốc nhìn được khu nhân viên qua kính | GW-P01-T01 | PASS | `docs/qa/evidence/P01/director.png`; kiểm thị giác |
| GW-P01-R02 | Bàn/ghế/điểm đến hợp lệ, không chồng lấn, có cửa/lối đi | GW-P01-T02 | PASS | `tests/unit/scene-layout.test.ts`; `docs/qa/evidence/P01/overview.png` |
| GW-P01-R03 | Camera có anchor, xoay/zoom giới hạn, không đặt trong tường | GW-P01-T03 | PASS | Unit camera extrema; E2E ảnh canvas trước/sau điều khiển |
| GW-P01-R04 | 4 viewport, HUD không làm mất scene | GW-P01-T04 | PASS | `tests/e2e/shell.spec.ts`; `docs/qa/evidence/P01/mobile.png` |
| GW-P01-R05 | WebGL fallback/context loss, tải chậm, refresh/unmount; asset 404 | GW-P01-T05 | PASS cho phần có áp dụng; GLB N/A | `tests/e2e/scene.spec.ts`; không dùng GLB/asset ngoài |
| GW-P01-R06 | Baseline tải scene, frame pacing, console/network và ảnh các khu | GW-P01-T06 | PASS có giới hạn đo | `docs/qa/P01.md`; `docs/qa/evidence/P01/` |
