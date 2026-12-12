# Nhiệm vụ 14 – Tự động tổng hợp việc làm CNTT

Dự án dùng **n8n** để tìm tin tuyển dụng trên **JobOKO**, ưu tiên việc làm CNTT tại TP.HCM. **GitHub Actions** chạy workflow theo lịch **07:00 mỗi ngày theo giờ Việt Nam**, kể cả khi máy cá nhân tắt. GitHub đôi khi có thể bắt đầu lượt chạy muộn hơn giờ đặt lịch.

Workflow bắt đầu từ hai trang tìm kiếm về kiểm thử phần mềm và lập trình web. Hệ thống đọc từng bài, lọc tin phù hợp trong 14 ngày gần nhất và đối chiếu [lịch sử gửi](#lịch-sử-gửi-trên-github) để tránh gửi trùng. Tin đăng sau lượt chạy buổi sáng vẫn có thể được gửi vào sáng hôm sau. Bản tin Telegram có tiêu đề **💼 BẢN TIN VIỆC LÀM CNTT**. Khi có tin mới, bản tin liệt kê vị trí, công ty và liên kết **Xem thêm**. Nếu lượt kiểm tra hoàn tất mà chưa có tin mới phù hợp, bot gửi thông báo trên Telegram.

## Tiêu chí lọc việc làm

- Nhận diện việc làm CNTT qua chức danh và thông tin ngành nghề. Ưu tiên TP.HCM và chấp nhận việc từ xa.
- Sắp xếp từ mới đến cũ, đánh dấu tin trong 24 giờ và tin trên 24 đến 48 giờ. Các tin chưa gửi còn lại trong 14 ngày gần nhất nằm phía sau.
- Bỏ qua tin hết hạn, thiếu hạn hoặc có hạn không hợp lệ. Hiển thị cảnh báo kèm ngày hết hạn nếu còn tối đa 72 giờ.
- Nếu nguồn chỉ ghi ngày, tính ngày đăng từ đầu ngày và hạn ứng tuyển đến hết ngày theo giờ Việt Nam.
- Lọc trùng theo mã tin JobOKO. Khi không còn tin mới phù hợp sau khi kiểm tra, bot gửi “Hôm nay không có tin việc làm mới phù hợp.”

Chạy `node scripts/test-job-filters.mjs` để kiểm tra bộ lọc bằng dữ liệu mẫu mà không gửi Telegram.

## Lịch sử gửi trên GitHub

Mỗi lượt gửi hằng ngày tải bản lưu mới nhất trong **Actions → JobOKO to Telegram → Artifacts → job-search-history**. Sau khi chạy thành công, workflow lưu lại cả `viec-lam.csv` và `last-daily-run.txt` trong một artifact mới có thời hạn 30 ngày. Workflow chỉ có quyền đọc kho mã và không tạo commit.

Khi chưa có artifact hoặc tất cả bản lưu đã hết hạn, workflow dùng dữ liệu gốc trong `data/` trên nhánh mặc định. Nếu xóa hết artifact sớm, tin đã gửi trong 14 ngày gần nhất có thể xuất hiện lại. Nếu tải bản lưu gặp lỗi, workflow dừng trước khi gửi.

Để khởi tạo hoặc kiểm tra bản lưu mà không gửi Telegram, chọn **Run workflow → Initialize or verify history without sending Telegram** và bỏ chọn **Preview**.

## Chạy tự động trên GitHub

[Workflow GitHub Actions](.github/workflows/job-search.yml) trên nhánh `main` được lên lịch chạy một lần mỗi ngày lúc **07:00** theo giờ Việt Nam. Mỗi lượt chạy thông thường ghi dấu đã kiểm tra và lưu các tin đã gửi vào CSV trên GitHub. Sử dụng [trang Actions](https://github.com/thanhnhunghuynhthi/Automation-Job-Search/actions/workflows/job-search.yml) để xem kết quả.

Nếu cài trên một repo khác, bật GitHub Actions và đưa workflow vào nhánh mặc định. Trong **Settings → Secrets and variables → Actions**, tạo hai **Repository secrets** sau.

- `TELEGRAM_BOT_TOKEN` là token bot do BotFather cấp.
- `TELEGRAM_CHAT_ID` là ID của cuộc trò chuyện nhận bản tin.

Mở cuộc trò chuyện với bot và gửi `/start` một lần để bot có thể nhắn cho bạn. Lệnh này mở cuộc trò chuyện. Các lượt tìm việc được kích hoạt từ GitHub Actions hoặc theo lịch.

## Chạy thử và xem bản tin

1. Vào **Actions → JobOKO to Telegram → Run workflow**.
2. Bật **Preview jobs from the last 14 days without updating history** để xem các tin phù hợp trong 14 ngày gần nhất, kể cả tin đã gửi. Bản tin thử dùng CSV tạm để giữ nguyên lịch sử gửi hằng ngày.
3. Bấm **Run workflow** và mở cuộc trò chuyện với bot trên Telegram để xem bản tin.

Bỏ chọn tùy chọn trên nếu muốn chạy như lịch 07:00, có lọc trùng và cập nhật lịch sử gửi. Lượt chạy sẽ bỏ qua nếu hôm đó đã kiểm tra xong.

## Chạy n8n trên máy

Mở Docker Desktop rồi chạy lệnh sau tại thư mục chứa `compose.yaml`.

```sh
docker compose up -d
```

Mở [n8n](http://localhost:5678) và dùng **Import from File** để nhập [workflow n8n](workflows/job_search_automation.json). Trong node **Cấu hình**, điền Chat ID. Trong node **Gửi tóm tắt Telegram**, chọn Telegram credential rồi bật node. Bấm **Execute** để chạy thủ công. Khi đã dùng lịch trên GitHub, hãy để workflow cục bộ ở trạng thái chưa xuất bản để tránh gửi hai bản tin.
