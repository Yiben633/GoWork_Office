# GOWORK OFFICE – LÀM VIỆC ĐI!
## Blueprint Vibe Coding V1.0 | Phát triển tuần tự, kiểm thử và nghiệm thu từng prompt

**Mục đích:** Tài liệu để đưa từng prompt cho Codex CLI hoặc công cụ lập trình AI. Đây là đặc tả triển khai, không phải mã nguồn game đã hoàn thành và không phải báo cáo kiểm thử thực tế.

---

## A. Phạm vi V1.0 đã thống nhất

- Game web 3D multiplayer kết hợp nhập vai văn phòng (Social RPG).
- Góc nhìn thứ ba, camera mặc định sau và chếch trên nhân vật đang ngồi; cho phép xoay và thu phóng trong giới hạn hợp lý.
- Không có WASD, joystick hoặc cơ chế đi lại tự do. Nhân vật mặc định ngồi tại bàn được phân công; người dùng chọn **Di chuyển đến...**, nhân vật tự tìm đường và thực hiện hoạt ảnh.
- Giám đốc và nhân viên đều là người chơi thật, cùng một văn phòng và một trạng thái thế giới dùng chung. Không dùng NPC giả làm người chơi thật.
- Giám đốc có phòng làm việc với vách kính nhìn ra khu nhân viên; có chế độ camera tổng quan phòng. Nhân viên thấy bản thân và đồng nghiệp trong cùng phòng. Mọi người thấy nhân vật khác dựa trên vị trí thực trong cảnh, không tạo các bản sao riêng theo vai trò.
- Giám đốc gọi nhân viên từ máy tính/bàn làm việc. Nhân viên nhận lời mời, có thể đồng ý, báo đang bận hoặc để sau. Khi đồng ý, nhân vật tự đi đến phòng giám đốc và ngồi tại chỗ tiếp khách. Hai người chat riêng.
- Gửi tin nhắn, hình ảnh và tệp đính kèm thật; khi ở vị trí trao đổi phù hợp, mô hình nhân vật cầm, trao và nhận tập tài liệu. Tệp chỉ xuất hiện cho thành viên được phép. Không cần di chuyển đến người nhận nếu chỉ gửi tệp qua máy tính.
- Bảng Emote mặc định đóng, đặt nút **Chọn trạng thái** ở góc phải. Nhấn nút mới mở bảng; Emote hiển thị trên đầu nhân vật và được đồng bộ. Các trạng thái cá nhân không tự ép người chơi rời chỗ, không có nhu cầu sinh tồn.
- Các địa điểm: bàn cá nhân, phòng giám đốc, phòng họp, khu nghỉ ngơi/ăn uống, nhà vệ sinh và khu vực ngoài trời. Điểm đến có chỗ đứng/ngồi rõ ràng và không xuyên vật thể.
- Ngôn ngữ mặc định: tiếng Việt. Ưu tiên trải nghiệm máy tính để bàn, vẫn kiểm tra giao diện ở màn hình nhỏ; không bắt buộc phát hành mobile native.
- V1 không có hệ thống kinh tế, tiền tệ, điểm năng suất, giám sát máy tính/hoạt động ngoài game, voice chat, công cụ tạo văn phòng tự do hay AI NPC.

### Các quyết định đề xuất, có thể thay đổi tại P00

- Tên repo: `gowork-office`.
- Stack: React + TypeScript + Vite, Three.js/React Three Fiber + Drei; Zustand cho client state; Supabase Auth, Postgres, Realtime, Storage; Vitest + React Testing Library + Playwright. Dùng dữ liệu điều hướng dạng waypoint/graph cho một văn phòng tĩnh; không cần engine vật lý phức tạp trong V1.
- Mô hình .glb/.gltf cách điệu, rig/animation có quyền sử dụng. Dùng hình khối ba chiều tự dựng làm placeholder khi chưa có tài sản 3D, ghi rõ trong báo cáo. Không lấy tài sản game khác hoặc tự tuyên bố tài sản miễn phí khi chưa kiểm tra giấy phép.
- Một văn phòng thử nghiệm có 1 giám đốc, 8 bàn nhân viên, 1 ghế tiếp khách; cấu hình số chỗ tập trung, không hardcode rải rác. Hỗ trợ cách ly dữ liệu nhiều văn phòng nếu tạo thêm.
- Tài khoản qua lời mời hoặc quản trị cấp vai trò; người dùng không được tự nâng quyền giám đốc. Môi trường dev có tài khoản thử nghiệm riêng, không đưa mật khẩu thật, service-role key hoặc cơ chế bypass lên client.
- Tệp riêng tư, giới hạn V1 đề xuất 10 MB/tệp; PDF, PNG, JPEG, WebP, DOCX, XLSX. Không tự động mở tệp không tin cậy; kiểm tra loại/kích thước ở phía server tin cậy và kiểm soát quyền đọc. Đính kèm nhạy cảm chỉ gửi cho người nhận đã chọn.
- Một tài khoản có một phiên điều khiển avatar chủ động trong cùng văn phòng; tab thứ hai chỉ quan sát hoặc phải nhận quyền điều khiển có xác nhận, nhằm tránh trùng nhân vật/lệnh.
- Chỉ tiêu hiệu năng nghiệm thu ban đầu (đo trên máy thử, ghi cấu hình): desktop 1080p mục tiêu >= 45 FPS trung vị trong văn phòng 9 người; tải scene sau đăng nhập <= 8 giây trên môi trường thử đã nêu; sự kiện trạng thái/chat <= 1 giây p95 trong mạng thử ổn định. Đây là mục tiêu cần đo, không phải kết quả đã đạt.

---

## B. Cách dùng tài liệu

