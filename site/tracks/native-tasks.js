const task = (title, instruction, signature, body, cases, criteria, hints, members) =>
  ({ title, instruction, signature, body, cases, checks: criteria, hints: hints.split('|'), members });
const loop = ['Duyệt dữ liệu', String.raw`\b(?:for|foreach|while)\s*\(`];
const branch = ['Rẽ nhánh', String.raw`\bif\s*\(|\?[^;]+:`];
const returns = ['Trả giá trị tính được', String.raw`\breturn\s+\w+\s*;`];
const t = task;

export const nativeLessons = [
  [
    t('Trả số buổi học','Trong sessions(), trả số nguyên 3.','int sessions()','return 3;',
      [['sessions()',3]],[['Trả giá trị 3',String.raw`\breturn\s+3\s*;`]],'Đọc kiểu int.|Dùng return trong hàm.|Chạy tệp và kiểm tra dòng số 3.'),
    t('Tính phút mỗi tuần','Nhân số buổi rounds với số phút minutes.','int weekly(int rounds, int minutes)','return rounds * minutes;',
      [['weekly(4,25)',100],['weekly(0,30)',0]],[['Nhân hai tham số',String.raw`\breturn\s+(?:rounds\s*\*\s*minutes|minutes\s*\*\s*rounds)`]],'Xem hai tham số.|Dùng phép nhân.|Kiểm tra khi không có buổi học.'),
    t('Đổi giờ và phút','Đổi hours giờ và minutes phút thành tổng số phút.','int totalMinutes(int hours, int minutes)','int total = hours * 60 + minutes;\nreturn total;',
      [['totalMinutes(2,15)',135],['totalMinutes(1,0)',60]],[['Đổi giờ trước khi cộng',String.raw`hours\s*\*\s*60\s*\+\s*minutes`],['Trả tổng',String.raw`\breturn\s+[^;]+;`]],'Mỗi giờ có 60 phút.|Nhân trước rồi cộng phần lẻ.|Thử khi minutes bằng 0.'),
  ],
  [
    t('Qua ngưỡng','Trả 1 nếu score từ 60 trở lên, còn lại trả 0.','int passed(int score)','if (score >= 60) return 1;\nreturn 0;',
      [['passed(59)',0],['passed(60)',1],['passed(90)',1]],[branch,['Tính cả mốc 60',String.raw`\bscore\s*>=\s*60\b`]],'So score với ngưỡng.|Dùng >= để tính cả ngưỡng.|Thử 59 và 60.'),
    t('Đếm số chẵn','Đếm số chẵn trong đoạn 1 đến n. Với n=0 trả 0.','int evenCount(int n)','int total = 0;\nfor (int i = 1; i <= n; i++) {\n  if (i % 2 == 0) total++;\n}\nreturn total;',
      [['evenCount(5)',2],['evenCount(6)',3],['evenCount(0)',0]],[loop,['Kiểm tra số dư',String.raw`%\s*2\s*==\s*0`],returns],'Khởi tạo bộ đếm 0.|Duyệt tới n và kiểm tra số dư.|Kiểm tra kết quả khi n=0.'),
    t('Cộng các bội số','Cộng các số chia hết cho 3 trong [start,end]. Đoạn rỗng trả 0.','int multiples(int start, int end)','int sum = 0;\nfor (int i = start; i <= end; ++i) {\n  if (i % 3 == 0) sum += i;\n}\nreturn sum;',
      [['multiples(2,7)',9],['multiples(4,3)',0],['multiples(6,6)',6]],[loop,['Cộng bội số của 3',String.raw`%\s*3\s*==\s*0[\s\S]*?\+=\s*i`],returns],'Duyệt cả hai đầu.|Kiểm tra chia dư.|start > end thì vòng lặp không chạy.'),
  ],
  [
    t('Đếm phần tử','Trả độ dài thực của mảng values.','int length(@array values)','return (int) values.@size;',
      [['length(@values(4,8,3))',3],['length(@values())',0]],[['Đọc độ dài',String.raw`\bvalues\s*\.\s*(?:Length|length|size\s*\(\s*\))`]],'Mảng có độ dài.|Dùng thuộc tính hoặc phương thức độ dài.|Không cố định kết quả.'),
    t('Tổng mảng','Cộng mọi phần tử, gồm cả số âm.','int sum(@array values)','int total = 0;\nfor (int i = 0; i < (int) values.@size; ++i) total += values[i];\nreturn total;',
      [['sum(@values(2,-3,4))',3],['sum(@values())',0]],[loop,['Cộng theo chỉ số',String.raw`\+=\s*values\s*\[`],returns],'Đặt tổng bằng 0.|Chỉ số bắt đầu từ 0.|Dừng trước khi i bằng độ dài.'),
    t('Cực đại an toàn','Tìm giá trị lớn nhất, mảng rỗng trả 0. Mảng có thể toàn số âm.','int largest(@array values)','if (values.@size == 0) return 0;\nint best = values[0];\nfor (int i = 1; i < (int) values.@size; ++i) {\n  if (values[i] > best) best = values[i];\n}\nreturn best;',
      [['largest(@values(-8,-3,-7))',-3],['largest(@values())',0],['largest(@values(5))',5]],[branch,loop,['Lấy phần tử đầu làm mốc',String.raw`=\s*values\s*\[\s*0\s*\]`],returns],'Kiểm tra rỗng trước.|Khởi tạo từ phần tử đầu.|Đổi mốc khi gặp giá trị lớn hơn.'),
  ],
  [
    t('Tổng đệ quy','Cộng từ 1 đến n bằng đệ quy. Giả sử n ≥ 0.','int sumTo(int n)','if (n == 0) return 0;\nreturn n + sumTo(n - 1);',
      [['sumTo(4)',10],['sumTo(0)',0],['sumTo(1)',1]],[['Dừng tại 0',String.raw`n\s*==\s*0[^;\n]*return\s+0`],['Gọi lại với n - 1',String.raw`return\s+n\s*\+\s*sumTo\s*\(\s*n\s*-\s*1`]],'Viết điểm dừng.|Tách n khỏi phần nhỏ hơn.|Lần theo n=2 bằng tay.'),
    t('Giai thừa','Tính n! đệ quy, 0 ≤ n ≤ 10, với 0! = 1.','int factorial(int n)','if (n <= 1) return 1;\nreturn n * factorial(n - 1);',
      [['factorial(0)',1],['factorial(5)',120],['factorial(1)',1]],[['Dừng ở n ≤ 1',String.raw`n\s*<=\s*1[^;\n]*return\s+1`],['Nhân kết quả lời gọi nhỏ hơn',String.raw`n\s*\*\s*factorial\s*\(\s*n\s*-\s*1`]],'Hai điểm dừng trả 1.|Giảm n trước khi gọi lại.|Nhân n khi trả về.'),
    t('Ước chung lớn nhất','Viết Euclid đệ quy cho hai số không âm, ít nhất một số dương.','int gcd(int a, int b)','if (b == 0) return a;\nreturn gcd(b, a % b);',
      [['gcd(48,18)',6],['gcd(9,0)',9],['gcd(0,7)',7]],[['Điểm dừng b = 0',String.raw`b\s*==\s*0[^;\n]*return\s+a`],['Giảm theo số dư',String.raw`return\s+gcd\s*\(\s*b\s*,\s*a\s*%\s*b`]],'Dừng khi b bằng 0.|Thay a,b bằng b,a%b.|Thử một toán hạng bằng 0.'),
  ],
  [
    t('Đóng gói bộ đếm','Tạo Counter với value riêng tư và bắt đầu từ 0. Hàm counter(n) gọi add() n lần rồi đọc read().','int counter(int n)','Counter item = @newCounter;\nfor (int i = 0; i < n; i++) item.add();\nreturn item.read();',
      [['counter(3)',3],['counter(0)',0]],[['Lớp và trường private',String.raw`class\s+Counter[\s\S]*private\s*:?\s*int\s+value`],['Gọi add rồi read',String.raw`\.add\s*\(\s*\)[\s\S]*\.read\s*\(`]],'Đặt value trong lớp.|Chỉ add thay đổi value.|So n=0 và n=3.',{
      csharp:'class Counter { private int value; public void add() { value++; } public int read() { return value; } }',
      java:'static class Counter { private int value; public void add() { value++; } public int read() { return value; } }',
      cpp:'class Counter { private: int value = 0; public: void add() { value++; } int read() const { return value; } };' }),
    t('Constructor giữ miền điểm','Tạo lớp Score nhận điểm trong constructor, kẹp vào 0–100. Hàm scoreOf trả giá trị lưu trong object.','int scoreOf(int input)','Score score = @newScore(input);\nreturn score.read();',
      [['scoreOf(-2)',0],['scoreOf(105)',100],['scoreOf(68)',68]],[['Constructor nhận điểm',String.raw`\bScore\s*\(\s*int\s+\w+\s*\)`],['Kẹp hai biên',String.raw`<\s*0[\s\S]*>\s*100`],['Gọi hàm đọc',String.raw`\.read\s*\(`]],'Nhận điểm trong constructor.|Kẹp hai biên trước khi lưu.|Thử âm và vượt 100.',{
      csharp:'class Score { private int value; public Score(int n) { value = n < 0 ? 0 : n > 100 ? 100 : n; } public int read() { return value; } }',
      java:'static class Score { private int value; public Score(int n) { value = n < 0 ? 0 : n > 100 ? 100 : n; } public int read() { return value; } }',
      cpp:'class Score { private: int value; public: Score(int n) { value = n < 0 ? 0 : n > 100 ? 100 : n; } int read() const { return value; } };' }),
    t('Giữ bất biến số dư','Lớp Wallet bắt đầu với 20. withdraw chỉ trừ số tiền dương không vượt số dư. Hàm afterWithdraw trả số dư sau lần thử.','int afterWithdraw(int amount)','Wallet wallet = @newWallet;\nwallet.withdraw(amount);\nreturn wallet.read();',
      [['afterWithdraw(5)',15],['afterWithdraw(-8)',20],['afterWithdraw(21)',20],['afterWithdraw(20)',0]],[['Trường balance riêng tư',String.raw`private\s*:?\s*int\s+balance`],['Xác thực số cần rút',String.raw`amount\s*>\s*0\s*&&\s*amount\s*<=\s*balance`],['Giảm số dư',String.raw`balance\s*-=\s*amount`]],'Đặt quy tắc trong Wallet.|Kiểm tra giá trị và số dư.|Chạy cả ca rút hết.',{
      csharp:'class Wallet { private int balance = 20; public void withdraw(int amount) { if (amount > 0 && amount <= balance) balance -= amount; } public int read() { return balance; } }',
      java:'static class Wallet { private int balance = 20; public void withdraw(int amount) { if (amount > 0 && amount <= balance) balance -= amount; } public int read() { return balance; } }',
      cpp:'class Wallet { private: int balance = 20; public: void withdraw(int amount) { if (amount > 0 && amount <= balance) balance -= amount; } int read() const { return balance; } };' }),
  ],
  [
    t('Đa hình khi tính giá','Tạo Base.cost() trả 10 và Special kế thừa ghi đè trả 7. Hàm dùng kiểu Base để chọn biến thể theo mode.','int price(int mode)',
      {csharp:'Base rule = mode == 0 ? new Base() : new Special();\nreturn rule.cost();',java:'Base rule = mode == 0 ? new Base() : new Special();\nreturn rule.cost();',cpp:'Base normal;\nSpecial special;\nconst Base& rule = mode == 0 ? normal : static_cast<const Base&>(special);\nreturn rule.cost();'},
      [['price(0)',10],['price(1)',7]],[['Kế thừa Base',String.raw`class\s+Special\s*(?::\s*(?:public\s+)?|extends\s+)Base`],['Gọi qua kiểu cơ sở',String.raw`return\s+rule\.cost\s*\(`]],'Đặt phương thức trong Base.|Ghi đè để đổi công thức.|Gọi qua biến hoặc tham chiếu Base.',{
      csharp:'class Base { public virtual int cost() { return 10; } }\nclass Special : Base { public override int cost() { return 7; } }',
      java:'static class Base { int cost() { return 10; } }\nstatic class Special extends Base { @Override int cost() { return 7; } }',
      cpp:'class Base { public: virtual ~Base() = default; virtual int cost() const { return 10; } };\nclass Special : public Base { public: int cost() const override { return 7; } };' }),
    t('Hợp đồng nhân đôi','Khai báo hợp đồng Rule có apply(int). Lớp Twice hiện thực phép nhân đôi, hàm twice gọi qua kiểu Rule.','int twice(int value)',
      {csharp:'Rule rule = new Twice();\nreturn rule.apply(value);',java:'Rule rule = new Twice();\nreturn rule.apply(value);',cpp:'Twice concrete;\nconst Rule& rule = concrete;\nreturn rule.apply(value);'},
      [['twice(5)',10],['twice(-2)',-4]],[['Khai báo Rule',String.raw`(?:interface|class)\s+Rule\b`],['Lớp Twice',String.raw`class\s+Twice\b`],['Gọi qua Rule',String.raw`return\s+rule\.apply\s*\(`]],'Rule định nghĩa chữ ký.|Twice thực hiện phép tính.|Điểm gọi chỉ cần hợp đồng.',{
      csharp:'interface Rule { int apply(int n); }\nclass Twice : Rule { public int apply(int n) { return n * 2; } }',
      java:'interface Rule { int apply(int n); }\nstatic class Twice implements Rule { public int apply(int n) { return n * 2; } }',
      cpp:'class Rule { public: virtual ~Rule() = default; virtual int apply(int n) const = 0; };\nclass Twice : public Rule { public: int apply(int n) const override { return n * 2; } };' }),
    t('Thành phần thay vì biến toàn cục','Tạo Box sở hữu Counter riêng. Box.add và Box.read ủy quyền cho Counter. Hàm boxSize mô phỏng n lần thêm.','int boxSize(int n)','Box box = @newBox;\nfor (int i = 0; i < n; i++) box.add();\nreturn box.read();',
      [['boxSize(3)',3],['boxSize(0)',0]],[['Box sở hữu Counter',String.raw`private\s*:?\s*(?:readonly\s+|final\s+)?Counter\s+counter`],['Ủy quyền thao tác',String.raw`counter\.add\s*\(\s*\)[\s\S]*counter\.read\s*\(\s*\)`],loop],'Box có một Counter.|Đưa cả add và read qua Counter.|Tạo Box mới mỗi lần gọi.',{
      csharp:'class Counter { private int value; public void add() { value++; } public int read() { return value; } }\nclass Box { private readonly Counter counter = new Counter(); public void add() { counter.add(); } public int read() { return counter.read(); } }',
      java:'static class Counter { private int value; public void add() { value++; } public int read() { return value; } }\nstatic class Box { private final Counter counter = new Counter(); public void add() { counter.add(); } public int read() { return counter.read(); } }',
      cpp:'class Counter { private: int value = 0; public: void add() { value++; } int read() const { return value; } };\nclass Box { private: Counter counter; public: void add() { counter.add(); } int read() const { return counter.read(); } };' }),
  ],
  [
    t('Tìm tuyến tính','Trả vị trí đầu của target trong mảng chưa sắp hoặc -1 nếu thiếu.','int findFirst(@array values, int target)','for (int i = 0; i < (int) values.@size; ++i) {\n  if (values[i] == target) return i;\n}\nreturn -1;',
      [['findFirst(@values(4,7,4),4)',0],['findFirst(@values(4,7),5)',-1]],[loop,['So giá trị rồi trả vị trí',String.raw`values\s*\[\s*i\s*\]\s*==\s*target[^;\n]*return\s+i`]],'Duyệt từ đầu.|Trả ngay khi gặp target.|Thử phần tử trùng.'),
    t('Tìm nhị phân','Trả vị trí của target trong mảng tăng dần không trùng, hoặc -1.','int binaryFind(@array values, int target)','int lo = 0;\nint hi = (int) values.@size - 1;\nwhile (lo <= hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (values[mid] == target) return mid;\n  if (values[mid] < target) lo = mid + 1;\n  else hi = mid - 1;\n}\nreturn -1;',
      [['binaryFind(@values(2,5,7,11),7)',2],['binaryFind(@values(2,5,7,11),3)',-1],['binaryFind(@values(),0)',-1]],[['Chọn vị trí giữa',String.raw`\bmid\s*=[^;]*/\s*2`],['Thu hẹp hai đầu',String.raw`lo\s*=\s*mid\s*\+\s*1[\s\S]*hi\s*=\s*mid\s*-\s*1`],['Xử lý thiếu',String.raw`return\s+-1`]],'Dùng đoạn lo..hi.|Chọn nửa chứa target.|Loại mid khỏi đoạn còn lại.'),
    t('Tần suất bằng bảng băm','Xây map đếm số lần xuất hiện của từng giá trị. Trả tần suất target hoặc 0.','int frequency(@array values, int target)',
      {csharp:'var counts = new Dictionary<int, int>();\nforeach (int value in values) {\n  counts.TryGetValue(value, out int count);\n  counts[value] = count + 1;\n}\nreturn counts.TryGetValue(target, out int hits) ? hits : 0;',cpp:'std::unordered_map<int, int> counts;\nfor (int value : values) counts[value]++;\nreturn counts[target];',java:'Map<Integer, Integer> counts = new HashMap<>();\nfor (int value : values) counts.put(value, counts.getOrDefault(value, 0) + 1);\nreturn counts.getOrDefault(target, 0);'},
      [['frequency(@values(4,2,4,4),4)',3],['frequency(@values(-1,-1,0),-1)',2],['frequency(@values(),4)',0]],[['Dùng bảng băm',String.raw`(?:Dictionary|unordered_map|HashMap)\s*<`],loop,['Tra khóa target',String.raw`return\s+counts[^;]*\btarget\b`]],'Khóa là giá trị mảng.|Bắt đầu đếm từ 0.|Tra target sau khi duyệt.'),
  ],
  [
    t('Bắt lỗi chia cho 0','Chia nguyên a/b. Nếu b=0, ném ngoại lệ trong try, bắt và trả -1.','int safeDivide(int a, int b)',
      {cpp:'try { if (b == 0) throw std::invalid_argument("zero"); return a / b; }\ncatch (const std::invalid_argument&) { return -1; }',csharp:'try { if (b == 0) throw new ArgumentException("zero"); return a / b; }\ncatch (ArgumentException) { return -1; }',java:'try { if (b == 0) throw new IllegalArgumentException("zero"); return a / b; }\ncatch (IllegalArgumentException error) { return -1; }'},
      [['safeDivide(9,2)',4],['safeDivide(4,0)',-1]],[['Ném rồi bắt ngoại lệ',String.raw`try\s*\{[\s\S]*throw[\s\S]*catch\b`],['Chia nguyên',String.raw`return\s+a\s*/\s*b`]],'Kiểm tra b trước phép chia.|Ném lỗi cụ thể.|Bắt lỗi ở cùng lớp xử lý.'),
    t('Đọc chuỗi số','Đổi chuỗi chữ số ASCII có thể có dấu âm sang int. Sai định dạng hoặc ngoài miền int trả -1.','int parseScore(@string raw)',
      {cpp:'try { std::size_t used = 0; int score = std::stoi(raw, &used); return used == raw.size() ? score : -1; }\ncatch (const std::invalid_argument&) { return -1; }\ncatch (const std::out_of_range&) { return -1; }',csharp:'return int.TryParse(raw, out int score) ? score : -1;',java:'try { return Integer.parseInt(raw); }\ncatch (NumberFormatException error) { return -1; }'},
      [['parseScore("42")',42],['parseScore("7x")',-1],['parseScore("99999999999")',-1],['parseScore("-5")',-5]],[['Dùng hàm thư viện',String.raw`(?:TryParse|parseInt|stoi)\s*\(`],['Xử lý lỗi',String.raw`catch\b|\?\s*score\s*:\s*-1`]],'Dùng hàm chuyển kiểu chuẩn.|Kiểm tra chuỗi thừa ký tự.|Thử ca tràn int.'),
    t('Đọc điểm từ tệp','Đọc tệp văn bản chứa một số nguyên trên một dòng. Khi không mở hoặc không đọc được số, trả -1. Tạo score.txt có duy nhất số 25 trước khi chạy mẫu.','int readScore(@string path)',
      {cpp:'std::ifstream file(path);\nint score;\nreturn (file >> score) ? score : -1;',csharp:'try { return int.TryParse(File.ReadAllText(path).Trim(), out int score) ? score : -1; }\ncatch (IOException) { return -1; }',java:'try { return Integer.parseInt(Files.readString(Path.of(path)).trim()); }\ncatch (IOException | NumberFormatException error) { return -1; }'},
      [['readScore("score.txt")',25],['readScore("missing.txt")',-1]],[['Đọc theo path',String.raw`(?:ifstream\s+file|ReadAllText|Path\.of)\s*\(\s*path`],['Xử lý tệp lỗi',String.raw`catch\b|\?\s*score\s*:\s*-1`]],'Đặt tệp cùng thư mục chạy.|Đọc theo biến path.|Thử với tệp không tồn tại.'),
  ],
  [
    t('Lấy đỉnh stack','Đưa a rồi b vào stack, lấy và trả phần tử ở đỉnh.','int popTop(int a, int b)',
      {cpp:'std::vector<int> stack;\nstack.push_back(a);\nstack.push_back(b);\nint value = stack.back();\nstack.pop_back();\nreturn value;',csharp:'var stack = new Stack<int>();\nstack.Push(a);\nstack.Push(b);\nreturn stack.Pop();',java:'Deque<Integer> stack = new ArrayDeque<>();\nstack.push(a);\nstack.push(b);\nreturn stack.pop();'},
      [['popTop(3,8)',8],['popTop(8,3)',3]],[['Đẩy a rồi b',String.raw`\.(?:Push|push|push_back)\(a\)[\s\S]*\.(?:Push|push|push_back)\(b\)`],['Lấy đỉnh',String.raw`\.(?:Pop|pop|pop_back)\(`]],'Stack dùng LIFO.|Thêm theo thứ tự đề bài.|Đọc phần tử vào sau cùng.'),
    t('Xử lý hàng đợi','Đưa a rồi b vào queue. Bỏ việc đầu và trả việc đang đứng đầu.','int nextInQueue(int a, int b)',
      {cpp:'std::queue<int> queue;\nqueue.push(a);\nqueue.push(b);\nqueue.pop();\nreturn queue.front();',csharp:'var queue = new Queue<int>();\nqueue.Enqueue(a);\nqueue.Enqueue(b);\nqueue.Dequeue();\nreturn queue.Peek();',java:'Queue<Integer> queue = new ArrayDeque<>();\nqueue.add(a);\nqueue.add(b);\nqueue.remove();\nreturn queue.element();'},
      [['nextInQueue(3,8)',8],['nextInQueue(8,3)',3]],[['Dùng hàng đợi có kiểu',String.raw`(?:Queue|queue)\s*<`],['Bỏ trước và đọc đầu mới',String.raw`\.(?:pop|Dequeue|remove)\(\s*\)[\s\S]*return\s+queue\.(?:front|Peek|element)\(`]],'Queue dùng FIFO.|Xóa đúng một lần.|Đọc phần tử đang đứng đầu.'),
    t('Cân bằng ngoặc','Dùng stack, trả 1 nếu chuỗi chỉ có ( và ) cân bằng, 0 nếu sai. Chuỗi rỗng hợp lệ.','int balanced(@string input)',
      {cpp:'std::vector<char> stack;\nfor (char ch : input) { if (ch == \'(\') stack.push_back(ch); else { if (stack.empty()) return 0; stack.pop_back(); } }\nreturn stack.empty() ? 1 : 0;',csharp:'var stack = new Stack<char>();\nforeach (char ch in input) { if (ch == \'(\') stack.Push(ch); else { if (stack.Count == 0) return 0; stack.Pop(); } }\nreturn stack.Count == 0 ? 1 : 0;',java:'Deque<Character> stack = new ArrayDeque<>();\nfor (char ch : input.toCharArray()) { if (ch == \'(\') stack.push(ch); else { if (stack.isEmpty()) return 0; stack.pop(); } }\nreturn stack.isEmpty() ? 1 : 0;'},
      [['balanced("(())")',1],['balanced(")(")',0],['balanced("(()")',0],['balanced("")',1]],[loop,['Đẩy và lấy đỉnh',String.raw`\.(?:Push|push|push_back)\b[\s\S]*\.(?:Pop|pop|pop_back)\b`],['Kiểm tra rỗng cuối lượt',String.raw`return\s+stack\.(?:Count|isEmpty|empty)[^;]*\?\s*1\s*:\s*0`]],'Đẩy khi gặp ngoặc mở.|Ngoặc đóng cần có đỉnh.|Kết thúc stack phải rỗng.'),
  ],
  [
    t('Đếm điểm đạt','Đếm các điểm nguyên trong 60–100.','int completed(@array scores)','int count = 0;\nfor (int i = 0; i < (int) scores.@size; ++i) {\n  if (scores[i] >= 60 && scores[i] <= 100) count++;\n}\nreturn count;',
      [['completed(@values(0,60,105,75))',2],['completed(@values())',0]],[loop,['Đủ hai ngưỡng',String.raw`>=\s*60\s*&&[^;]*<=\s*100`],returns],'Đếm cả 60 và 100.|Bỏ điểm quá 100.|Mảng rỗng cho 0.'),
    t('Tính trung vị dưới','Sắp một bản sao và trả trung vị dưới, rỗng trả 0. Giữ mảng ban đầu.','int lowerMedian(@array values)',
      {cpp:'if (values.empty()) return 0;\nstd::vector<int> copy = values;\nstd::sort(copy.begin(), copy.end());\nreturn copy[(copy.size() - 1) / 2];',csharp:'if (values.Length == 0) return 0;\nint[] copy = (int[]) values.Clone();\nArray.Sort(copy);\nreturn copy[(copy.Length - 1) / 2];',java:'if (values.length == 0) return 0;\nint[] copy = values.clone();\nArrays.sort(copy);\nreturn copy[(copy.length - 1) / 2];'},
      [['lowerMedian(@values(5,1,9,4))',4],['lowerMedian(@values(6,7,2))',6],['lowerMedian(@values())',0]],[['Tạo bản sao từ mảng',String.raw`copy\s*=[^;]*values`],['Sắp bản sao',String.raw`(?:Sort|sort)\s*\(\s*copy\b`],['Lấy trung vị dưới',String.raw`return\s+copy\s*\[[^;]*-\s*1[^;]*/\s*2`]],'Tạo bản sao trước.|Sắp bản sao.|Với độ dài chẵn, lấy một vị trí bên trái giữa.'),
    t('Hoàn thiện dòng báo cáo','Bỏ điểm ngoài 0–100 rồi trả “valid=N, passed=P”. Qua môn từ 60.','@string report(@array scores)','int valid = 0;\nint passed = 0;\nfor (int i = 0; i < (int) scores.@size; ++i) {\n  int score = scores[i];\n  if (score < 0 || score > 100) continue;\n  valid++;\n  if (score >= 60) passed++;\n}\nreturn @reportText;',
      [['report(@values(59,60,68,101,-1))','valid=3, passed=2'],['report(@values())','valid=0, passed=0']],[['Bỏ điểm ngoài miền',String.raw`score\s*<\s*0\s*\|\|\s*score\s*>\s*100`],['Đếm hợp lệ và qua',String.raw`valid\+\+[\s\S]*score\s*>=\s*60[\s\S]*passed\+\+`],['Ghép dòng kết quả',String.raw`return\s+"valid=[^;]+passed=`]],'Dùng hai bộ đếm.|Bỏ điểm không hợp lệ trước.|Giữ dấu phẩy và khoảng trắng đúng mẫu.'),
  ],
];

