# JavaScript: DOM, lưu trạng thái và hủy request

Mở thư mục bằng VS Code; với Node.js 24, chạy `node server.mjs`, mở http://localhost:4200. Hoặc dùng Live Server. Không mở file:// vì fetch và ES Module cần HTTP. Chạy unit test: `node --test state.test.mjs`.

1. Đọc state.mjs trước: normalizeTitle là hàm nhận dữ liệu chưa tin cậy; restoreTasks kiểm tra JSON, array, kiểu từng trường và ID trùng; toggleDone trả array mới.
2. Mở index.html. Form có ID để script chọn, name để đọc/gửi dữ liệu và label để người dùng hiểu. main script type=module chạy sau khi phân tích HTML.
3. Submit đi theo chuỗi: preventDefault → trim/validate → tạo record với ID ổn định → commit → storage → render. Console.log được dùng quan sát, return dùng trả dữ liệu.
4. Render dùng createElement/textContent. Nhập <b>Ôn CSS</b> phải hiện chữ nguyên dạng, không tạo thẻ b. Một listener trên ul dùng delegation cho cả nút được thêm sau.
5. Bộ lọc chỉ tạo danh sách dẫn xuất; không ghi mảng đã lọc đè lên dữ liệu gốc. Mỗi thao tác sửa/xóa tra ID, không tra vị trí trong danh sách đang lọc.
6. DevTools → Application → Local Storage: sửa study.tasks.v2 thành `{broken`, reload. App không được crash. Thử chuỗi JSON có record sai kiểu. Mẫu bỏ record sai; ứng dụng nghiệp vụ có thể chọn giữ bản sao và cho người dùng phục hồi.
7. Ô tìm kiếm dùng AbortController để hủy request trước, và sequence để không render kết quả cũ. Network → Slow 3G rồi gõ CSS → HTML. Chỉ kết quả HTML được hiển thị. Đổi tên catalog.json để thấy lỗi, đổi nội dung thành [] để thấy rỗng.

Bài tập: (1) thêm bộ lọc theo từ khóa; (2) thêm nút xuất JSON để sao lưu; (3) thêm test ID trùng và task thiếu done; (4) thay prompt sửa tên bằng form inline, quản lý focus sau lưu/hủy.

Đáp án định hướng: filter từ tasks và query; Blob + URL.createObjectURL để xuất, revoke sau dùng; JSON có hai ID giống nhau chỉ giữ record đầu; form inline có input lấy giá trị cũ và hai button type rõ ràng. Không dùng innerHTML cho nội dung nhập.

Nghiệm thu: thêm/sửa/xóa/đánh dấu, bộ lọc, reload, storage hỏng, quota bị từ chối có thông báo, request lỗi/rỗng/về muộn, unit test và kiểm tra bằng Tab/Enter. Dữ liệu localStorage chỉ thuộc origin này và không phải tài khoản có phân quyền.