1. Đặt file này tại gốc repository (hoặc cung cấp toàn bộ cho công cụ AI).
2. Mỗi lần chỉ sao chép **prompt chung** ở mục C + **một prompt phase** trong mục D, theo đúng P00 → P13. Nếu công cụ đã có file, có thể yêu cầu đọc nguyên tài liệu rồi chạy đúng phase.
3. Không chạy các phase tiếp theo khi phase hiện tại chưa nghiệm thu. Không nhập đồng thời nhiều prompt.
4. Sau mỗi phase, xem báo cáo, mở localhost, thực hiện checklist thủ công khi cần. Khi đồng ý, mới yêu cầu tạo checkpoint/commit và tiếp tục.
5. Nếu có lỗi, sử dụng prompt FIX ở mục E, chạy lại toàn bộ kiểm thử chịu ảnh hưởng. Không bỏ qua test để lấy màu xanh.
6. Tất cả thay đổi phải nằm trong repo hiện tại. Không tự ý ghi đè dự án, reset dữ liệu, mở rộng phạm vi, triển khai production hoặc push khi chưa được yêu cầu.

## C. PROMPT CHUNG – dán trước mọi phase

```text
Bạn là kỹ sư full-stack/game 3D và QA phụ trách GoWork Office – Làm việc đi!.
Đọc AGENTS.md, README, đặc tả V1, báo cáo phase trước và mã nguồn thực tế.
Chỉ làm phase được giao. Nếu repo trống, chỉ khởi tạo ở P00. Không tự ý hoàn thành phase sau.

QUY TRÌNH BẮT BUỘC:
1. Khảo sát git status, cấu trúc repo, môi trường/phiên bản dependency, cấu hình,
   schema/migration và tình trạng test hiện có. Bảo toàn thay đổi của người dùng.
2. Đưa ra kế hoạch ngắn: phạm vi, tệp sẽ sửa, rủi ro, yêu cầu và test case.
   Nếu phát hiện quyết định chưa rõ ảnh hưởng kiến trúc hoặc mất dữ liệu, hỏi trước.
3. Thực hiện code hoàn chỉnh trong phạm vi, không để nút giả, lỗi console bị che,
   TODO quan trọng hoặc mock giả làm tính năng thật. Nếu thiếu dịch vụ/tài sản,
   dùng dev fixture minh bạch và đánh dấu phần chưa thể nghiệm thu.
4. Mỗi tính năng mới phải có kiểm thử phù hợp: unit, integration và E2E nếu khả thi.
   Test phải kiểm tra kết quả, không chỉ kiểm tra nút xuất hiện.
5. Chạy lint, typecheck, unit, integration, E2E liên quan và build.
   Regression: chạy lại các test phase trước. Nếu không thể chạy, ghi BLOCKED/NOT RUN,
   lý do và cách thực hiện; không ghi PASS nếu chưa thực sự chạy.
6. Chạy localhost bằng lệnh được repo xác định. Dùng browser thật hoặc Playwright
   kiểm tra UI, console/pageerror, network lỗi, thao tác chuột/keyboard và 3D.
   Kiểm tra desktop 1920x1080, 1366x768, 1024x768; màn hình nhỏ 390x844
   (bố cục không vỡ, hoặc thông báo giới hạn thiết bị rõ ràng).
   Với multiplayer, dùng các browser context tách biệt cho giám đốc,
   ít nhất hai nhân viên; thực hiện cả luồng đồng thời và reconnect.
7. Rà soát từng điểm vào/ra: click nhanh, double-click, chọn sai, input rỗng/quá dài,
   refresh, back, mở nhiều tab, mất mạng, mạng chậm, hết phiên, truy cập trái quyền,
   điều hướng giữa các chức năng, lỗi API, tải scene lỗi, resource cleanup.
   Kiểm tra xung đột animation, avatar trùng, kẹt đường, ghế trùng, HUD che khuất,
   hiệu năng, accessibility cơ bản và bảo mật nếu liên quan.
8. Sửa nguyên nhân gốc của lỗi. Viết test tái hiện lỗi, kiểm thử lại phần sửa
   và chạy regression. Không vô hiệu hóa auth/RLS, không skip test để qua gate.
9. Lưu bằng chứng test: lệnh, exit code, kết quả số lượng PASS/FAIL/SKIP,
   ảnh/video hoặc trace khi có, browser console/network, phiên bản và môi trường.
   Không ghi thông tin xác thực, nội dung chat riêng hay tệp nhạy cảm vào log.
10. Cập nhật tài liệu và báo cáo docs/qa/Pxx.md, checklist docs/qa/traceability.md
    (ID yêu cầu → ID test → kết quả → bằng chứng), lỗi tồn đọng và rollback.
    Phân loại lỗi: P0 nghiêm trọng; P1 chức năng/bảo mật chính; P2 lỗi phụ;
    P3 thẩm mỹ. Có tiêu chí không tương đương với mức độ ưu tiên.
11. GATE: chỉ đề xuất PASS khi tất cả tiêu chí bắt buộc đã có bằng chứng PASS,
    lint/typecheck/build sạch, không còn P0/P1 hoặc lỗi vi phạm tiêu chí,
    regression đạt và không có test mới bị bỏ qua. P2/P3 ngoài tiêu chí bắt buộc
    phải ghi rõ và được người dùng chấp nhận. Thiếu môi trường/test bắt buộc
    thì BLOCKED, có lỗi thì FAIL. Không tự phê duyệt thay người dùng.
12. Kết thúc bằng báo cáo: đã làm gì, file thay đổi, localhost URL, tài khoản
    dev được tạo bằng cách an toàn (không in bí mật), cách tái hiện,
    ma trận test, lỗi/sửa, hạn chế, PASS/FAIL/BLOCKED, đề nghị nghiệm thu.
    Dừng tại đây. Chỉ commit/checkpoint hoặc sang phase sau khi người dùng duyệt.
```

### Chuẩn test và hồ sơ áp dụng toàn dự án

