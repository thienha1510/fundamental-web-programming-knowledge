import { trackTasks } from './tracks/index.js';
import { practiceFor as original } from './practice-legacy.js';
import { legacy } from './labs/author.js';
import html from './labs/html.js';
import javascript from './labs/javascript.js';
import nextjs from './labs/next.js';
import nodejs from './labs/node.js';
import postgresql, { sqlChecks } from './labs/sql.js';

export const passingScore = 90;
export const practiceLevels = ['Dễ', 'Trung bình', 'Khó'];
const tracks = { 'html-css': html, javascript, nextjs, nodejs, postgresql };
const htmlSemantics = {
  '01': [['Tiêu đề chính trong article', 'article h1', 'Trang đầu tiên'], ['Đoạn văn trong article', 'article p', 'Tôi đang học HTML.']],
  '02': [['Vùng điều hướng', 'header nav a', ['Tổng quan', 'Bài học']], ['Đích liên kết', 'nav a[href="#lessons"]'], ['Mục bài học', 'main section#lessons h1', 'Lộ trình của tôi'], ['Danh sách', 'main section#lessons ul li', ['HTML','CSS']]],
  '03': [['Nhãn email', 'form label[for="email"]', 'Email đăng ký'], ['Email bắt buộc', 'form input#email[name="email"][type="email"][required]'], ['Nút gửi', 'form button[type="submit"]', 'Gửi đăng ký']],
};
const followUps = {
  'html-css': {
    '01': ['Đặt cả hai phần tử bên trong article.', 'Đối chiếu chữ, dấu câu và thứ tự hai dòng với mẫu.'],
    '02': ['Tạo vùng header và main trước, rồi thêm nội dung bên trong.', 'Kiểm tra href="#lessons" có cùng tên với id của section.'],
    '03': ['Gán type email và required cho ô nhập, type submit cho nút.', 'Đối chiếu for và id, sau đó kiểm tra ba phần theo mẫu.'],
    '04': ['Đặt padding và màu chữ ở quy tắc chung .note.', 'Đối chiếu hai nền và giữ quy tắc #intro riêng cho đoạn đầu.'],
    '05': ['Đặt padding, viền và background trong .card.', 'Đối chiếu cạnh phải của hộp để kiểm tra width thực tế.'],
    '06': ['Dùng repeat với hai phần bằng nhau.', 'Dùng gap trên container rồi so vị trí cả hàng thứ hai.'],
    '07': ['Đặt điều kiện min-width bằng 400px.', 'Dùng 2fr 1fr cho cột ở quy tắc bên trong media.'],
    '08': ['Đổi nền và chữ trên biến thể phụ, giữ viền từ lớp gốc.', 'So từng nút và giữ nguyên quy tắc focus-visible.'],
  },
  javascript: {
    '01': ['Dùng đối số hours ở vế trái của phép nhân.', 'Trả kết quả bằng return và thử với 0.'],
    '02': ['Trim rồi chuyển bằng Number.', 'Thử cả 0, số âm, chuỗi rỗng và chuỗi không phải số.'],
    '03': ['Chỉ cộng khi số hữu hạn và dương.', 'Trả tổng sau vòng lặp, bao gồm trường hợp mảng rỗng.'],
    '04': ['Lọc theo done === true trước.', 'Dùng title làm giá trị map và thử mảng rỗng.'],
    '05': ['Khi gọi hàm bên trong, tăng count trước rồi trả count.', 'Tạo hai bộ đếm và xác nhận chúng thay đổi độc lập.'],
    '08': ['Trả response.json() khi ok là true.', 'Với HTTP lỗi, trả Promise giải quyết thành null.'],
    '09': ['Kiểm tra kiểu chuỗi trước khi trim.', 'Kiểm tra giới hạn độ dài sau khi trim, gồm cả hai đầu mút.'],
    '10': ['Dùng so sánh id để phân biệt đối tượng cần đổi.', 'Chỉ tạo bản sao của đối tượng cần đổi và kiểm tra lại dữ liệu gốc.'],
  },
  nextjs: {
    '02': ['Dùng một biểu thức điều kiện chọn một trong hai chuỗi.', 'Chạy ca true và false, so chính tả của nhãn.'],
    '04': ['Lấy title từ kết quả tìm được.', 'Dùng optional chaining và giá trị mặc định null khi slug không tồn tại.'],
    '07': ['Xác nhận title là chuỗi rồi trim, đo độ dài sau đó.', 'Trả cả title và preview: true khi hợp lệ.'],
  },
  nodejs: {
    '02': ['Dùng biểu thức kiểm tra toàn bộ chuỗi chỉ gồm chữ số.', 'So cổng với cả hai đầu mút 1 và 65535.'],
    '04': ['Tạo URL với base cố định như http://localhost.', 'Lấy pathname để bỏ query string.'],
    '06': ['Dùng optional chaining nếu body có thể null.', 'Kiểm tra false phải hợp lệ nhưng chuỗi "false" phải bị từ chối.'],
  },
  postgresql: {
    '01': ['Đặt toán hạng ngay sau SELECT.', 'Kiểm tra tên cột result và giá trị số 5.'],
    '02': ['Chọn ba cột theo đúng đề từ bảng enrollments.', 'Dùng ORDER BY student_id, course_id để ổn định kết quả.'],
    '03': ['Dùng DESC trên fee, ASC trên id.', 'So thứ tự hai hàng trước khi kiểm tra số lượng hàng.'],
    '04': ['Dùng SET score và điều kiện WHERE có hai id.', 'Đặt ba cột trong RETURNING theo thứ tự yêu cầu.'],
    '05': ['Nối qua course_id và student_id bằng khóa tương ứng.', 'Sắp theo id học viên rồi id khóa. Người chưa đăng ký có cột bên phải là NULL.'],
    '06': ['Nhóm theo id và title của khóa.', 'Đếm student_id khác NULL và score khác NULL riêng, rồi ép kiểu số nguyên.'],
    '10': ['Chọn từ course_progress và giữ đúng ba cột.', 'Ép kiểu hai số đếm và sắp theo title.'],
  },
};

export function practicesFor(course, lesson) {
  return (tracks[course]?.[Number(lesson) - 1] ?? trackTasks(course, Number(lesson) - 1) ?? []).map((task, index) => {
    const difficulty = practiceLevels[index];
    const id = task === legacy ? 'legacy' : String(index + 1);
    const checks = course === 'postgresql' ? sqlChecks[lesson]?.[id] : undefined;
    if (task !== legacy) return { ...task, id, difficulty, ...(checks && { checks }),
      ...(course === 'nextjs' && lesson === '06' && id === '3' ? { revision: 2 } : {}) };
    const previous = original(course, lesson);
    return { ...previous, id, difficulty, ...(checks && { checks }),
      ...(course === 'html-css' && htmlSemantics[lesson] ? { markupChecks: htmlSemantics[lesson] } : {}),
      hints: [previous.hint, ...followUps[course][lesson]] };
  });
}
