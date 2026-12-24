# Phạm vi V1 và trạng thái P00

Nguồn chi tiết: `GoWork_Office_V1_VibeCoding_VI.md` tại gốc repo. Tài liệu này tóm tắt quyết định kỹ thuật để tra cứu, không thay thế đặc tả.

V1 là game web 3D multiplayer văn phòng, góc nhìn thứ ba. Người chơi thật gồm giám đốc và nhân viên trong một scene chung. Nhân vật ngồi mặc định, di chuyển tự động qua điểm đến, không điều khiển WASD. Các luồng chính gồm quan sát, gọi nhân viên, gặp mặt, chat riêng, gửi tệp/trao tài liệu 3D và emote đồng bộ. Có 1 bàn giám đốc, 8 bàn nhân viên, 1 ghế tiếp khách; dữ liệu nhiều office phải cách ly. Tiếng Việt là mặc định.

Không thuộc V1: kinh tế, tiền tệ, giám sát ngoài game, voice chat, AI NPC, công cụ tự tạo văn phòng, mobile native. Mục tiêu bảo mật gồm quyền theo membership, RLS, Storage riêng tư, không để secret trong client. Mỗi phase P00–P13 cần bằng chứng kiểm thử và nghiệm thu riêng.

P00 có shell, route, error boundary, kiểm tra cấu hình môi trường, QA và tài liệu. P01 có scene văn phòng 3D tĩnh, camera quan sát và HUD vị trí. Hình khối nội thất là placeholder tự dựng, không có avatar/gameplay. P02 mới triển khai avatar và hoạt ảnh khi được giao.
