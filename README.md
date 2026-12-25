#BÀI TẬP

### Câu 1 (1 điểm): Phương thức lưu trữ dữ liệu cục bộ

Trong ứng dụng di động, có 3 phương thức lưu trữ dữ liệu cục bộ phổ biến:

**1. Lưu trữ khóa – giá trị (Key-Value)**

- Dữ liệu được lưu dưới dạng cặp khóa và giá trị.
- Ưu điểm: Dễ sử dụng, dễ lưu và đọc dữ liệu.
- Nhược điểm: Không phù hợp với dữ liệu lớn hoặc có cấu trúc phức tạp.
- Sử dụng để lưu thông tin người dùng, cài đặt ứng dụng và trạng thái đăng nhập.
- Ví dụ: AsyncStorage trong React Native.

**2. Lưu trữ bằng tệp (File Storage)**

- Dữ liệu được lưu vào các tệp như TXT, JSON hoặc hình ảnh.
- Ưu điểm: Có thể lưu nhiều loại dữ liệu, dễ sao lưu và khôi phục.
- Nhược điểm: Việc tìm kiếm và chỉnh sửa dữ liệu phức tạp hơn.
- Sử dụng để lưu ghi chú, hình ảnh và tài liệu.
- Ví dụ: expo-file-system.

**3. Cơ sở dữ liệu nhẹ (Database)**

- Dữ liệu được lưu theo dạng bảng gồm hàng và cột.
- Ưu điểm: Dễ quản lý, tìm kiếm và thực hiện các thao tác thêm, sửa, xóa.
- Nhược điểm: Cần thiết kế bảng và biết sử dụng câu lệnh SQL.
- Sử dụng trong ứng dụng quản lý sinh viên, sản phẩm và công việc.
- Ví dụ: SQLite.

### Câu 2 (1 điểm): Thiết kế mô hình dữ liệu trên thiết bị

Trước khi chọn phương thức lưu trữ, cần phân tích dữ liệu để biết ứng dụng cần lưu những thông tin gì, số lượng dữ liệu nhiều hay ít và cách sử dụng dữ liệu như thế nào.

Việc phân tích trước giúp chọn được cách lưu trữ phù hợp, dễ quản lý và tránh những lỗi không cần thiết.

Các bước thiết kế dữ liệu cơ bản:

1. Xác định ứng dụng cần lưu những thông tin gì.
2. Xác định các trường dữ liệu cần thiết.
3. Xác định kiểu dữ liệu cho từng trường.
4. Xác định mối quan hệ giữa các dữ liệu (nếu có).
5. Chọn phương thức lưu trữ phù hợp.

**Ví dụ:** Thiết kế dữ liệu cho ứng dụng ghi chú bằng SQLite:

| Tên trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Mã ghi chú |
| title | TEXT | Tiêu đề |
| content | TEXT | Nội dung |
| category | TEXT | Danh mục |
| updated_at | TEXT | Ngày cập nhật |

Trong đó, `id` dùng để phân biệt từng ghi chú.

Nhờ thiết kế dữ liệu rõ ràng, ứng dụng có thể dễ dàng thêm, sửa, xóa và tìm kiếm ghi chú.

### Câu 3 (1 điểm): Thao tác dữ liệu cục bộ

Các thao tác dữ liệu cục bộ thường gặp gồm:

- **Thêm (Create):** Thêm dữ liệu mới vào bộ nhớ.
- **Sửa (Update):** Chỉnh sửa thông tin đã lưu.
- **Xóa (Delete):** Xóa dữ liệu không còn sử dụng.
- **Tìm kiếm (Search):** Tìm dữ liệu theo tên hoặc từ khóa.

Việc tải dữ liệu từ bộ nhớ lên giao diện rất quan trọng vì giúp người dùng xem lại những thông tin đã lưu trước đó.

Khi dữ liệu thay đổi, giao diện cũng cần được cập nhật để hiển thị đúng thông tin mới nhất. Ví dụ, khi thêm một ghi chú mới thì ghi chú đó phải xuất hiện ngay trong danh sách mà không cần khởi động lại ứng dụng.

Trong React Native có thể sử dụng `useState` để quản lý dữ liệu trên giao diện và `AsyncStorage` để lưu dữ liệu trên thiết bị.

### Câu 4 (1 điểm): Đồng bộ dữ liệu giữa thiết bị và Server

Đồng bộ dữ liệu là quá trình trao đổi dữ liệu giữa thiết bị di động và máy chủ (Server) để dữ liệu ở hai nơi được cập nhật giống nhau.

Có 3 trường hợp thường gặp:

**1. Khi có mạng (Online):**

- Ứng dụng gửi dữ liệu lên Server.
- Nhận dữ liệu mới từ Server.
- Cập nhật dữ liệu trên thiết bị.

**2. Khi không có mạng (Offline):**

- Ứng dụng vẫn cho phép người dùng thêm, sửa và xóa dữ liệu.
- Dữ liệu được lưu tạm trên thiết bị.
- Khi có mạng trở lại, ứng dụng sẽ gửi dữ liệu lên Server.

**3. Khi mạng không ổn định (Bán ngoại tuyến):**

- Ứng dụng ưu tiên hiển thị dữ liệu đã lưu trên thiết bị.
- Khi có mạng thì tiến hành đồng bộ với Server.
- Nếu đồng bộ bị lỗi thì có thể thử lại sau.

**Cách xử lý khi dữ liệu bị xung đột:**

Có thể so sánh thời gian cập nhật của hai phiên bản dữ liệu và ưu tiên phiên bản mới hơn.

Ví dụ: Một ghi chú được chỉnh sửa trên hai thiết bị khác nhau. Ứng dụng sẽ kiểm tra thời gian chỉnh sửa để chọn dữ liệu mới nhất.

### Câu 5 (1 điểm): Vai trò của lưu trữ cục bộ trong ứng dụng thực tiễn

Lưu trữ cục bộ rất quan trọng trong ứng dụng di động vì giúp lưu dữ liệu trực tiếp trên thiết bị. Nhờ đó, người dùng vẫn có thể sử dụng một số chức năng ngay cả khi không có Internet.

Một số ứng dụng thực tế:

- **Lưu cấu hình:** Lưu tên người dùng, ngôn ngữ, chế độ sáng/tối và cỡ chữ.
- **Ứng dụng ghi chú:** Lưu tiêu đề, nội dung và danh mục để người dùng xem lại khi cần.
- **Danh sách công việc:** Lưu các công việc cần làm và trạng thái hoàn thành.
- **Dữ liệu tạm:** Lưu thông tin người dùng nhập khi mất kết nối mạng để tránh bị mất dữ liệu.

Lưu trữ cục bộ có những lợi ích như:

1. Giúp ứng dụng hoạt động khi không có Internet.
2. Tăng tốc độ đọc và hiển thị dữ liệu.
3. Giảm số lần kết nối đến Server.
4. Hạn chế mất dữ liệu khi ứng dụng bị đóng.
5. Giúp người dùng sử dụng ứng dụng thuận tiện hơn.

**Kết luận:**

Lưu trữ cục bộ là một phần quan trọng trong việc xây dựng ứng dụng di động. Nó giúp dữ liệu được lưu an toàn hơn, truy xuất nhanh và hỗ trợ ứng dụng hoạt động tốt ngay cả khi không có kết nối mạng.
