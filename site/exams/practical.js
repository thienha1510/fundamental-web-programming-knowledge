import { art as A, files as F, markup as M, query as Q, script as J } from '../labs/author.js';

const cards = '<main class="cards"><article>HTML</article><article>CSS</article><article>JS</article><article>SQL</article></main>';
const tiles = 'article { padding: 14px; background: #cdeee2; border-radius: 8px; }';
const chip = '<main><button class="chip">Lưu hồ sơ</button><button class="chip alt">Xem hồ sơ</button></main>';
const noHints = [];
const taskA = {id:1,title:'CSS',done:false};
const taskB = {id:2,title:'SQL',done:true};

export default {
  'html-css': [
    [
      M('Trang giới thiệu khóa', 'Tạo tài liệu HTML5 tiếng Việt, title “Học HTML”. Đặt h1 “Lớp web” trong main, thêm ảnh course.webp có alt “Lớp học web”, và liên kết “Về đầu trang” trỏ đến chính h1 id="start".',
        '<!-- Viết tài liệu ở đây -->', '<!doctype html><html lang="vi"><head><title>Học HTML</title></head><body><main><h1 id="start">Lớp web</h1><img src="course.webp" alt="Lớp học web"><a href="#start">Về đầu trang</a></main></body></html>',
        [['DOCTYPE', /<!doctype\s+html\s*>/i], ['Ngôn ngữ', 'html[lang="vi"]'], ['Tiêu đề tab', 'head title', 'Học HTML'], ['Tiêu đề trang', 'main h1#start', 'Lớp web'], ['Ảnh có mô tả', 'main img[src="course.webp"][alt="Lớp học web"]'], ['Liên kết nội trang', 'main a[href="#start"]', 'Về đầu trang']], noHints),
      M('Form đăng ký câu lạc bộ', 'Tạo form có fieldset với legend “Đăng ký”. Thêm ô name kiểu text và email kiểu email. Cả hai dùng id trùng name, có required, có nhãn “Họ tên” và “Email”. Ô email được mô tả bởi p#note “Dùng email đang hoạt động”. Kết thúc bằng nút submit “Gửi”.',
        '<form></form>', '<form><fieldset><legend>Đăng ký</legend><label for="name">Họ tên</label><input id="name" name="name" type="text" required><label for="email">Email</label><input id="email" name="email" type="email" required aria-describedby="note"><p id="note">Dùng email đang hoạt động</p><button type="submit">Gửi</button></fieldset></form>',
        [['Tên nhóm', 'form fieldset legend', 'Đăng ký'], ['Tên bắt buộc', 'fieldset input#name[name="name"][type="text"][required]'], ['Nhãn tên', 'fieldset label[for="name"]', 'Họ tên'], ['Email bắt buộc', 'fieldset input#email[name="email"][type="email"][required][aria-describedby="note"]'], ['Nhãn email', 'fieldset label[for="email"]', 'Email'], ['Mô tả email', 'form p#note', 'Dùng email đang hoạt động'], ['Nút gửi', 'form button[type="submit"]', 'Gửi']], noHints),
    ],
    [
      A('Lưới thẻ học tối giản', 'Tạo hai cột bằng nhau, gap 14px. Đặt đường viền 2px solid #316a5c cho mỗi article; bao viền trong kích thước hộp.', cards, tiles,
        '.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; } article { box-sizing: border-box; border: 2px solid #316a5c; }', noHints),
      {
        ...A('Bố cục đổi cột khi rộng', 'Dùng Grid một cột mặc định, gap 10px. Từ 420px dùng hai cột 2fr và 1fr. Cho thẻ đầu chiếm cả hàng và có nền #f8bd72. Khung so sánh rộng 480px.', cards, tiles,
        '.cards { display: grid; grid-template-columns: 1fr; gap: 10px; } article:first-child { grid-column: 1 / -1; background: #f8bd72; } @media (min-width: 420px) { .cards { grid-template-columns: 2fr 1fr; } }', noHints),
        checks: [
          ['Cột mặc định', /\.cards\s*\{[^}]*grid-template-columns\s*:\s*1fr\b/i],
          ['Breakpoint 420px', /@media\s*\(\s*min-width\s*:\s*420px\s*\)\s*\{[^}]*\.cards\s*\{[^}]*grid-template-columns\s*:\s*2fr\s+1fr\b/i],
        ],
      },
    ],
    [
      A('Tạo kiểu hai nút hồ sơ', 'Nút dùng font thừa kế, viền 2px solid #245848, padding 12px 16px và bo góc 9px. Nút chính nền #245848 chữ trắng, nút .alt nền trắng chữ #245848.', chip, '.chip { margin: 8px 6px 0 0; }',
        '.chip { font: inherit; border: 2px solid #245848; padding: 12px 16px; border-radius: 9px; background: #245848; color: white; } .chip.alt { background: white; color: #245848; }', noHints),
      M('Nghiệm thu trang hồ sơ', 'Trong tài liệu HTML5, dùng title “Hồ sơ CSS”, description “Dự án của tôi” và viewport width=device-width, initial-scale=1. Header có nav dẫn tới #projects. Trong main, dùng h1 “Hồ sơ” và section#projects có h2 “Dự án”. Thêm ảnh grid.webp có alt “Giao diện lưới”, width 480, height 280 và loading lazy, rồi footer “Liên hệ”.',
        '<!doctype html>\n<html lang="vi"><head></head><body></body></html>',
        '<!doctype html><html lang="vi"><head><title>Hồ sơ CSS</title><meta name="description" content="Dự án của tôi"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><header><nav><a href="#projects">Dự án</a></nav></header><main><h1>Hồ sơ</h1><section id="projects"><h2>Dự án</h2><img src="grid.webp" alt="Giao diện lưới" width="480" height="280" loading="lazy"></section></main><footer>Liên hệ</footer></body></html>',
        [['Title', 'head title', 'Hồ sơ CSS'], ['Description', 'head meta[name="description"][content="Dự án của tôi"]'], ['Viewport', 'head meta[name="viewport"][content*="width=device-width"][content*="initial-scale=1"]'], ['Liên kết', 'header nav a[href="#projects"]', 'Dự án'], ['H1', 'main h1', 'Hồ sơ'], ['Mục dự án', 'main section#projects h2', 'Dự án'], ['Ảnh dễ tiếp cận', '#projects img[src="grid.webp"][alt="Giao diện lưới"][width="480"][height="280"][loading="lazy"]'], ['Footer', 'footer', 'Liên hệ']], noHints),
    ],
  ],
  javascript: [
    [
      J('Tính phí theo thời gian', 'Trả số phí bằng phút nhân 2. Nếu đầu vào là chuỗi rỗng hoặc phút không phải số nguyên không âm thì trả null. Đầu vào luôn là chuỗi.',
        'function fee(text)', 'const minutes = Number(text);\nreturn text.trim() && Number.isInteger(minutes) && minutes >= 0 ? minutes * 2 : null;',
        [['fee(" 20 ")',40],['fee("0")',0],['fee("1.5")',null],['fee("-1")',null],['fee(" ")',null],['fee("abc")',null],['fee("Infinity")',null]], noHints),
      J('Tổng hợp buổi học đạt', 'Từ mảng số phút, chỉ tính giá trị nguyên từ 15 đến 120. Trả {count, total, average}. Làm tròn trung bình xuống, mảng không có buổi đạt trả average=0.',
        'function summarizeSessions(sessions)', 'let count = 0;\nlet total = 0;\nfor (const minutes of sessions) {\n  if (Number.isInteger(minutes) && minutes >= 15 && minutes <= 120) { count++; total += minutes; }\n}\nreturn {count,total,average:count ? Math.floor(total / count) : 0};',
        [['summarizeSessions([15,120,16,0,-2,121,2.5])',{count:3,total:151,average:50}],['summarizeSessions([])',{count:0,total:0,average:0}],['summarizeSessions([14,121,"15"])',{count:0,total:0,average:0}],['summarizeSessions([16])',{count:1,total:16,average:16}]], noHints),
    ],
    [
      J('Tách tiêu đề cần làm', 'Từ danh sách tasks, trả mảng title đã trim từ các mục có done === false. Bỏ title rỗng và giữ thứ tự.',
        'function openTitles(tasks)', 'return tasks.filter(task => task.done === false).map(task => task.title.trim()).filter(Boolean);',
        [['openTitles([{title:" CSS ",done:false},{title:"SQL",done:true},{title:" ",done:false}])',['CSS']],['openTitles([])',[]],['openTitles([{title:" A",done:false},{title:" B ",done:false},{title:"C"}])',['A','B']]], noHints),
      J('Bộ điều khiển danh sách và submit', 'createList() trả {submit, titles}. submit(event,raw) luôn preventDefault, trim title, chỉ thêm tiêu đề dài ít nhất 2 và chưa trùng, trả true nếu thêm. titles() trả bản sao mảng. Hai lần tạo hoạt động độc lập.',
        'function createList()', 'const values = [];\nreturn {\n  submit(event, raw) {\n    event.preventDefault();\n    const title = raw.trim();\n    if (title.length < 2 || values.includes(title)) return false;\n    values.push(title);\n    return true;\n  },\n  titles() { return values.slice(); }\n};',
        [['(() => { const a=createList(), b=createList(); const ev=new Event("submit",{cancelable:true}); return [a.submit(ev," CSS "),a.submit(ev," CSS"),a.submit(ev,"x"),ev.defaultPrevented,a.titles(),b.titles()]; })()',[true,false,false,true,['CSS'],[]]],['(() => {const a=createList(); a.titles().push("x"); return a.titles();})()',[]]], noHints),
    ],
    [
      J('Khôi phục trạng thái có kiểm tra kiểu', 'Nhận chuỗi JSON. Trả các mục có id số nguyên, title chuỗi và done boolean. JSON hỏng hoặc gốc không phải mảng trả [].',
        'function restore(raw)', 'try {\n  const tasks = JSON.parse(raw);\n  if (!Array.isArray(tasks)) return [];\n  return tasks.filter(task => Number.isInteger(task?.id) && typeof task.title === "string" && typeof task.done === "boolean");\n} catch { return []; }',
        [['restore(JSON.stringify([{id:1,title:"CSS",done:true},null,{id:"1",title:"A",done:false}]))',[{id:1,title:'CSS',done:true}]],['restore("{}")',[]],['restore("{")',[]],['restore("[{\\"id\\":1,\\"title\\":\\"CSS\\"}]")',[]]], noHints),
      J('Đồng bộ danh sách qua API', 'Gọi fetcher("/api/tasks"). Nếu HTTP lỗi, lỗi mạng, body không phải JSON hoặc tasks không phải mảng thì trả {ok:false,tasks:cached}. Nếu thành công trả {ok:true,tasks} với mảng mới từ JSON. Không sửa cached.',
        'async function syncTasks(fetcher, cached)', 'try {\n  const response = await fetcher("/api/tasks");\n  if (!response.ok) return {ok:false,tasks:cached};\n  const body = await response.json();\n  if (Array.isArray(body?.tasks)) return {ok:true,tasks:body.tasks};\n} catch {}\nreturn {ok:false,tasks:cached};',
        [['syncTasks(async p => new Response(JSON.stringify({tasks:p==="/api/tasks"?[{id:1,title:"CSS",done:false}]:null})),[])',{ok:true,tasks:[taskA]}],['syncTasks(async () => new Response("{"),[{id:2,title:"SQL",done:true}])',{ok:false,tasks:[taskB]}],['syncTasks(async () => new Response("{\\"tasks\\":[]}",{status:503}),[1])',{ok:false,tasks:[1]}],['syncTasks(async () => {throw Error("offline");},[1])',{ok:false,tasks:[1]}],['syncTasks(async () => new Response("{\\"tasks\\":{}}"),[1])',{ok:false,tasks:[1]}]], noHints),
    ],
  ],
  nextjs: [
    [
      F('Khai báo script cho ứng dụng học', 'Trong package.json, đặt name là lesson-app. Khai báo dev, build, start lần lượt chạy next dev, next build, next start.', 'package.json',
        '{"name":"lesson-app","scripts":{"dev":"next dev","build":"next build","start":"next start"}}',
        [['Tên dự án','"name"','lesson-app'],['Phát triển','"scripts.dev"','next dev'],['Build','"scripts.build"','next build'],['Production','"scripts.start"','next start']], noHints, '{"scripts":{}}'),
      F('Viết component theo dõi điểm', 'Tạo Client Component mặc định tên Points nhận {title}. Import useState, đặt const [points, setPoints] từ 0. Render section có h2 từ title và nút hiển thị points. Khi bấm dùng updater để tăng 1.', 'Points.jsx',
        '"use client";\nimport { useState } from "react";\nexport default function Points({title}) {\n const [points,setPoints] = useState(0);\n return <section><h2>{title}</h2><button onClick={() => setPoints(prev => prev + 1)}>{points}</button></section>;\n}',
        [['Client', /^\s*['"]use client['"]/],['Import hook', /import\s*\{\s*useState\s*\}\s*from\s*['"]react['"]/],['Component nhận props', /export\s+default\s+function\s+Points\s*\(\s*\{\s*title\s*\}\s*\)/],['State 0', /\[\s*points\s*,\s*setPoints\s*\]\s*=\s*useState\(\s*0\s*\)/],['Tiêu đề', /<h2>\s*\{\s*title\s*\}\s*<\/h2>/],['Updater và điểm', /<button\b[^]*onClick\s*=\s*\{[^]*setPoints\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1\s*\+\s*1\s*\)[^]*\{\s*points\s*\}\s*<\/button>/]], noHints),
    ],
    [
      F('Trang chờ theo segment', 'Trong app/tracks/loading.jsx xuất mặc định function Loading. Render p với role="status" và nội dung “Đang tải lộ trình…”.', 'app/tracks/loading.jsx',
        'export default function Loading() { return <p role="status">Đang tải lộ trình…</p>; }',
        [['Export đúng', /export\s+default\s+function\s+Loading\s*\(/],['Vai trò và nội dung', /<p\s+role=['"]status['"]>\s*Đang tải lộ trình…\s*<\/p>/]], noHints),
      F('Trang động hiển thị dữ liệu', 'Dùng imports đã cho. Xuất mặc định async function Page({params}). Await params để lấy slug, await loadTrack(slug). Nếu không có track thì gọi notFound(). Nếu có, render Link trỏ /tracks và h1 từ track.title trong fragment.', 'app/tracks/[slug]/page.jsx',
        'import Link from "next/link";\nimport { notFound } from "next/navigation";\nimport { loadTrack } from "@/lib/tracks";\nexport default async function Page({params}) {\n  const {slug}=await params;\n  const track=await loadTrack(slug);\n  if (!track) notFound();\n  return <><Link href="/tracks">Lộ trình</Link><h1>{track.title}</h1></>;\n}',
        [['Trang async', /export\s+default\s+async\s+function\s+Page\s*\(\s*\{\s*params\s*\}\s*\)/],['Lấy slug', /\{\s*slug\s*\}\s*=\s*await\s+params/],['Đọc track', /track\s*=\s*await\s+loadTrack\(\s*slug\s*\)/],['404', /if\s*\(\s*!\s*track\s*\)\s*\{?\s*(?:return\s+)?notFound\s*\(\)/],['Link', /<Link\s+href=['"]\/tracks['"][^>]*>/],['Hiển thị tiêu đề', /<h1>\s*\{\s*track\.title\s*\}\s*<\/h1>/]], noHints,
        'import Link from "next/link";\nimport { notFound } from "next/navigation";\nimport { loadTrack } from "@/lib/tracks";\n'),
    ],
    [
      F('Metadata và ảnh cho trang lộ trình', 'Giữ imports và component khởi đầu. Xuất metadata có title “Kế hoạch học”, description “Theo dõi tiến độ”. Render Image với src="/plan.webp", alt="Lịch học", width={640}, height={360}.', 'app/tracks/page.jsx',
        'import Image from "next/image";\nexport const metadata = { title: "Kế hoạch học", description: "Theo dõi tiến độ" };\nexport default function Page() { return <Image src="/plan.webp" alt="Lịch học" width={640} height={360} />; }',
        [['Metadata', /export\s+const\s+metadata\s*=/],['Title', /title\s*:\s*['"]Kế hoạch học['"]/],['Description', /description\s*:\s*['"]Theo dõi tiến độ['"]/],['Ảnh đúng', /<Image\b(?=[^>]*\bsrc=['"]\/plan\.webp['"])(?=[^>]*\balt=['"]Lịch học['"])/],['Kích thước', /<Image\b(?=[^>]*\bwidth=\{\s*640\s*\})(?=[^>]*\bheight=\{\s*360\s*\})/]], noHints, 'import Image from "next/image";\nexport default function Page() {\n}\n'),
      J('Tổng hợp dữ liệu trang có phân quyền', 'Nhận session và danh sách modules. Thiếu user.id trả {status:401}. Role khác teacher trả {status:403}. Teacher nhận {status:200,total,done,percent}, done là số module done === true. Làm tròn percent xuống, tổng bằng 0 trả percent=0.',
        'function teacherPage(session, modules)', 'const user = session?.user;\nif (!user?.id) return {status:401};\nif (user.role !== "teacher") return {status:403};\nconst total = modules.length;\nconst done = modules.filter(item => item.done === true).length;\nreturn {status:200,total,done,percent:total ? Math.floor(done * 100 / total) : 0};',
        [['teacherPage(null,[])',{status:401}],['teacherPage({user:{role:"teacher"}},[])',{status:401}],['teacherPage({user:{id:"A",role:"student"}},[])',{status:403}],['teacherPage({user:{id:"A",role:"teacher"}},[])',{status:200,total:0,done:0,percent:0}],['teacherPage({user:{id:"A",role:"teacher"}},[{done:true},{done:false},{done:"true"}])',{status:200,total:3,done:1,percent:33}]], noHints),
    ],
  ],
  nodejs: [
    [
      J('Đọc cổng chạy từ cấu hình', 'Nhận chuỗi raw hoặc undefined. Thiếu hoặc trim rỗng dùng 3000. Chuỗi còn lại chỉ được có chữ số và nằm trong 1–65535, sai trả null.',
        'function portFromEnv(raw)', 'const text = raw?.trim() ?? "";\nif (!text) return 3000;\nconst port = Number(text);\nreturn /^\\d+$/.test(text) && port >= 1 && port <= 65535 ? port : null;',
        [['portFromEnv(undefined)',3000],['portFromEnv(" ")',3000],['portFromEnv(" 4321 ")',4321],['portFromEnv("65535")',65535],['portFromEnv("65536")',null],['portFromEnv("1e3")',null],['portFromEnv("0")',null]], noHints),
      J('Nạp cấu hình bất đồng bộ', 'Nhận read(file, encoding). Await read("config.json","utf8") rồi parse JSON. Nếu port kiểu number là số nguyên 1–65535, trả {ok:true,port}. Nếu I/O lỗi, JSON hỏng hoặc port sai, trả {ok:false}.',
        'async function loadSettings(read)', 'try {\n const data = JSON.parse(await read("config.json", "utf8"));\n const port = data?.port;\n return Number.isInteger(port) && port >= 1 && port <= 65535 ? {ok:true,port} : {ok:false};\n} catch { return {ok:false}; }',
        [['loadSettings(async (f,e)=>f==="config.json"&&e==="utf8"?"{\\"port\\":8080}":"{}")',{ok:true,port:8080}],['loadSettings(async()=>"{")',{ok:false}],['loadSettings(async()=>"{\\"port\\":\\"8080\\"}")',{ok:false}],['loadSettings(async()=>"{\\"port\\":0}")',{ok:false}],['loadSettings(async()=>{throw Error("ENOENT")})',{ok:false}]], noHints),
    ],
    [
      J('Phân luồng cập nhật bài học', 'Trả 404 nếu path khác /api/lesson. Đúng path nhưng method khác PATCH trả 405. Body thiếu score số nguyên 0–100 trả 422. Hợp lệ trả 200.',
        'function patchStatus(path, method, body)', 'if (path !== "/api/lesson") return 404;\nif (method !== "PATCH") return 405;\nconst score = body?.score;\nreturn Number.isInteger(score) && score >= 0 && score <= 100 ? 200 : 422;',
        [['patchStatus("/missing","GET",null)',404],['patchStatus("/api/lesson","GET",null)',405],['patchStatus("/api/lesson","PATCH",{score:100})',200],['patchStatus("/api/lesson","PATCH",{score:0})',200],['patchStatus("/api/lesson","PATCH",{score:"9"})',422],['patchStatus("/api/lesson","PATCH",{score:101})',422]], noHints),
      J('Cập nhật có transaction từ pool', 'Dùng client = await pool.connect(). Mở BEGIN, chạy truy vấn cố định UPDATE tasks SET done = $1 WHERE id = $2 RETURNING id với [true,id]. Nếu rows rỗng, ROLLBACK và trả null. Nếu có, COMMIT và trả id từ hàng đầu. Khi lỗi truy vấn, ROLLBACK rồi ném lại lỗi. Luôn release.',
        'async function completeTask(pool, id)', 'const client = await pool.connect();\ntry {\n await client.query("BEGIN");\n const {rows} = await client.query("UPDATE tasks SET done = $1 WHERE id = $2 RETURNING id", [true,id]);\n if (!rows.length) { await client.query("ROLLBACK"); return null; }\n await client.query("COMMIT");\n return rows[0].id;\n} catch (error) { await client.query("ROLLBACK"); throw error; }\nfinally { client.release(); }',
        [
          ['(async () => {const log=[];const client={query:async(q,v)=>{log.push(v?[q,v]:q);return {rows:[{id:7}]}},release:()=>log.push("release")};return [await completeTask({connect:async()=>client},7),log];})()', [7,['BEGIN',['UPDATE tasks SET done = $1 WHERE id = $2 RETURNING id',[true,7]],'COMMIT','release']]],
          ['(async () => {const log=[];const client={query:async q=>{log.push(q.split(" ")[0]);return {rows:[]}},release:()=>log.push("release")};return [await completeTask({connect:async()=>client},7),log];})()', [null,['BEGIN','UPDATE','ROLLBACK','release']]],
          ['(async () => {const log=[];const client={query:async q=>{const verb=q.split(" ")[0];log.push(verb);if(verb==="UPDATE")throw Error("fail")},release:()=>log.push("release")};try {await completeTask({connect:async()=>client},7)}catch(e){log.push(e.message)} return log;})()', ['BEGIN','UPDATE','ROLLBACK','release','fail']],
        ], noHints),
    ],
    [
      J('Kiểm thử phân quyền tài nguyên', 'Hàm nhận requester và ownerId. Trả {status:401} nếu requester không có id; {status:200} nếu role admin hoặc id trùng ownerId, còn lại {status:403}.',
        'function testPermission(requester, ownerId)', 'if (!requester?.id) return {status:401};\nreturn {status:requester.role === "admin" || requester.id === ownerId ? 200 : 403};',
        [['testPermission(null,"1")',{status:401}],['testPermission({role:"admin"},"1")',{status:401}],['testPermission({id:"1",role:"student"},"1")',{status:200}],['testPermission({id:"2",role:"admin"},"1")',{status:200}],['testPermission({id:"2",role:"student"},"1")',{status:403}]], noHints),
      J('Tạo việc và ghi log an toàn', 'Nhận repository, req và log. Với req.user.id thiếu trả {status:401}; body.title trim dưới 2 hoặc sai kiểu trả {status:422}. Hợp lệ gọi repository.create(user.id,title), thành công trả {status:201,body:task}, code 23505 trả {status:409}, lỗi khác trả {status:500}. Mỗi lượt gọi log đúng một lần với {requestId:req.id,status}.',
        'async function postTask(repository, req, log)', 'let response;\nconst owner = req.user?.id;\nconst title = typeof req.body?.title === "string" ? req.body.title.trim() : "";\nif (!owner) response = {status:401};\nelse if (title.length < 2) response = {status:422};\nelse {\n try { response = {status:201,body:await repository.create(owner,title)}; }\n catch (error) { response = {status:error.code === "23505" ? 409 : 500}; }\n}\nlog({requestId:req.id,status:response.status});\nreturn response;',
        [
          ['(async()=>{const logs=[]; return [await postTask({}, {id:"r1"},x=>logs.push(x)),logs]})()', [{status:401},[{requestId:'r1',status:401}]]],
          ['(async()=>{const logs=[]; return [await postTask({}, {id:"r2",user:{id:7},body:{title:" "}},x=>logs.push(x)),logs]})()', [{status:422},[{requestId:'r2',status:422}]]],
          ['(async()=>{const logs=[]; return [await postTask({create:async(owner,title)=>({owner,title})}, {id:"r3",user:{id:7},body:{title:" CSS "}},x=>logs.push(x)),logs]})()', [{status:201,body:{owner:7,title:'CSS'}},[{requestId:'r3',status:201}]]],
          ['postTask({create:async()=>{throw {code:"23505"}}}, {id:"r4",user:{id:7},body:{title:"CSS"}},()=>{})',{status:409}],
          ['postTask({create:async()=>{throw Error("db")}}, {id:"r5",user:{id:7},body:{title:"CSS"}},()=>{})',{status:500}],
        ], noHints),
    ],
  ],
  postgresql: [
    [
      Q('Tìm khóa học có phí', 'Lấy title và fee ở courses có fee lớn hơn 0. Sắp xếp phí giảm dần, nếu hòa dùng id tăng dần.',
        'SELECT title, fee FROM courses WHERE fee > 0 ORDER BY fee DESC, id;', 'title fee', [['JavaScript','700000.00'],['HTML CSS','500000.00']], noHints),
      {
        ...Q('Phân trang điểm đã chấm', 'Từ enrollments, chọn student_id, course_id, score. Bỏ điểm NULL, lấy hàng thứ hai theo score giảm dần, student_id và course_id tăng dần bằng LIMIT và OFFSET.',
        'SELECT student_id,course_id,score FROM enrollments WHERE score IS NOT NULL ORDER BY score DESC,student_id,course_id LIMIT 1 OFFSET 1;', 'student_id course_id score', [[2,1,'76.00']], noHints),
        checks: [
          ['Bỏ điểm chưa chấm', /\bscore\s+IS\s+NOT\s+NULL\b/i],
          ['Trang hai', /\bLIMIT\s+1\s+OFFSET\s+1\b/i],
        ],
      },
    ],
    [
      {
        ...Q('Tạo đăng ký có điểm', 'Thêm đăng ký cho học viên 3 vào khóa 1 với score 87. Dùng RETURNING trả student_id, course_id, score.',
        'INSERT INTO enrollments (student_id,course_id,score) VALUES (3,1,87) RETURNING student_id,course_id,score;', 'student_id course_id score', [[3,1,'87.00']], noHints),
        checks: [['Thêm đăng ký và trả dữ liệu', /\bINSERT\s+INTO\s+enrollments\b[^;]*\bRETURNING\b/i]],
      },
      {
        ...Q('Báo cáo học viên còn thiếu điểm', 'Dùng LEFT JOIN từ students qua enrollments và GROUP BY học viên. Trả name, enrolled và pending kiểu integer. Pending đếm đăng ký có score NULL. Giữ mọi học viên, kể cả chưa đăng ký. Sắp theo students.id.',
        'SELECT s.name,count(e.course_id)::int AS enrolled,(count(e.course_id) FILTER (WHERE e.score IS NULL))::int AS pending\nFROM students s LEFT JOIN enrollments e ON s.id=e.student_id GROUP BY s.id,s.name ORDER BY s.id;', 'name enrolled pending', [['An',2,1],['Bình',1,0],['Chi',0,0]], noHints),
        checks: [
          ['Giữ học viên chưa đăng ký', /\bLEFT\s+(?:OUTER\s+)?JOIN\b/i],
          ['Nhóm theo người học', /\bGROUP\s+BY\b/i],
        ],
      },
    ],
    [
      Q('Kiểm tra bản sao báo cáo bằng view', 'Đọc course_progress. Chọn title, enrolled và graded kiểu integer và cột missing bằng enrolled trừ graded kiểu integer. Chỉ lấy khóa có đăng ký, sắp theo missing giảm dần và id tăng.',
        'SELECT title,enrolled::int,graded::int,(enrolled-graded)::int AS missing FROM course_progress WHERE enrolled > 0 ORDER BY missing DESC,id;', 'title enrolled graded missing', [['JavaScript',1,0,1],['HTML CSS',2,2,0]], noHints),
      {
        ...Q('Cập nhật điểm an toàn bằng savepoint', 'Trong transaction, sửa điểm học viên 1 ở khóa 1 thành 93. Tạo SAVEPOINT preview. Thử sửa điểm học viên 2 cùng khóa thành 92, hoàn tác tới preview, rồi COMMIT. Cuối cùng SELECT student_id và score của khóa 1, sắp theo student_id.',
          'BEGIN;\nUPDATE enrollments SET score=93 WHERE student_id=1 AND course_id=1;\nSAVEPOINT preview;\nUPDATE enrollments SET score=92 WHERE student_id=2 AND course_id=1;\nROLLBACK TO SAVEPOINT preview;\nCOMMIT;\nSELECT student_id,score FROM enrollments WHERE course_id=1 ORDER BY student_id;', 'student_id score', [[1,'93.00'],[2,'76.00']], noHints),
        checks: [['Biên transaction', /\bBEGIN\b[^;]*;[\s\S]*\bCOMMIT\b\s*;/i],
          ['Savepoint trước cập nhật thử', /\bSAVEPOINT\s+preview\s*;\s*UPDATE\s+enrollments\s+SET\s+score\s*=\s*92/i],
          ['Hoàn tác về savepoint trước commit', /\bROLLBACK\s+TO\s+(?:SAVEPOINT\s+)?preview\s*;\s*COMMIT\b/i]],
      },
    ],
  ],
};