export const insertionDemo = t('Sắp xếp chèn', 'Sao chép mảng, sắp bằng cách chèn từng phần tử vào tiền tố đã sắp và trả phần tử nhỏ nhất. Mảng rỗng trả 0.',
  'int insertionMinimum(@array values)', {
    cpp: 'if (values.empty()) return 0;\nstd::vector<int> copy = values;\n@insertion',
    csharp: 'if (values.Length == 0) return 0;\nint[] copy = (int[]) values.Clone();\n@insertion',
    java: 'if (values.length == 0) return 0;\nint[] copy = values.clone();\n@insertion',
  }, [['insertionMinimum(@values(5,2,4,1))',1],['insertionMinimum(@values(4,4,2))',2],['insertionMinimum(@values())',0]],
  [loop, ['Dịch phần tử lớn hơn', String.raw`copy\[j\s*\+\s*1\]\s*=\s*copy\[j\]`]], 'Duy trì tiền tố đã sắp.|Dịch các giá trị lớn hơn key.|Chèn key khi gặp đúng vị trí.');

export const nativeExams = [
  [
    t('Tính tổng điểm trong khoảng','Cộng các phần tử nằm trong 0–100.','int sumValid(@array grades)','int total = 0;\nfor (int i = 0; i < (int) grades.@size; ++i) {\n  if (grades[i] >= 0 && grades[i] <= 100) total += grades[i];\n}\nreturn total;',
      [['sumValid(@values(-1,0,100,101,8))',108],['sumValid(@values())',0]],[loop,['Lọc đủ biên',String.raw`>=\s*0\s*&&[^;]*<=\s*100`],returns],''),
    t('Tìm chuỗi ngày học dài nhất','Tìm độ dài đoạn liên tiếp dài nhất có giá trị dương, trả 0 nếu không có.','int longest(@array days)','int run = 0;\nint best = 0;\nfor (int i = 0; i < (int) days.@size; i++) {\n  if (days[i] > 0) run++;\n  else run = 0;\n  if (run > best) best = run;\n}\nreturn best;',
      [['longest(@values(3,0,1,2,3,0))',3],['longest(@values())',0],['longest(@values(-1,2,1))',2]],[loop,['Đặt lại đoạn khi gián đoạn',String.raw`else\s+run\s*=\s*0`],['Giữ kỷ lục lớn nhất',String.raw`run\s*>\s*best[^;]*best\s*=\s*run`]],''),
  ],
  [
    t('Đếm chữ số bằng đệ quy','Đếm số chữ số thập phân của n nguyên không âm. n=0 có một chữ số.','int digits(int n)','if (n < 10) return 1;\nreturn 1 + digits(n / 10);',
      [['digits(0)',1],['digits(98765)',5],['digits(10)',2]],[['Dừng ở một chữ số',String.raw`n\s*<\s*10[^;\n]*return\s+1`],['Gọi với phần nguyên sau khi chia',String.raw`digits\s*\(\s*n\s*/\s*10`]],''),
    t('Kho điểm có giới hạn','Tạo Ledger giữ total riêng, chỉ nhận điểm trong 0–100. Hàm readLedger ghi toàn bộ mảng rồi trả tổng.', 'int readLedger(@array scores)','Ledger ledger = @newLedger;\nfor (int i = 0; i < (int) scores.@size; ++i) ledger.record(scores[i]);\nreturn ledger.read();',
      [['readLedger(@values(90,-1,20,101))',110],['readLedger(@values())',0]],[['Total riêng tư',String.raw`private\s*:?\s*int\s+total`],['Kiểm tra điểm và cộng dồn',String.raw`n\s*>=\s*0\s*&&\s*n\s*<=\s*100[^;]*total\s*\+=\s*n`],['Gọi record và read',String.raw`ledger\.record\s*\([\s\S]*ledger\.read\s*\(`]],'',{
      csharp:'class Ledger { private int total; public void record(int n) { if (n >= 0 && n <= 100) total += n; } public int read() { return total; } }',
      java:'static class Ledger { private int total; public void record(int n) { if (n >= 0 && n <= 100) total += n; } public int read() { return total; } }',
      cpp:'class Ledger { private: int total = 0; public: void record(int n) { if (n >= 0 && n <= 100) total += n; } int read() const { return total; } };' }),
  ],
  [
    t('Tìm giá trị xuất hiện hai lần','Duyệt mảng và trả giá trị đầu tiên có lần xuất hiện thứ hai. Nếu không có, trả -1.',
      'int firstRepeat(@array values)',{cpp:'std::unordered_map<int, int> seen;\nfor (int value : values) { if (++seen[value] == 2) return value; }\nreturn -1;',csharp:'var seen = new HashSet<int>();\nforeach (int value in values) { if (!seen.Add(value)) return value; }\nreturn -1;',java:'Set<Integer> seen = new HashSet<>();\nfor (int value : values) { if (!seen.add(value)) return value; }\nreturn -1;'},
      [['firstRepeat(@values(7,3,3,7))',3],['firstRepeat(@values(2,9))',-1],['firstRepeat(@values())',-1]],[['Tra nhanh bằng tập hoặc map',String.raw`(?:HashSet|unordered_map)\s*<`],loop,['Trả giá trị trùng hoặc -1',String.raw`return\s+value[^]*return\s+-1`]],''),
    t('Tìm biên dưới trên mảng đã sắp','Dùng nhị phân để tìm chỉ số đầu tiên có giá trị ≥ target. Nếu tất cả nhỏ hơn, trả độ dài mảng. Có thể có phần tử trùng.','int lowerBound(@array values, int target)','int lo = 0;\nint hi = (int) values.@size;\nwhile (lo < hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (values[mid] < target) lo = mid + 1;\n  else hi = mid;\n}\nreturn lo;',
      [['lowerBound(@values(1,2,2,4),2)',1],['lowerBound(@values(1,2,2,4),5)',4],['lowerBound(@values(),3)',0],['lowerBound(@values(3,9),1)',0]],
      [['Duy trì đoạn nửa mở',String.raw`while\s*\(\s*lo\s*<\s*hi\s*\)`],['Không bỏ vị trí ứng viên mid',String.raw`lo\s*=\s*mid\s*\+\s*1[\s\S]*hi\s*=\s*mid\s*;`],['Trả biên trái',String.raw`return\s+lo`]],''),
  ],
];