- Script chuẩn dự kiến: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:integration`, `npm run test:e2e`, `npm run build`, `npm run dev`. P00 xác thực/chỉnh script thực tế theo package manager đã chọn. Test không được trỏ vào database production.
- ID requirement: GW-Pxx-Ryy; ID test: GW-Pxx-Tyy. Mỗi criterion dưới đây phải có ít nhất một test hoặc kiểm tra thủ công có bằng chứng.
- Mỗi báo cáo ghi số hash commit hiện tại hoặc trạng thái working tree, cấu hình môi trường, test data, thời gian chạy và kết quả đo. Không đặt ngưỡng hiệu năng sau khi thấy kết quả chỉ để đạt.
- Phần tự động và phần thủ công tách biệt. Một screenshot không chứng minh được tính đồng bộ đa người dùng.

---

## D. Các prompt triển khai tuần tự

### P00 – Khởi tạo dự án và thiết lập quy trình QA

```text
PHASE P00 — Foundation & QA.
Tạo nền tảng GoWork Office từ repo hiện tại, không triển khai gameplay.
- Chốt kiến trúc, dependency tương thích, package manager, cấu trúc feature-based
  (app, features, game/scene, game/avatar, game/navigation, shared, services, tests).
- Khởi tạo React TypeScript Vite, route, shell tối giản tiếng Việt, error boundary.
- Thiết lập lint, typecheck, Vitest, integration runner, Playwright, CI build/test.
  Nếu thiếu backend ở P00, integration chỉ có smoke test hợp lệ và phải ghi rõ.
- Tạo .env.example không chứa giá trị bí mật, .gitignore, README hướng dẫn setup,
  docs/architecture.md, docs/spec.md, docs/qa/traceability.md, docs/qa/P00.md.
- Định nghĩa schema dự kiến, ranh giới trạng thái client/server, ma trận quyền,
  source of truth cho vị trí/avatar/chat, ước lượng tải và rollback.
- Kiểm tra repo không trống trước khi scaffold để không ghi đè.

TEST BẮT BUỘC:
T01: fresh install và chạy localhost; hiển thị tiêu đề và route cơ bản.
T02: lint, typecheck, unit smoke, integration smoke, E2E smoke, production build.
T03: trang 404/error boundary, console/network không lỗi ngoài dự kiến.
T04: kiểm tra cấu hình thiếu biến môi trường báo lỗi rõ; không lộ secret.
T05: cấu trúc thư mục, README, script CI và file test được xác nhận.
NGHIỆM THU: các lệnh có thật, app mở được, baseline QA tái lập, không gameplay giả.
Dừng để người dùng nghiệm thu P00.
```

### P01 – Không gian văn phòng 3D, camera và HUD

```text
PHASE P01 — Office Scene.
Tạo một không gian 3D nguyên bản, ưu tiên bố trí thực tế:
phòng giám đốc vách kính nhìn ra khu 8 bàn nhân viên, ghế tiếp khách, phòng họp,
khu nghỉ/ăn uống, toilet và ngoài trời; các lối di chuyển thông suốt.
- Sàn, tường, cửa, bàn, ghế, màn hình, vật liệu, ánh sáng, bóng tối ưu.
- Mỗi bàn/ghế/điểm tương tác có ID, tọa độ, hướng và vùng tiếp cận duy nhất.
- Gắn camera anchor tại bàn nhân viên và bàn giám đốc; chế độ preview tổng quan.
- HUD tối giản: tên dự án, thông tin vị trí; không tạo nút chức năng giả.
- Camera phối hợp với vách kính, tường, giới hạn orbit/zoom; xử lý resize và WebGL lỗi.
- Scene module hóa; tài sản tải đúng lifecycle, có fallback khi GLB lỗi;
  ghi nguồn/giấy phép tài sản, nếu placeholder thì nói rõ.

TEST:
T01: nhìn được khu nhân viên từ phòng giám đốc; không có vật liệu kính che toàn cảnh.
T02: tất cả bàn, ghế, đối tượng không chồng lấn; điểm đến nằm trên sàn, có lối đi.
T03: camera không xuyên tường/ghế, không mất mục tiêu khi xoay/zoom.
T04: các độ phân giải quy định, HUD không chặn camera ngoài vùng UI.
T05: asset 404, tải chậm, WebGL unavailable/context loss, refresh và unmount.
T06: đo FPS/tải scene baseline; rà console và ảnh chụp từng khu vực.
NGHIỆM THU: toàn bộ khu vực có hình học hợp lệ, scene dùng chung, camera ổn định.
Dừng.
```

### P02 – Nhân vật 3D, rig và ghế làm việc

```text
PHASE P02 — Avatar & Animation.
Xây dựng avatar 3D có rig phù hợp, avatar giám đốc và nhân viên trên cùng scene.
- Dùng asset nguyên bản hoặc được phép; có manifest animation clip và mapping.
- State machine avatar: seated_idle, typing, stand_up, idle, walk, sit_down,
  talk, handover_give, handover_receive, emote. Chỉ tạo clip thực tế phù hợp phase;
  clip chưa có không được báo hoàn thành, có thể chuẩn bị transition/fallback.
- Avatar mặc định ngồi vào ghế, căn đúng seat anchor, hướng về màn hình;
  thao tác gõ phím lặp tự nhiên. Camera góc nhìn thứ ba theo anchor nhân vật.
- Demo preview nhiều avatar local để kiểm tra hình ảnh, đánh dấu fixture,
  không tuyên bố đây là multiplayer. Không tạo WASD/joystick.
- Quản lý animation mixer, skeleton, clone, memory và tài nguyên khi rời scene.

