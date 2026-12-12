# Nhiệm vụ 14 – Tự động tổng hợp việc làm CNTT

Dự án dùng **n8n** để tìm tin tuyển dụng trên **JobOKO**, ưu tiên việc làm CNTT tại TP.HCM. Bot Telegram gửi bản tin lúc **19:00 mỗi ngày theo giờ Việt Nam**. Mỗi tin hiển thị tên vị trí, công ty và liên kết **Xem thêm** dẫn đến bài tuyển dụng.

Workflow bắt đầu từ hai trang tìm kiếm về kiểm thử phần mềm và lập trình web. Hệ thống đọc từng bài để kiểm tra thông tin, chọn tin đăng trong 14 ngày gần đây và đối chiếu [lịch sử gửi](data/viec-lam.csv) để tránh gửi trùng. Nếu lượt kiểm tra hoàn tất mà chưa tìm thấy việc làm mới, bot sẽ thông báo trong chat.

## Chạy nhanh

1. Mở Docker Desktop. Tại thư mục chứa `compose.yaml`, chạy lệnh sau.

   ```sh
   docker compose up -d
   ```

2. Mở [n8n](http://localhost:5678). Nếu chưa có workflow, dùng **Import from File** để nhập [tệp workflow](workflows/job_search_automation.json).
3. Trong node **Cấu hình**, nhập Chat ID của bot. Trong **Gửi tóm tắt Telegram**, chọn Telegram credential và bật node. Gửi `/start` cho bot, rồi chọn **Execute workflow** để chạy thử.
4. Chọn **Publish** để bật lịch 19:00. Máy cần bật, có Internet và n8n phải đang chạy khi đến giờ.

## Báo cáo và minh chứng

Lượt chạy thử thủ công ngày **12/12/2026** đã gửi thành công **6 việc làm mới từ JobOKO**.

- [Ảnh lịch 19:00 đã bật trong n8n](images/08-n8n-lich-19h-da-bat.jpg)
- [Ảnh bản tin thử trên Telegram](images/09-telegram-6-viec-lam-joboko.jpg)
