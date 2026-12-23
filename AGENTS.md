# Đặt phòng họp

## Giao diện chung

1. Thanh điều hướng trên cùng có ba mục theo thứ tự **Đặt phòng**, **Phòng họp**, **Lịch của tôi**. Gạch chân mục ứng với màn hình đang mở.
2. Dùng màu đỏ `#b3121b` cho nền nút chính, chữ và gạch chân của mục đang chọn. Chữ trên nút chính màu trắng.
3. Mọi danh sách dùng thẻ trắng bo góc, viền mảnh trên nền xám nhạt, không dùng bảng. Ở chiều rộng 1100 px, xếp ba thẻ mỗi hàng. Trên điện thoại, đọc được trọn thẻ mà không phải cuộn ngang.
4. Hiển thị ngày theo dạng `DD/MM/YYYY`. Ví dụ, ngày `2026-12-14` trong dữ liệu hiện thành `14/12/2026`.
5. Hai ảnh trong `docs/design` chỉ minh họa giao diện. Tên phòng và nội dung lịch phải khớp với dữ liệu ứng dụng. Không chép tên, ảnh hay bản ghi mẫu từ thiết kế.

## Phòng họp

6. Mỗi thẻ phòng hiện tên, sức chứa và các khung giờ đã đặt của mọi người theo ngày đang chọn. Nếu không có giờ nào đã đặt, hiện **Còn trống cả ngày**.
7. Bấm **Đặt phòng này** trên thẻ để mở biểu mẫu đã chọn sẵn phòng và ngày đang xem. Màn hình không có chức năng thêm, sửa hay xóa phòng.

## Lịch của tôi

8. Chỉ hiện lịch của Nam. Mỗi thẻ có tiêu đề cuộc họp, tên phòng, ngày và giờ bắt đầu–kết thúc theo dạng `09:00–10:00`.
9. Thẻ **Đã đặt** có nhãn xanh lá và nút **Hủy lịch** viền đỏ. Thẻ **Đã hủy** có nhãn xám và không còn nút hủy.
10. Bấm **Hủy lịch** phải hiện yêu cầu xác nhận. Nếu người dùng từ chối hoặc đóng hộp thoại, lịch vẫn ở trạng thái **Đã đặt**.
11. Sau khi xác nhận hủy, lịch vẫn xuất hiện với trạng thái **Đã hủy** kể cả khi tải lại trang. Khung giờ vừa hủy không còn nằm trong danh sách giờ đã đặt trên màn **Phòng họp** và có thể đặt lại.