TEST:
T01: avatar ngồi đúng ghế, không xuyên bàn/sàn, chân/tay hợp lý, camera đúng.
T02: clip typing/idle lặp và chuyển trạng thái không giật hoặc đóng băng.
T03: đứng/ngồi lại liên tục, không chạy hai animation xung đột, không trôi vị trí.
T04: 9 avatar preview độc lập, không dùng chung skeleton sai, không trùng ID.
T05: asset thiếu clip/rig, tải lỗi, cleanup mixer và re-mount.
T06: kiểm tra hình ảnh từ các góc, FPS và console.
NGHIỆM THU: nhân vật mặc định ngồi làm việc, avatar/animation độc lập; ghi rõ
clip nào còn dành cho phase di chuyển/tài liệu/emote. Không có điều khiển tự do.
Dừng.
```

### P03 – Tài khoản, cơ sở dữ liệu, văn phòng và phân quyền

```text
PHASE P03 — Auth & Data Model.
Tích hợp Supabase cho môi trường local/staging đã được cấu hình an toàn.
- Auth, session recovery/logout, profile, membership, office, seat assignment.
- Vai trò director và employee theo membership do server xác nhận.
  Thành viên không tự gán vai trò, tự đổi office hoặc chiếm ghế người khác.
- Migration có kiểm soát; seed dev idempotent (1 director, 8 employee thử nghiệm),
  không chạm database production; không ghi mật khẩu thật trong git/log.
- Thiết kế bảng/phụ trợ invites, messages, attachments, avatar state, occupancy
  và quyền truy cập cho các phase sau; thực hiện phần cần cho auth/membership.
- RLS cho từng bảng và từng thao tác; private storage sẽ kích hoạt ở P09.
  Không dùng service_role trên frontend, không tin role/officeId từ browser.
- Quy hoạch account/office switching rõ ràng, route khi chưa đăng nhập, role HUD.
  Mỗi membership đúng một chỗ ngồi mặc định hợp lệ, unique constraint thích hợp.

TEST:
T01: login thành công/sai mật khẩu/để trống; logout; refresh giữ phiên hợp lệ.
T02: direct URL trái quyền, sửa localStorage/role param, gọi API trái quyền bị từ chối.
T03: office A không đọc/sửa membership/seat của B; test cả hai chiều.
T04: race assign seat, duplicate membership, office full, role conflict.
T05: phiên hết hạn, account chưa được cấp membership, cấu hình backend lỗi.
T06: migration/seed trên DB test sạch, chạy lại an toàn; RLS kiểm bằng JWT từng role,
  không chỉ dùng service key; kiểm tra không secrets trong bundle.
NGHIỆM THU: có auth thật và quyền ở server/database; nếu chưa có Supabase test
được cấu hình, gate BLOCKED, không đánh dấu mock là hoàn tất.
Dừng.
```

### P04 – Multiplayer nền tảng, presence và đồng bộ avatar

```text
PHASE P04 — Realtime Multiplayer.
Đưa avatar vào thế giới chung theo office/membership từ P03.
- Snapshot ban đầu + realtime subscription riêng văn phòng, membership authorization;
  chính sách truy cập channel phù hợp, không broadcast xuyên office.
- Một avatar cho mỗi người chơi; online, reconnecting/offline, last-seen có TTL.
- Server/DB là nguồn sự thật cho dữ liệu bền vững; presence tạm thời không làm
  nguồn phân quyền. Đồng bộ state/revision, loại stale/duplicate events.
- Khi join, avatar ngồi tại bàn được phân công (trừ lần phục hồi session gần đây
  còn hợp lệ theo quy tắc); client khác thấy đúng người, ghế, vai trò, trạng thái.
- Một phiên điều khiển chủ động; tab khác quan sát/nhận quyền theo quy tắc.
- Camera giám đốc thấy khu nhân viên và tổng quan riêng; nhân viên theo avatar mình.
- Dọn subscription và timer khi logout/unmount/đổi office; rejoin resync.

TEST:
T01: giám đốc + 2 nhân viên ở 3 context thật nhìn thấy cùng avatar, ID và ghế.
T02: join/leave, refresh, mở lại tab, reconnect và mất mạng; không avatar ma.
T03: hai tab cùng account, 2 lệnh cạnh tranh, duplicate/stale revision.
T04: office A/B cách ly; forged actorId/roomId bị từ chối.
T05: vào đồng thời 9 phiên test, late join, snapshot có sự kiện đến đồng thời.
T06: kiểm tra UI/camera mỗi role; network latency đo, subscription cleanup.
NGHIỆM THU: multiplayer thật, không local fixture giả; 3 context và 9 phiên
được kiểm chứng; avatar không nhân bản hoặc để sai ghế.
Dừng.
```

### P05 – Di chuyển tự động theo điểm đến, ghế và va chạm

```text
PHASE P05 — Point-to-Destination Navigation.
Tạo nút Di chuyển đến... ở góc phải, menu các địa điểm đã định nghĩa.
- Waypoint graph có ID, tọa độ, lối qua cửa và vùng cấm; A*/Dijkstra tùy phù hợp.
  Kiểm tra route liên tục, không xuyên tường/bàn; giới hạn chuyển động/hướng.
- Luân chuyển: seated → stand_up → walking → arrival → sit/idle.
  Quay về bàn cá nhân. Không có WASD, teleport tùy ý hoặc di chuyển khi bấm trạng thái.
- Nguồn sự thật server xác thực điểm đến/quyền, reserve ghế nguyên tử,
  lưu command ID/revision và trạng thái; frontend nội suy từ đường đã xác thực.
  Xử lý timeout, hủy/chọn lại theo quy tắc nhất quán, release reservation.
- Điểm đứng thay thế khi ghế chung đầy; bàn cá nhân không bị người khác ngồi.
  Phòng giám đốc có vùng tiếp khách; hạn chế đi vào bàn riêng.
- Không gây deadlock nếu hai avatar gặp nhau; xử lý tránh nhau hoặc nhường đường.
- Đồng bộ tiến trình và final position, late join/reconnect khôi phục có kiểm tra.

