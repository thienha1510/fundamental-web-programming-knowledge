export const nativeBank = [
`Điểm vào của chương trình dùng để làm gì?|Bắt đầu luồng thực thi|Chỉ lưu đầu ra|Tự cài extension
Tệp nguồn chứa gì?|Câu lệnh người học viết|Chỉ phiên bản SDK|Tệp kết quả ảnh
Thông tin đầu tiên nên đọc khi biên dịch lỗi là gì?|Tên tệp và số dòng của lỗi đầu tiên|Thời gian hệ thống|Tên trình duyệt
Khi terminal tìm không thấy tệp, kiểm tra gì?|Thư mục hiện tại và tên tệp|Màu chữ terminal|Độ sáng màn hình
Kiểu int thường lưu gì?|Số nguyên trong miền hữu hạn|Văn bản tùy ý|Mọi phân số chính xác
Chia nguyên 7 cho 2 cho kết quả nào?|3|3.5|1
7 % 2 bằng bao nhiêu?|1|2|3
Điều kiện n >= 60 gồm những số nào?|60 và mọi số lớn hơn|Chỉ số lớn hơn 60|Chỉ đúng số 60
Trong for, cập nhật thường chạy khi nào?|Sau thân của mỗi lượt|Trước khởi tạo|Chỉ sau khi thoát vòng
Vòng while chạy khi nào?|Khi điều kiện còn đúng|Luôn đúng một lượt|Chỉ khi điều kiện sai
Muốn chọn điểm vừa ≥60 vừa ≤100 cần toán tử gì?|&&|Toán tử OR|Phép chia
Vì sao tổng khởi tạo bằng 0 trước vòng lặp?|Để tích lũy qua mọi lượt|Để đặt lại sau mỗi lượt|Để bỏ lượt đầu
Tham số của hàm là gì?|Tên nhận dữ liệu đầu vào|Bản in cuối chương trình|Cổng máy chủ
return có giá trị ảnh hưởng thế nào?|Trả giá trị và thoát hàm|Chỉ in lên màn hình|Tiếp tục dòng sau cùng hàm
Chỉ số đầu tiên của mảng là bao nhiêu?|0|1|-1
Mảng dài 3 có chỉ số cuối nào?|2|3|4
Trước khi đọc values[0] cần làm gì nếu mảng có thể rỗng?|Kiểm tra độ dài|Sắp xếp mảng|Đổi sang float
Tìm max trong mảng toàn số âm nên khởi tạo từ đâu?|Phần tử đầu tiên nếu mảng không rỗng|Luôn dùng 0|Luôn dùng 100
Một lượt qua n phần tử tăng thời gian theo gì?|Tỉ lệ tuyến tính O(n)|Không đổi O(1)|Luôn O(n²)
Hai ca nào tốt để phát hiện sai dấu >= 60?|59 và 60|80 và 81|1 và 5`,
`Đệ quy trực tiếp nghĩa là gì?|Hàm gọi lại chính nó|Luôn dùng vòng for|Gọi một API bên ngoài
Ca cơ sở đảm nhiệm gì?|Trả kết quả mà không gọi tiếp|Tăng độ sâu|Thay mọi tham số thành biến toàn cục
Vì sao nhánh đệ quy cần làm nhỏ bài toán?|Để tiến về điều kiện dừng|Để làm stack lớn hơn|Để biến hàm thành constructor
sumTo(0) trả 0, sumTo(n)=n+sumTo(n−1). sumTo(3) bằng gì?|6|3|0
0! bằng bao nhiêu?|1|0|Không xác định trong bài
Euclid với b khác 0 chuyển cặp (a,b) thành gì?|(b,a%b)|(a−1,b−1)|(a,a+b)
Vì sao phải kiểm tra b=0 trước khi a%b?|Vì không chia dư được cho 0|Vì khi b=0 luôn cần gọi thêm|Vì dấu % là boolean
Nếu n giảm 1 qua mỗi lời gọi, độ sâu stack thường là gì?|O(n)|O(1)|O(n²)
Đối tượng là gì?|Một thể hiện cụ thể của lớp|Tên gói cài đặt|Kiểu trả về của mọi hàm
Constructor được dùng lúc nào?|Khi tạo đối tượng|Chỉ khi xóa tệp|Sau mọi return
Trường private giúp gì?|Giới hạn truy cập trực tiếp|Buộc trường dùng toàn cục|Xóa trạng thái khi tạo object
Bất biến số dư không âm nên duy trì ở đâu?|Trong các phương thức thay đổi số dư|Trong định dạng đầu ra|Trong chú thích lớp
Hai bộ đếm khởi tạo riêng được kỳ vọng thế nào?|Trạng thái độc lập|Dùng chung một giá trị bắt buộc|Luôn kết thúc cùng số
Cách thử phương thức rút tiền nào có ý nghĩa?|Rút hợp lệ, rút âm, rút quá số dư|Chỉ rút đúng một số dương|Chỉ đọc tên phương thức
Quan hệ kế thừa thường mô tả điều gì?|Lớp con là một dạng của lớp cha|Lớp chứa có một đối tượng khác|Hai lớp trùng tên tệp
Box sở hữu Counter là quan hệ gì?|Hợp thành|Kế thừa bắt buộc|Đệ quy
Đa hình cho phép gì?|Cùng lời gọi chọn cách thực hiện theo đối tượng|Mọi lớp phải chung một thân hàm|Gộp mọi giá trị thành chuỗi
Hợp đồng kiểu nêu gì?|Các thao tác mà kiểu phải cung cấp|Thứ tự bộ cài|Nội dung mọi phương thức riêng tư
Tại sao dùng override hoặc chú thích tương ứng?|Để compiler kiểm tra chữ ký ghi đè khi ngôn ngữ hỗ trợ|Để buộc tệp thành công dù sai cú pháp|Để bỏ constructor
Khi Box.add gọi Counter.add, Box đang làm gì?|Ủy quyền thao tác|Tạo vòng lặp vô hạn|Khai báo một kiểu primitive`,
`Khi nào tìm nhị phân có thể áp dụng trực tiếp?|Dữ liệu đã sắp theo điều kiện tìm|Dữ liệu ngẫu nhiên bất kỳ|Chỉ có 1 phần tử
Tìm tuyến tính có chi phí xấu nhất là bao nhiêu?|O(n)|O(log n)|O(1)
Tìm nhị phân chia khoảng đều có chi phí bao nhiêu?|O(log n)|O(n²)|O(n)
Nếu values[mid] nhỏ hơn target trong mảng tăng, tìm tiếp ở đâu?|Phía phải|Phía trái|Luôn ngay tại mid
Tra theo khóa trong bảng băm thường tốn bao nhiêu trung bình?|O(1)|O(n²)|O(n log n)
Nếu cần giữ mảng ban đầu khi sắp xếp, làm gì?|Sắp trên bản sao|Sắp ngay dữ liệu gốc|Đổi thứ tự in thay cho sắp xếp
Khi đọc tệp theo đường dẫn tương đối, nó dựa vào đâu?|Thư mục làm việc của tiến trình|Phiên bản ngôn ngữ|Tên class đầu tiên
Ca nào nên thử cho chức năng đọc tệp?|Tệp hợp lệ, thiếu tệp và nội dung sai|Chỉ tệp hợp lệ|Chỉ đổi tên hàm
Sự khác nhau giữa lỗi biên dịch và ngoại lệ lúc chạy?|Lỗi biên dịch ngăn tạo chương trình chạy được|Ngoại lệ luôn được phát hiện trước khi chạy|Hai khái niệm cùng một trạng thái
Vì sao cần đóng stream?|Giải phóng tài nguyên khi dùng xong|Để tự đổi nội dung tệp|Để tăng điểm số
Stack dùng thứ tự gì?|Vào sau ra trước|Vào trước ra trước|Sắp tự động
Queue dùng thứ tự gì?|Vào trước ra trước|Vào sau ra trước|Chọn số lớn nhất trước
Trước khi đọc đỉnh stack cần kiểm tra gì?|Stack có phần tử|Stack chứa số âm|Stack có tên đúng chữ hoa
Khi gặp ngoặc đóng mà stack rỗng, chuỗi ở trạng thái nào?|Không hợp lệ|Hợp lệ|Chỉ sai khi độ dài lẻ
Khi duyệt xong chuỗi ngoặc hợp lệ, stack ở đâu?|Rỗng|Có đúng một ngoặc|Chứa mọi ký tự
Generics hoặc template giúp gì?|Dùng cấu trúc với kiểu phần tử cụ thể|Bỏ kiểm tra kiểu mọi nơi|Chuyển mọi dữ liệu thành văn bản
Cách tách chương trình báo cáo nào giúp kiểm thử?|Tách đọc dữ liệu, tính và xuất|Gộp hết vào một đoạn I/O khó gọi lại|Chỉ ghi hướng dẫn bằng chú thích
Để phát hiện lệch mốc đậu ở 60, cần ca nào?|59 và 60|99 và 100|1 và 2
Để kiểm tra đầu vào rỗng, kết quả dự kiến của đếm số đạt là gì?|0|1|Phải ném lỗi trong mọi trường hợp
Tại sao cần ghi đầu ra mong đợi cùng lệnh chạy?|Người khác có thể tái hiện và đối chiếu|Để thay thế mã nguồn|Để buộc compiler bỏ qua cảnh báo`,
];
export const sqlBank = [
`SQL là gì?|Ngôn ngữ truy vấn và thao tác dữ liệu|Tên duy nhất của một cơ sở dữ liệu|Một công cụ biên dịch C++
PostgreSQL đóng vai trò gì trong bài?|Hệ quản trị thực thi SQL|Tên bảng mẫu|Kiểu dữ liệu text
SELECT chọn gì?|Cột hoặc biểu thức cần trả|Chỉ cổng server|Chỉ tên bảng
FROM cung cấp thông tin gì?|Nguồn dữ liệu|Số hàng tối đa|Thứ tự giảm dần
AS minutes có tác dụng gì?|Đặt tên cột kết quả|Đổi schema của bảng|Xóa cột gốc
Khóa chính có vai trò gì?|Nhận diện mỗi hàng|Gom mọi hàng vào một nhóm|Tự thay thế WHERE
SELECT 12 * 5 trả số nào?|60|17|125
Mệnh đề nào bảo đảm thứ tự kết quả?|ORDER BY|FROM|AS
WHERE giữ hàng với điều kiện nào?|TRUE|FALSE|UNKNOWN
Dùng gì để tìm score chưa chấm?|score IS NULL|score = NULL|score = 0
NULL và số 0 khác ra sao?|NULL là thiếu giá trị còn 0 là số|Hai giá trị luôn bằng nhau|NULL được tự đổi thành 0 trong WHERE
LIKE 'J%' chọn chuỗi nào?|Bắt đầu bằng J|Chỉ một chữ J luôn|Kết thúc bằng J
BETWEEN 1 AND 3 bao gồm giá trị nào?|1, 2 và 3|Chỉ 2|1 và 2
Toán tử nào yêu cầu cả hai điều kiện đúng?|AND|OR|AS
Kiểu sắp xếp nào đưa số lớn lên trước?|DESC|ASC|OFFSET
Vì sao phá hòa bằng id khi phân trang?|Để thứ tự giữa các hàng đồng hạng ổn định|Để lọc NULL|Để giảm kích thước bảng
OFFSET 3 thay đổi gì?|Bỏ ba hàng đầu của kết quả đã sắp|Lấy đúng ba hàng đầu|Đổi id lên ba đơn vị
FETCH FIRST 2 ROWS ONLY lấy gì?|Tối đa hai hàng|Hàng thứ hai duy nhất|Mọi hàng sau hàng thứ hai
CASE chọn nhánh WHEN nào?|Nhánh đúng đầu tiên|Nhánh sai cuối cùng|Tất cả nhánh đúng cùng lúc
Nếu fee=0 và CASE WHEN fee=0 THEN 'free', kết quả là gì?|free|0|NULL`,
`INNER JOIN giữ hàng nào?|Hàng khớp điều kiện nối|Mọi hàng bên trái|Mọi cặp không xét khóa
LEFT JOIN giữ gì?|Mọi hàng bên trái|Chỉ hàng khớp ở hai bên|Chỉ hàng không khớp
Cột bên phải ở một hàng trái không khớp mang gì?|NULL|0|Chuỗi rỗng
Điều kiện nối c.id với e.course_id thể hiện quan hệ gì?|Id khóa và khóa ngoại đăng ký|Hai tên giống nhau|Hai điểm bằng nhau
Bí danh e trong enrollments e giúp gì?|Chỉ rõ cột thuộc bảng nào|Gán quyền ghi mới|Đặt tên database
NOT EXISTS kiểm tra gì?|Truy vấn con không trả hàng|Cột tìm thấy có bằng 0|Bảng không có schema
WHERE loại NULL sau LEFT JOIN có thể gây gì?|Làm mất hàng vốn được giữ ở bên trái|Tự tạo thêm bản ghi|Đổi cột chữ thành số
COUNT(*) đếm gì?|Mọi hàng kết quả|Chỉ cột không NULL|Mọi bảng trong schema
COUNT(score) bỏ gì?|Giá trị NULL|Điểm 0|Điểm thấp hơn 60
GROUP BY course_id dùng khi nào?|Cần tổng hợp riêng theo từng khóa|Chỉ cần thay tên cột|Muốn xóa bản ghi trùng lập tức
Muốn lọc nhóm theo COUNT(*) dùng gì?|HAVING|WHERE trực tiếp trên COUNT|ORDER BY
Trong LEFT JOIN, đếm khóa ngoại khi không có hàng khớp ra gì?|0|1|NULL
AVG bỏ qua giá trị nào?|NULL|0|1
INSERT INTO ... VALUES thực hiện gì?|Thêm hàng|Cập nhật hoặc xóa toàn bảng|Chỉ đọc giá trị
UPDATE thiếu WHERE làm gì?|Thay đổi mọi hàng trong bảng|Chỉ thay hàng đầu|Không thay hàng nào
Lệnh nào thay score đang có?|UPDATE với SET|SELECT với AS|ORDER BY
DELETE có WHERE giúp gì?|Giới hạn hàng sẽ bị xóa|Xóa toàn bộ schema|Chỉ ẩn hàng trong giao diện
Khóa ghép enrollment gồm student_id,course_id. Sửa một hàng nên lọc thế nào?|Dùng cả hai cột khóa|Chỉ dùng score|Luôn dùng một cột tùy ý
Sau UPDATE, cách xác nhận đơn giản là gì?|Đọc lại đúng hàng với SELECT|Xóa bảng rồi xem|Đổi pgAdmin sang chế độ tối
Trước khi DELETE, cách suy ra hàng bị tác động là gì?|SELECT với cùng WHERE|Chạy EXPLAIN trên bảng khác|Chỉ nhìn tên bảng`,
`Truy vấn con vô hướng trả gì?|Một giá trị|Luôn nhiều cột|Một quyền truy cập
EXISTS trả đúng khi nào?|Truy vấn con có ít nhất một hàng|Mọi cột đều kiểu int|Tổng bằng 0
CTE trong SQL bắt đầu bằng từ nào?|WITH|CREATE ROLE|GRANT
Hàm cửa sổ khác GROUP BY ở điểm nào?|Có thể giữ từng hàng chi tiết|Luôn gộp thành một hàng mỗi nhóm|Phải tạo bảng thật
PARTITION BY có tác dụng gì?|Chia các hàng theo nhóm tính cửa sổ|Xóa hàng lặp|Thay khóa chính
ORDER BY trong OVER ảnh hưởng gì?|Thứ tự tính trong cửa sổ|Tự bảo đảm thứ tự hiển thị cuối|Loại giá trị NULL
ROW_NUMBER tính gì?|Số thứ tự riêng từng hàng trong cửa sổ|Tổng lũy kế tiền|Tổng số cột
Nhánh neo của CTE đệ quy là gì?|Tập kết quả bắt đầu|Các bảng bị xóa|Chỉ số đầu cuối của phân trang
Duyệt cây từ cha tới con cần nối cột nào?|parent_id của con với id của cha|id của con với id của cha|cost của con với id của cha
Để ghi độ sâu của node con, tính thế nào?|depth cha cộng 1|depth gốc luôn bằng 9|Giảm depth khi đi xuống
Đồ thị có vòng cần tính đến gì khi đệ quy?|Phát hiện nút lặp hoặc giới hạn độ sâu|Luôn dùng UNION ALL vô điều kiện|Chỉ tắt ORDER BY
PRIMARY KEY yêu cầu gì?|Khóa duy nhất và không NULL|Khóa luôn là text|Có thể trùng nếu khác thứ tự
FOREIGN KEY làm gì?|Ràng buộc liên kết tới khóa đích|Đổi dữ liệu sang JSON|Xóa index
BEGIN thường mở gì?|Transaction|Truy vấn con|Quyền đọc bảng
Sau khi hai bước ghi đều thành công, xác nhận bằng gì?|COMMIT|ROLLBACK|WHERE
SAVEPOINT hỗ trợ điều gì?|Quay lại một mốc trong giao dịch|Tạo thêm một database|Thay cho index
EXPLAIN cho biết gì?|Kế hoạch thực thi truy vấn|Toàn bộ nội dung tất cả bảng|Mật khẩu server
Index có chi phí nào?|Tốn lưu trữ và có thể làm ghi chậm hơn|Mọi truy vấn đều trở thành O(1)|Không dùng thêm dung lượng
Báo cáo phải giữ học viên chưa đăng ký. Bắt đầu bằng gì?|Students LEFT JOIN enrollments|Enrollments INNER JOIN students|ORDER BY score trước JOIN
Khi đếm lượt chưa chấm, vì sao kiểm tra khóa ngoại có hàng thật?|Hàng LEFT JOIN không khớp cũng có score NULL|Để biến mọi NULL thành 1|Để xóa nhóm có nhiều học viên`,
];
