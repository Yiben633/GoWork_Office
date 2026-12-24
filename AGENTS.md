# Quy ước làm việc — GoWork Office

## Nguồn yêu cầu và phạm vi

- Yêu cầu trực tiếp của người dùng quyết định công việc hiện tại. `GoWork_Office_V1_VibeCoding_VI.md` là đặc tả và kế hoạch theo phase; các prompt trong tài liệu chỉ áp dụng khi người dùng giao phase tương ứng.
- Đọc README, đặc tả, báo cáo phase trước và mã nguồn trước khi sửa. Chỉ triển khai một phase được giao. Repo trống chỉ được khởi tạo tại P00.
- Không tự chuyển phase, deploy, ghi đè dữ liệu hoặc thay đổi production. Sau khi phase được nghiệm thu, commit và push kết quả lên remote Git đã cấu hình; không cần hỏi lại cho bước này. Chỉ bắt đầu phase kế tiếp khi người dùng giao.
- Giữ thay đổi hiện có của người dùng; kiểm tra trạng thái Git trước khi sửa. Nếu chưa có Git, ghi rõ trong báo cáo, không tự coi là cây sạch.

## Triển khai

- Mặc định giao diện tiếng Việt. Ưu tiên desktop, kiểm bố cục màn hình nhỏ.
- Cấu trúc theo feature: `src/app`, `src/features`, `src/game/scene`, `src/game/avatar`, `src/game/navigation`, `src/shared`, `src/services`, `tests`.
- Phân biệt fixture phát triển với dữ liệu/backend thật. Không gắn nút giả hoặc báo tính năng chưa làm là hoàn thành.
- Không đưa secret, service-role key hay mật khẩu vào client, Git, log hoặc báo cáo. Không tắt xác thực/RLS để vượt kiểm thử.
- Tài sản 3D phải có quyền sử dụng rõ ràng; placeholder phải được ghi nhận.

## QA và cổng nghiệm thu

- Gắn yêu cầu `GW-Pxx-Ryy` với kiểm thử `GW-Pxx-Tyy` trong `docs/qa/traceability.md`.
- Chạy lint, typecheck, unit, integration, E2E liên quan và build. Kiểm tra trình duyệt thật khi có UI; ghi `NOT RUN` hoặc `BLOCKED` nếu chưa chạy được.
- Lưu lệnh, mã thoát, kết quả, môi trường và bằng chứng trong `docs/qa/Pxx.md`. Không suy diễn `PASS` cho phần chưa quan sát.
- Lỗi P0/P1 hoặc tiêu chí bắt buộc chưa đạt chặn gate. Báo cáo `PASS`, `FAIL` hoặc `BLOCKED`. Khi nghiệm thu đạt và người dùng xác nhận, commit và push báo cáo cùng mã nguồn của phase; phase kế tiếp vẫn cần được giao riêng.