TEST:
T01: đi từ mỗi bàn tới từng điểm đến hợp lệ và quay về, không xuyên vật thể.
T02: đứng/đi/ngồi đúng thứ tự; camera theo avatar, tốc độ nhất quán.
T03: bấm nhanh/double-click, đổi điểm giữa đường, hủy, cùng chọn ghế.
T04: đường bị chặn, ghế đầy, vị trí lỗi, command giả/tọa độ ngoài scene.
T05: refresh/mất mạng giữa đường, reconnect, session takeover, late join.
T06: 2-9 người di chuyển đồng thời, người khác thấy đúng vị trí; không kẹt/nhảy lung tung.
T07: menu đóng/mở, scroll, keyboard và không cho phím WASD di chuyển avatar.
NGHIỆM THU: tất cả địa điểm đã kiểm đường; server từ chối di chuyển không hợp lệ;
không kẹt/ghế trùng; trải nghiệm chỉ điều khiển bằng chọn điểm đến.
Dừng.
```

### P06 – Máy tính và tương tác theo vai trò

```text
PHASE P06 — Desk Interaction & Role HUD.
- Giám đốc khi ngồi máy tính có panel nhân viên trong phòng: tên, ghế, presence,
  trạng thái đã chia sẻ; tìm/chọn người, click avatar mở menu tương tác.
- Nhân viên có máy tính cá nhân và danh sách đồng nghiệp cùng văn phòng;
  không xem dữ liệu khác quyền, không triệu tập dưới danh nghĩa giám đốc.
- Camera tổng quan chỉ là cách quan sát scene game, không thu màn hình/mic/camera
  thật của người chơi. Nhân viên nhìn thấy avatar của mình và avatar khác.
- Chỉ bật thao tác đã có; hành động chat/triệu tập/gửi file sắp triển khai phải
  ẩn hoặc ghi rõ chưa khả dụng, không giả thông báo thành công.
- HUD gọn; nút chọn điểm đến ở phải, vùng click avatar/desk không click xuyên HUD.
  Khi đang ở nơi khác, trạng thái truy cập máy tính nhất quán (yêu cầu về bàn nếu cần).

TEST:
T01: director/employee HUD đúng vai trò và cập nhật khi online/offline.
T02: danh sách chính xác, tìm kiếm Unicode/rỗng, avatar chọn đúng ID.
T03: click bàn, avatar, HUD overlay, camera drag, không kích nhầm hành động.
T04: truy cập role panel/API bằng employee, office khác và guest bị từ chối.
T05: người dùng rời phòng/đăng xuất lúc đang được chọn; refresh panel.
T06: desktop nhỏ, popup overlay, tab/focus, Esc, không vỡ layout.
NGHIỆM THU: quan sát văn phòng và chọn đồng nghiệp đúng người/đúng quyền;
không có nút thông báo thành công giả. Dừng.
```

### P07 – Giám đốc triệu tập nhân viên và gặp mặt

```text
PHASE P07 — Summon & Meeting Workflow.
- Giám đốc chọn nhân viên tại máy tính, gửi yêu cầu gặp mặt.
- Server kiểm tra vai trò/membership/target; invite state machine:
  pending, accepted, busy, deferred, declined/cancelled, expired; trạng thái gặp
  mặt riêng: travelling, arrived, ended. Chống transition trái phép và gửi lặp.
- Nhân viên nhận popup realtime: Đồng ý, Đang bận, Để sau. Để sau lưu trạng thái
  và có cơ chế nhắc lại/phiên bản mới theo quy tắc rõ ràng; có thời hạn hợp lý.
- Đồng ý kích hoạt navigation P05 đến ghế tiếp khách nếu còn chỗ; không teleport;
  nếu ghế đầy/đường lỗi thì báo rõ, không báo đã đến. Giám đốc thấy tiến trình.
- Sau khi đến, hai avatar ngồi đối diện; kết thúc cuộc gặp giải phóng ghế,
  người chơi chọn quay về bàn. Không tự mở chat giả (P08 sẽ tích hợp).
- Notification đến đúng người, chỉ hiện thông tin cần thiết.

TEST:
T01: giám đốc gọi A, A nhận, B không nhận; A đồng ý, cả 3 thấy quá trình đến.
T02: busy/defer, expire/cancel, giám đốc/nhân viên offline hoặc đang đi.
T03: gọi 2 nhân viên tranh một ghế, gọi liên tục, double accept, cancel/accept race.
T04: tự gọi mình, employee giả director, target ngoài office, sửa inviteId.
T05: refresh/reconnect ở pending/travelling/arrived, khôi phục đúng.
T06: route lỗi, ghế đầy, kết thúc gặp, ghế được giải phóng, quay về.
NGHIỆM THU: toàn bộ vòng đời lời mời và gặp mặt có bằng chứng realtime;
không nhân viên nào tự bị di chuyển nếu chưa đồng ý. Dừng.
```

### P08 – Chat riêng và trò chuyện trong văn phòng

```text
PHASE P08 — Realtime Chat.
- Chat riêng giám đốc/nhân viên và nhân viên/nhân viên trong cùng office.
  Khi cuộc gặp đã arrived, hiển thị nút/mở đúng hội thoại của hai người.
- Sidebar chat có danh sách hội thoại hợp lệ, lịch sử phân trang,
  unread/read state, thời gian, gửi tin văn bản, lỗi gửi có retry.
- Tin nhắn server lưu bền vững, client optimistic nếu có đối soát; idempotency
  key, thứ tự theo server, phát realtime chỉ cho thành viên conversation.
- RLS chống đọc/gửi/sửa/xóa trái quyền, context office không đủ để đọc DM.
  Render text an toàn; không HTML thô; giới hạn độ dài và tốc độ gửi.
- Khu vực chat không che thao tác quan trọng; Enter gửi, Shift+Enter xuống dòng
  khi focus composer, Esc đóng; không điều khiển avatar khi nhập.
- Nếu có bubble chat trên đầu avatar, chỉ hiển thị nội dung riêng cho người nhận;
  không broadcast text DM cho người khác. Chat nhóm/office chỉ nếu được duyệt.

