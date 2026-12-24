# Kiến trúc dự kiến tại P00

## Quyết định nền

- Frontend: React 19, TypeScript 6, Vite 8, React Router 7, CSS thuần cho shell. npm và lockfile cố định dependency. Lựa chọn phiên bản được kiểm bằng các lệnh QA của P00.
- Kiểm thử: Vitest cho unit, Vitest + Testing Library cho tích hợp UI, Playwright/Chromium cho E2E. Backend chưa có nên bài test tích hợp P00 chỉ là smoke UI, không xác nhận dữ liệu thật.
- P01 đã thêm Three.js 0.180, React Three Fiber 9 và Drei 10 cho scene tĩnh. Chưa dùng Zustand và Supabase Auth/Postgres/Realtime/Storage; các phần đó thuộc phase sau.
- Feature-based layout: `app`, `features`, `game/scene`, `game/avatar`, `game/navigation`, `shared`, `services`, `tests`. Không tạo UI gameplay khi chưa tới phase.

## Ranh giới dữ liệu và nguồn sự thật dự kiến

| Dữ liệu | Nguồn sự thật | Client lưu gì |
|---|---|---|
| Tài khoản, vai trò, membership, chỗ ngồi | Supabase Auth + Postgres có RLS | Session và bản đọc có thời hạn |
| Cấu hình văn phòng, điểm đến, waypoint | Bản cấu hình văn phòng version hóa; server xác nhận seat/occupancy | Hình học và đường vẽ để render |
| Vị trí/avatar hiện hành | Server/DB revision xác nhận; realtime chỉ phát thay đổi | Snapshot và interpolation tạm thời |
| Presence | Realtime + TTL, không dùng để cấp quyền | Trạng thái quan sát tạm thời |
| Chat/invite/tệp | Postgres + private Storage, RLS | Cache và optimistic state có đối soát |
| Camera, HUD, panel | Client | Trạng thái cục bộ |

Client không tự nâng quyền, đổi office, chiếm ghế hoặc quyết định vị trí cuối. Chỉ một phiên điều khiển avatar chủ động; chính sách takeover cụ thể chốt ở P04.

## Mặt bằng và camera P01

`src/game/scene/layout.ts` là nguồn cấu hình tập trung cho 1 văn phòng thử nghiệm: bounds, 8 bàn/ghế nhân viên, bàn/ghế giám đốc, ghế tiếp khách, phòng họp, khu nghỉ/ăn uống, nhà vệ sinh, ngoài trời, tường và cửa. Mỗi station có ID, vị trí, hướng, footprint và vùng tiếp cận. Scene render từ dữ liệu này; các cửa mở đủ bề rộng theo kiểm thử đơn vị. Đây chưa phải hệ thống điều hướng hoặc collision cho avatar.

Camera có anchor giám đốc, 8 bàn nhân viên, các khu phụ và toàn cảnh. OrbitControls giới hạn góc/khoảng cách, tắt pan. Góc giám đốc nhìn qua vách kính ra khu nhân viên. Góc toàn cảnh điều chỉnh khoảng cách theo tỉ lệ canvas. Mọi hình học P01 do dự án tự dựng; không có GLB/texture tải từ ngoài. P02 có thể thay placeholder bằng asset có giấy phép rõ ràng.

## Schema dự kiến (chưa tạo migration)

- `profiles(user_id, display_name)` liên kết Auth.
- `offices(id, name, capacity, config_version)`; `memberships(id, office_id, user_id, role, seat_id)` với unique thích hợp cho `(office_id,user_id)` và `(office_id,seat_id)`.
- `seats(id, office_id, anchor_id, kind)`; `avatar_states(membership_id, destination_id, status, revision, updated_at)`.
- `invites(id, office_id, sender_id, target_id, state, revision, expires_at)`.
- `conversations(id, office_id)`; `conversation_members(conversation_id, membership_id)`; `messages(id, conversation_id, sender_id, body, idempotency_key, created_at)`.
- `attachments(id, message_id, storage_path, mime, byte_size, checksum)` trong private bucket.

Khóa ngoại, constraint, RLS theo thao tác, index, idempotency, TTL và migration thật sẽ được kiểm/chốt khi đến P03–P09. Không coi schema phác thảo là đã triển khai.

## Ma trận quyền dự kiến

| Hành động | Guest | Employee | Director |
|---|---|---|---|
| Xem scene công khai P00 | Có | Có | Có |
| Xem membership/seat cùng office | Không | Có | Có |
| Gán role/seat | Không | Không | Qua quy trình quản trị server |
| Gửi lời mời gặp | Không | Không | Cho thành viên cùng office |
| Đọc DM/tệp | Không | Chỉ hội thoại của mình | Chỉ hội thoại của mình |
| Cập nhật trạng thái avatar | Không | Chỉ avatar mình | Chỉ avatar mình |

Các quyền sau P00 là thiết kế, chưa được thực thi. Tài khoản được mời/cấp vai trò qua server; không có bypass trên browser.

## Tải, bảo mật và rollback

Mục tiêu thử nghiệm ban đầu: 1 phòng, 9 người (1 director, 8 employee), scene 1080p >=45 FPS trung vị, tải scene <=8 giây, sự kiện chat/trạng thái <=1 giây p95 trong mạng ổn định. P00 chưa thể đo các chỉ tiêu gameplay. Các ngưỡng sẽ được đo trên cấu hình máy được ghi rõ; không điều chỉnh sau khi đo để đạt gate.

P00 chỉ thêm mã frontend, tài liệu và kiểm thử; rollback bằng cách phục hồi phiên bản file trước P00 sau khi sao lưu thay đổi người dùng. Chưa có migration hoặc dữ liệu cần rollback. Các phase sau phải thử migration/backup trên DB test và có rollback riêng.
