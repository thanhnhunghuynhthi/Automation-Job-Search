# Nhiệm vụ 14 – Tự động tổng hợp việc làm CNTT

Dự án dùng **n8n** để tìm tin tuyển dụng trên **JobOKO**, ưu tiên việc làm CNTT tại TP.HCM. **GitHub Actions** chạy workflow theo lịch **07:00 mỗi ngày theo giờ Việt Nam**, kể cả khi máy cá nhân tắt. GitHub đôi khi có thể bắt đầu lượt chạy muộn hơn giờ đặt lịch.

Workflow bắt đầu từ hai trang tìm kiếm về kiểm thử phần mềm và lập trình web. Hệ thống đọc từng bài, chỉ giữ tin đăng trong ngày theo giờ Việt Nam và lọc theo tiêu chí tuyển dụng và đối chiếu [lịch sử gửi](data/viec-lam.csv) để tránh gửi trùng. Bản tin Telegram có tiêu đề **💼 BẢN TIN VIỆC LÀM CNTT**. Khi có tin mới, bản tin liệt kê vị trí, công ty và liên kết **Xem thêm**. Nếu lượt kiểm tra hoàn tất mà chưa có tin mới phù hợp, bot gửi thông báo trên Telegram.

## Chạy tự động trên GitHub

Repo này đã có [workflow GitHub Actions](.github/workflows/job-search.yml) trên nhánh `main`. Lịch chính là **07:00** và có lượt dự phòng lúc **07:15** nếu chưa hoàn tất kiểm tra việc làm trong ngày. Mỗi lượt chạy thông thường ghi dấu đã kiểm tra và lưu các tin đã gửi vào CSV trên GitHub. Sử dụng [trang Actions](https://github.com/thanhnhunghuynhthi/Automation-Job-Search/actions/workflows/job-search.yml) để xem kết quả.

Nếu cài trên một repo khác, bật GitHub Actions và đưa workflow vào nhánh mặc định. Trong **Settings → Secrets and variables → Actions**, tạo hai **Repository secrets** sau.

- `TELEGRAM_BOT_TOKEN` là token bot do BotFather cấp.
- `TELEGRAM_CHAT_ID` là ID của cuộc trò chuyện nhận bản tin.

Mở cuộc trò chuyện với bot và gửi `/start` một lần để bot có thể nhắn cho bạn. Lệnh này mở cuộc trò chuyện. Các lượt tìm việc được kích hoạt từ GitHub Actions hoặc theo lịch.

## Chạy thử và xem bản tin

1. Vào **Actions → JobOKO to Telegram → Run workflow**.
2. Bật tùy chọn **Include previously sent jobs without updating history** để bản tin thử có thể hiện lại các tin phù hợp đăng trong ngày mà bot đã gửi. Chế độ này dùng CSV tạm nên lịch sử gửi hằng ngày vẫn được giữ nguyên.
3. Bấm **Run workflow** và mở cuộc trò chuyện với bot trên Telegram để xem bản tin.

Bỏ chọn tùy chọn trên nếu muốn chạy như lịch 07:00, có lọc trùng và cập nhật lịch sử gửi. Lượt chạy sẽ bỏ qua nếu hôm đó đã kiểm tra xong.

## Chạy n8n trên máy

Mở Docker Desktop rồi chạy lệnh sau tại thư mục chứa `compose.yaml`.

```sh
docker compose up -d
```

Mở [n8n](http://localhost:5678) và dùng **Import from File** để nhập [workflow n8n](workflows/job_search_automation.json). Trong node **Cấu hình**, điền Chat ID. Trong node **Gửi tóm tắt Telegram**, chọn Telegram credential rồi bật node. Bấm **Execute** để chạy thủ công. Khi đã dùng lịch trên GitHub, hãy để workflow cục bộ ở trạng thái chưa xuất bản để tránh gửi hai bản tin.