TEST:
T01: A gửi director; nội dung/thứ tự/lịch sử đúng ở hai context, B không đọc được.
T02: Unicode, emoji, xuống dòng, rỗng, message dài, XSS payload, text an toàn.
T03: gửi đồng thời, retry, double submit, reconnect, refresh, late history paging.
T04: forged sender/conversationId, office B, guest/session hết hạn bị chặn.
T05: cuộc gặp P07 mở đúng DM; kết thúc cuộc gặp không mất lịch sử.
T06: unread/read, popup, keyboard, focus, scroll, network lỗi; đo latency.
NGHIỆM THU: nhắn tin thật, lưu được lịch sử, không rò rỉ nội dung, không trùng tin.
Dừng.
```

### P09 – Gửi tệp, hình ảnh và trao tài liệu 3D

```text
PHASE P09 — Attachments & Document Handover.
- Tích hợp file/PDF/DOCX/XLSX/ảnh theo allowlist, giới hạn 10 MB/tệp theo cấu hình.
  Kiểm tra byte size, MIME/extension, chữ ký file phù hợp ở lớp server tin cậy;
  các dạng archive như DOCX/XLSX kiểm tra container hợp lệ và giới hạn xử lý.
  Không thực thi nội dung, không cho HTML/SVG/executable; không public bucket.
- Private Storage, metadata gắn đúng conversation/message, path khó đoán,
  quyền đọc/upload/download cho thành viên được phép; URL ngắn hạn nếu dùng.
  Không log URL ký hoặc tệp có dữ liệu nhạy cảm.
- Upload tiến độ/hủy/retry, xử lý file trùng tên, ảnh preview an toàn,
  tải xuống, finalize idempotent, cleanup tệp mồ côi nếu gửi message thất bại.
- Khi hai avatar ở vị trí trao phù hợp, người dùng có thể chọn Trao tài liệu;
  mô hình tập hồ sơ cầm trên tay, animation give/receive đồng bộ và cleanup prop.
  Khi gửi từ xa qua chat, gửi file bình thường (không ép di chuyển).
- Tệp tồn tại độc lập với animation. Hoạt ảnh lỗi không làm mất tệp đã gửi;
  không hiển thị metadata nhạy cảm trên vật phẩm 3D, không lộ DM cho người khác.
- Nếu chưa có giải pháp quét mã độc, ghi rõ hạn chế; cho phép tải tệp như
  attachment, không tự thực thi hay inline tài liệu không tin cậy.

TEST:
T01: gửi từng loại hợp lệ, preview ảnh, tải bản gốc kiểm hash trên client khác.
T02: file rỗng/quá giới hạn, định dạng cấm, giả MIME/đuôi, tên Unicode/path traversal.
T03: upload mất mạng/hủy/retry, double submit, message fail, orphan cleanup.
T04: đoán path, đổi attachmentId, direct storage URL, office/DM trái quyền.
T05: trao file tại chỗ: give/receive đúng người, prop không kẹt/xuyên bất thường.
T06: gửi từ xa không tự di chuyển; rời chỗ/ngắt kết nối giữa animation, timeout.
T07: nhiều file/tin đồng thời, preview lỗi, permissions, logout/hết hạn URL.
NGHIỆM THU: tệp thật chỉ người được phép lấy; thao tác trao hồ sơ 3D xác thực,
không mất dữ liệu, không lỗi nghiêm trọng. Dừng.
```

### P10 – Emote và trạng thái nhân vật

```text
PHASE P10 — Emote System.
- Nút Chọn trạng thái cố định góc phải HUD, mặc định bảng đóng.
- Nhóm Công việc: đang làm việc, suy nghĩ, cần hỗ trợ, gọi điện, đang họp, nghỉ.
  Nhu cầu cá nhân: khát nước, đói quá, mắc tiểu, đau bụng, muốn ra ngoài, buồn ngủ.
  Cảm xúc: vui, buồn, tức giận, cười, chào hỏi, vỗ tay.
- Click chọn: đóng panel, hiện icon/nhãn trên đầu avatar và cập nhật HUD.
  Trạng thái diễn tả do người dùng chia sẻ, không phải theo dõi sinh lý.
- Cho xóa/đổi trạng thái; status bền vững theo quy tắc và emote ngắn có TTL.
  Realtime cho cùng office, server validate allowlist, cooldown chống spam,
  version để không phục hồi emote cũ; không ép nhân vật rời chỗ.
- Animation ưu tiên an toàn với typing/walk/handover; emote không tương thích
  thì chỉ hiện icon hoặc xếp hàng có giới hạn, không làm sai vị trí.
- Render nhãn dễ đọc, tránh che avatar/HUD; xử lý camera xa, nhiều icon cùng lúc.

TEST:
T01: panel đóng mặc định, mở bằng nút, nhóm, chọn từng emote, đổi/xóa, Esc.
T02: A chọn, director/B thấy đúng trên avatar A, không nhầm avatar; office khác không thấy.
T03: chọn nhanh, spam, ID emote giả, stale event, TTL, late join/reconnect.
T04: đang ngồi, đi bộ, trao hồ sơ, đang họp đều không phá animation/navigation.
T05: nhiều emote, label dài, camera gần/xa, desktop nhỏ, keyboard/focus.
T06: refresh không lặp emote ngắn; logout/rejoin đúng quy tắc trạng thái.
NGHIỆM THU: đủ trạng thái yêu cầu, cập nhật đúng người realtime, không di chuyển
tự động chỉ vì đói/khát; giao diện góc phải không che chức năng chính. Dừng.
```

### P11 – Hoàn thiện trải nghiệm, chất lượng 3D và khả năng phục hồi

```text
PHASE P11 — Polish, Resilience & UX.
- Kiểm tra từng phòng, từng bàn, tất cả góc nhìn, mọi menu, overlay và tooltip.
  Đồng nhất UI tiếng Việt, trạng thái loading/empty/error, focus, contrast,
  reduced motion cho phần UI, thiết lập chất lượng 3D (thấp/trung bình/cao).
