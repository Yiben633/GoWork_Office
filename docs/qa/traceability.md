# Ma trận truy vết P00

| ID yêu cầu | Tiêu chí | ID test | Kết quả | Bằng chứng |
|---|---|---|---|---|
| GW-P00-R01 | Fresh install, localhost, tiêu đề, route | GW-P00-T01 | PASS | `docs/qa/P00.md` — npm ci, Playwright Chromium |
| GW-P00-R02 | Lint, typecheck, unit, integration, E2E, build | GW-P00-T02 | PASS | `docs/qa/P00.md` — lệnh/exit code; GitHub Actions run 51630468251 success |
| GW-P00-R03 | 404, error boundary, console/network | GW-P00-T03 | PASS | `docs/qa/P00.md` — unit và E2E |
| GW-P00-R04 | Thiếu cấu hình báo rõ, không lộ secret | GW-P00-T04 | PASS | `docs/qa/P00.md` — unit/integration và rà mã |
| GW-P00-R05 | Cấu trúc, README, CI, script, test | GW-P00-T05 | PASS | `docs/qa/P00.md` — kiểm file và script |

Các phase P01–P13 chỉ được bổ sung khi được giao.