- Tối ưu texture, draw calls, instancing hợp lý, culling/distance label,
  limit DPR/shadow, animation loops và cleanup; không làm mất sự hiện diện
  của người chơi hoặc ẩn lỗi bằng cách bỏ tính năng.
- Recovery khi WebGL/context lost/backend timeout, network mất, stale state,
  hết token; nút retry, thông báo offline, resync sau reconnect.
- Mọi danh sách có dữ liệu rỗng, trạng thái đầy, dữ liệu Unicode; không có
  nút không chức năng hay icon lạc; bảo toàn các trải nghiệm trước.

TEST:
T01: visual review toàn bộ scene theo checklist từng phòng/9 chỗ, nhiều camera.
T02: full HUD/keyboard/focus/responsive 4 viewport, popup không che nhau.
T03: CPU/GPU/thời gian tải/FPS ở 1/3/9 người; ghi cấu hình và kết quả p50/p95 phù hợp.
T04: soak test >= 30 phút với join/leave/chat/emote/di chuyển; kiểm resource leak,
  số subscriptions, memory trend, console; không khẳng định kiểm leak nếu thiếu đo.
T05: mạng chậm/mất mạng, lỗi asset, retry, refresh ở từng trạng thái chính.
T06: regression P00–P10, kiểm screenshot/trace các lỗi đã sửa.
NGHIỆM THU: đạt mục tiêu đo đã chốt P00 hoặc báo FAIL/BLOCKED nếu chưa;
không hạ ngưỡng âm thầm, không đánh dấu mobile native đã hỗ trợ. Dừng.
```

### P12 – Kiểm thử tích hợp toàn hệ thống và kiểm tra bảo mật

```text
PHASE P12 — Full QA & Security Audit.
Không thêm feature. Đóng vai QA độc lập, đối chiếu mọi yêu cầu đã chốt A
và mọi tiêu chí phase trước với code/test/bằng chứng. Tạo ma trận truy vết.
- Kiểm đủ luồng login → bàn → director gọi → accept → đi phòng → chat →
  gửi ảnh/file → trao hồ sơ → emote → kết thúc → trở về → logout.
- Lặp với 3 người thật trong context độc lập; load test 9 phiên; 2 office cách ly.
- Kiểm thử role/membership, RLS phủ mọi CRUD/channels/storage, session/token,
  secrets/bundle/log, XSS, input injection, IDOR, forged actor/position, rate limit,
  upload trái quyền, URL expiry, replay, race, idempotency, offline/reconnect.
  Dùng dữ liệu và môi trường test được phép; không quét hệ thống bên ngoài.
- Đi từng ngóc ngách: tất cả địa điểm, điểm vào/ra, bàn, ghế, cửa, góc camera,
  mọi nút, từng menu emote, chat rỗng/dài, tệp, trạng thái tải/lỗi, resize,
  refresh/back, multi-tab, thao tác đồng thời, API lỗi và recovery.
- Kiểm tra dependency scan bằng công cụ phù hợp; phân loại phát hiện thật,
  không coi audit tự động là chứng nhận an toàn. Nếu scan không chạy, BLOCKED.
- Lập danh sách test chưa chạy, thử lại sau sửa lỗi, check migration/backup-restore
  trên môi trường test, đảm bảo không có thao tác phá hủy production.

TEST:
T01: full journey director/employee A/B với assertions cả ở client và dữ liệu server.
T02: toàn bộ security negative tests với token riêng; private chat/storage isolation.
T03: concurrency 9 phiên, ghế/invite/attachment races, phiên điều khiển và reconnect.
T04: visual/navigation coverage; test mọi điểm đến và menu theo requirement IDs.
T05: full automated suite, manual checklist, build, performance và soak tái đo.
T06: kiểm thử rollback/restore trên DB test, kiểm không secret trong kết quả CI.
NGHIỆM THU: 100% tiêu chí bắt buộc có PASS thật, không P0/P1, P2/P3 ngoài
tiêu chí có owner/biện pháp và duyệt; không tuyên bố phần chưa kiểm là đạt.
Dừng để người dùng nghiệm thu tổng thể.
```

### P13 – Nghiệm thu V1.0 và chuẩn bị phát hành

```text
PHASE P13 — Release Candidate & UAT.
- Kiểm tra P00–P12 đã được người dùng duyệt, không có gate FAIL/BLOCKED.
- Tạo release candidate local/staging, cấu hình production sample không secrets,
  hướng dẫn build/cấu hình Supabase, migration, storage policy, auth redirect,
  môi trường test/staging/prod tách biệt; checklist vận hành/rollback.
- Viết hướng dẫn người dùng: login, quan sát, di chuyển, gọi nhân viên,
  chat, gửi/nhận tài liệu, emote, quay lại bàn và logout.
- Tạo biên bản UAT, release notes, version V1.0.0 khi được duyệt, test report,
  danh sách hạn chế và known issues được chấp nhận.
- Chạy fresh install trên staging/test sạch, smoke full journey, kiểm tra backup
  và phục hồi test. Không publish production, không commit/push nếu chưa được duyệt.
- Nếu người dùng yêu cầu deploy sau đó, xác nhận hosting, biến môi trường,
  quyền và nơi lưu dữ liệu trước khi làm; smoke test sau deploy, rollback nếu lỗi.

TEST:
T01: cài đặt tái lập theo README, migration và seed test, build production.
T02: UAT bằng account test director + 2 employee, chạy toàn bộ luồng cốt lõi.
T03: auth/redirect, refresh route, WebGL, quyền, storage, network, logging trên RC.
T04: regression full suite, đối chiếu test report, không tồn đọng P0/P1.
T05: backup/restore và rollback có diễn tập test, tài liệu vận hành đầy đủ.
NGHIỆM THU: phát hành chỉ khi người dùng ký xác nhận; ghi rõ RC/staging hay
đã deploy thực tế. Không nói game production sẵn sàng nếu chưa kiểm môi trường đó.
Dừng.
```

---

## E. Prompt sửa lỗi / kiểm tra bổ sung sau mỗi lần triển khai

```text
FIX-Pxx — Chỉ sửa lỗi của phase hiện tại và lỗi hồi quy chịu ảnh hưởng.
Đọc docs/qa/Pxx.md, traceability và lỗi tôi cung cấp. Kiểm tra git status.
1. Tái hiện lỗi với steps, môi trường, actual/expected và evidence.
2. Phân tích nguyên nhân gốc phía client/scene/server/database/realtime nếu liên quan.
3. Tạo test tái hiện lỗi (RED), sửa nhỏ nhất có thể, test lại (GREEN).
4. Kiểm lại mọi trạng thái xung quanh lỗi: các role, refresh, reconnect, mở nhiều tab,
   click nhanh, edge case, quyền và animation; không hardcode để né lỗi.
5. Chạy lại lint, typecheck, unit, integration, E2E, build và regression các phase trước.
6. Mở localhost, kiểm browser console/network và ít nhất 3 context thật với lỗi
   multiplayer. Cập nhật ảnh/trace, báo cáo và ma trận truy vết.
7. Nếu còn lỗi hoặc chưa kiểm được, ghi FAIL/BLOCKED, không chuyển phase.
Nếu mọi tiêu chí đã PASS có evidence, đề nghị tôi nghiệm thu. Dừng.
```

## F. Mẫu báo cáo sau mỗi prompt (docs/qa/Pxx.md)

```markdown
# Báo cáo Pxx — [Tên phase]
- Ngày / môi trường / phiên bản:
- Commit hoặc working-tree status:
- Localhost URL:
- Phạm vi thực hiện:
- File thay đổi:
- Test data / browser contexts (không ghi bí mật):
- Lệnh đã chạy + exit code:
- UNIT: ... PASS / ... FAIL / ... SKIP / ... NOT RUN
- INTEGRATION: ...
- E2E: ...
- MANUAL: ...
- Lint / Typecheck / Build:
- Console / Network:
- FPS / latency / memory (nếu liên quan):

| ID yêu cầu | ID test | Môi trường / bước | Expected | Actual | Kết quả | Evidence |
|---|---|---|---|---|---|---|
| GW-Pxx-R01 | GW-Pxx-T01 | ... | ... | ... | PASS/FAIL/BLOCKED | ... |

| Bug ID | Mức | Tái hiện | Nguyên nhân | Sửa | Retest |
|---|---|---|---|---|---|
| ... | P0/P1/P2/P3 | ... | ... | ... | ... |

- Regression đã chạy:
- Test chưa chạy và lý do:
- Rủi ro/hạn chế/known issues:
- Cách rollback không phá dữ liệu:
- Hướng dẫn người dùng tự nghiệm thu:
- Gate đề xuất: PASS / FAIL / BLOCKED
- Xác nhận của người dùng: CHỜ DUYỆT / DUYỆT / TỪ CHỐI
- Phase tiếp theo: KHÓA cho đến khi được duyệt
```

## G. Mẫu xác nhận nghiệm thu của người dùng

```text
Tôi xác nhận đã xem báo cáo Pxx và kiểm tra localhost.
[Nghiệm thu / Chưa nghiệm thu]
Lỗi hoặc góp ý: [...]
Nếu nghiệm thu: tạo checkpoint/commit cục bộ cho Pxx (không push).
Sau đó mới thực hiện Pxx+1 theo prompt chung và đặc tả.
Nếu chưa nghiệm thu: chỉ chạy FIX-Pxx và báo cáo lại.
```

## H. Checklist bao phủ cuối V1

| Nhóm | Điều kiện bắt buộc |
|---|---|
| 3D / vật thể | Mọi khu vực có camera, đường đi, ghế hợp lệ; kiểm từng góc; lỗi tải có fallback |
| Avatar | Ngồi mặc định, camera third-person, animation không xung đột, không WASD |
| Multiplayer | 3 context độc lập và 9 phiên test; mỗi user một avatar; cách ly office |
| Điều hướng | Mọi điểm đến, chọn nhanh, hủy/reconnect, ghế đầy, không xuyên vật thể |
| Vai trò | Giám đốc quan sát khu nhân viên; nhân viên thấy bản thân/đồng nghiệp; quyền server |
| Triệu tập | Đúng người; chấp nhận/bận/để sau/hủy/hết hạn; chỗ tiếp khách an toàn |
| Chat | Lưu bền vững, realtime, lịch sử, retry, không lộ DM |
| Tệp / hồ sơ | Upload/download thật, private storage, kiểm loại/kích thước, animation trao nhận |
| Emote | Nút góc phải mặc định đóng; đủ nhóm; realtime; không tự ép hành động |
| Bảo mật | RLS, auth/session, storage, validate dữ liệu, race, rate-limit, secret scan |
| Phục hồi | Offline, refresh, multi-tab, lỗi API/WebGL, resync, rollback test |
| Hiệu năng | Đo ngưỡng đã chốt, soak test, không leak đã quan sát, ghi giới hạn phép đo |
| UX | Tiếng Việt, desktop, kích thước nhỏ, focus, loading/empty/error, không nút giả |
| Phát hành | Fresh install, UAT, regression, hướng dẫn chạy, báo cáo & người dùng duyệt |

**Nguyên tắc cuối:** Kiểm thử kỹ giảm rủi ro, không thể chứng minh phần mềm tuyệt đối không có lỗi. Chỉ được khẳng định các hành vi đã có bằng chứng kiểm thử trong đúng môi trường. Mỗi phase là một cổng chất lượng độc lập.
