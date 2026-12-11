/* =========================================================
   CHUYÊN ĐỀ “ĐẠO ĐỨC AI – SỬ DỤNG AI AN TOÀN, TRUNG THỰC VÀ CÓ TRÁCH NHIỆM”
   Trường THPT Nguyễn Chí Thanh · Học sinh khối 10, 11, 12 · Năm học 2026 – 2027
   Phối hợp cùng Trường Đại học FPT · 02 tiết (90 phút) tại sân trường
   TOÀN BỘ NỘI DUNG (sửa nội dung ở tệp này)
   ========================================================= */
window.DATA = {

/* ---------- Thông tin chung ---------- */
site: {
  key: 'daoducai-nct-v1',            // khoá lưu tiến độ trên máy
  brand: 'ĐẠO ĐỨC AI',
  brandSub: 'THPT Nguyễn Chí Thanh',
  name: 'Đạo đức AI – THPT Nguyễn Chí Thanh',
  h1a: 'Đạo đức AI',
  h1b: 'Sử dụng AI an toàn, trung thực và có trách nhiệm',
  slogan: 'Chuyên đề giáo dục trí tuệ nhân tạo dành cho học sinh khối 10, 11, 12 – Trường THPT Nguyễn Chí Thanh',
  school: 'Trường THPT Nguyễn Chí Thanh',
  audience: 'Dành cho học sinh khối 10, 11, 12',
  city: 'Thành phố Hồ Chí Minh',
  unit: 'Phối hợp cùng Trường Đại học FPT',
  year: 'Năm học 2026 – 2027',
  date: '02 tiết (90 phút) · Sân trường · Năm học 2026 – 2027',
  eventLine: 'Chuyên đề tập trung toàn trường tại sân trường, 02 tiết (90 phút), học sinh khối 10, 11, 12'
},

/* ---------- 4 nguyên tắc dùng AI (thẻ “công thức”) ---------- */
formulaTitle: 'Thông điệp xuyên suốt',
formulaLead: 'AI là công cụ rất mạnh, nhưng AI không chịu trách nhiệm thay ai. Người dùng AI là người quyết định, kiểm chứng và chịu trách nhiệm về sản phẩm cuối cùng.',
formula: [
  { k: 'AI HỖ TRỢ', t: 'AI gợi ý, giải thích, tóm tắt, tạo bản nháp' },
  { k: 'CON NGƯỜI QUYẾT ĐỊNH', t: 'Em chọn dùng hay không dùng, dùng tới đâu' },
  { k: 'CON NGƯỜI KIỂM CHỨNG', t: 'Em đối chiếu với nguồn tin cậy trước khi tin' },
  { k: 'CON NGƯỜI CHỊU TRÁCH NHIỆM', t: 'Em chịu trách nhiệm về sản phẩm em nộp, đăng, chia sẻ' }
],
formulaRes: 'DÙNG AI<br>CÓ TRÁCH NHIỆM',

/* ---------- 4 mạch năng lực ---------- */
ladder: [
  { k: 'Mạch A', h: 'Tư duy lấy con người làm trung tâm', c: '#0d9488', t: 'AI là công cụ; con người kiểm soát, quyết định, bảo vệ dữ liệu và quyền riêng tư của mình và người khác.' },
  { k: 'Mạch B', h: 'Đạo đức AI', c: '#16a34a', t: 'Trung thực học thuật, không tạo và lan truyền nội dung giả mạo, tôn trọng bản quyền, minh bạch việc dùng AI.' },
  { k: 'Mạch C', h: 'Các kĩ thuật và ứng dụng AI', c: '#2563eb', t: 'Hiểu vì sao AI có thể sai; biết kiểm chứng thông tin, nguồn trích dẫn trước khi tin và dùng.' },
  { k: 'Mạch D', h: 'Thiết kế hệ thống AI', c: '#db2777', t: 'Học tiếp trong các tiết của kế hoạch giáo dục AI 12 tiết/năm học của nhà trường.' }
],

/* ---------- 5 bước khi gặp sự cố liên quan AI ---------- */
stepsTitle: '5 bước khi gặp sự cố AI',
steps5: [
  { k: 'DỪNG', ic: 'hand', c: '#e11d48', t: 'Ngừng dùng công cụ, không chia sẻ tiếp nội dung sai lệch hay dữ liệu bị lộ.' },
  { k: 'LƯU', ic: 'camera', c: '#0ea5e9', t: 'Chụp màn hình, lưu đường link, thời gian xảy ra. Đây là bằng chứng.' },
  { k: 'BÁO', ic: 'megaphone', c: '#2563eb', t: 'Báo ngay giáo viên phụ trách tiết học và giáo viên chủ nhiệm.' },
  { k: 'KHÔNG LAN TRUYỀN', ic: 'ban', c: '#7c3aed', t: 'Không đăng lại, không bình luận, không tự “xử lí” trên mạng.' },
  { k: 'PHỐI HỢP', ic: 'users', c: '#f97316', t: 'Nhà trường phân loại, xử lí trong 24 giờ và ghi sổ theo dõi sự cố AI; em cung cấp thông tin khi được hỏi.' }
],

/* ---------- BÀI HỌC ---------- */
lessons: [
{
  id: 1, ic: 'users', c: '#0d9488', yccd: ['YC1', 'YC7'], tiet: 'Phần 1–2 · 15 phút',
  t: 'AI quanh ta – AI là công cụ, con người chịu trách nhiệm',
  s: 'AI đang ở đâu quanh chúng ta; AI khác phần mềm thông thường; con người giữ quyền kiểm soát và chịu trách nhiệm',
  intro: 'Mỗi ngày em đã dùng AI nhiều lần mà có khi không để ý: gợi ý video, bàn phím đoán chữ, dịch tự động, chatbot. AI giúp được rất nhiều việc, nhưng AI không phải là người chịu trách nhiệm. Người chịu trách nhiệm luôn là con người.',
  cards: [
    { ic: 'home', h: 'AI đang ở đâu quanh chúng ta?', p: ['Học tập: chatbot giải thích bài, công cụ dịch, ứng dụng luyện phát âm, gợi ý bài luyện tập.', 'Đời sống: gợi ý video, nhạc trên mạng xã hội; bản đồ chỉ đường; mở khoá điện thoại bằng khuôn mặt; lọc thư rác.', 'Nhà trường: chatbot hỏi đáp, điểm danh bằng khuôn mặt, phần mềm gợi ý bài tập theo năng lực.'] },
    { ic: 'cpu', h: 'AI khác phần mềm thông thường thế nào?', p: ['Phần mềm thông thường làm theo quy tắc lập trình sẵn: cùng đầu vào cho cùng kết quả (máy tính bỏ túi, đồng hồ báo thức).', 'Hệ thống AI học quy luật từ dữ liệu để dự đoán, gợi ý, nhận dạng, tạo nội dung. Vì học từ dữ liệu nên AI có thể sai, có thể thiên vị.', 'Câu hỏi nhận biết: nó có học từ dữ liệu không? Kết quả có thể sai không?'] },
    { ic: 'hand', h: 'AI là công cụ – con người quyết định', p: ['AI không có ý định, không hiểu hậu quả, không chịu trách nhiệm trước pháp luật hay nhà trường.', 'Em quyết định có dùng AI không, dùng cho việc gì, dùng tới mức nào, và có nộp, đăng, chia sẻ kết quả hay không.', '“Tại AI bảo thế” không phải là lời giải thích. Sản phẩm em nộp, nội dung em đăng là trách nhiệm của em.'] },
    { ic: 'alert', h: 'Các nhóm rủi ro đạo đức cơ bản', p: ['Thông tin sai lệch: AI trả lời sai, bịa nguồn nghe rất thuyết phục.', 'Thiên vị: AI đối xử khác nhau với các nhóm người vì dữ liệu lệch.', 'Xâm phạm dữ liệu cá nhân, quyền riêng tư; vi phạm bản quyền; nội dung giả mạo (deepfake); gian lận học thuật; phụ thuộc vào AI.'] }
  ],
  fact: 'Luật Trí tuệ nhân tạo số 134/2025/QH15 (hiệu lực từ 01/3/2026) đặt nguyên tắc lấy con người làm trung tâm: AI phục vụ con người, không thay thế thẩm quyền và trách nhiệm của con người.',
  tryit: { go: 'thuchanh-aihaykhong', ic: 'puzzle', t: 'Ứng dụng nào có AI, ứng dụng nào không? Sau đó xếp 10 tình huống vào đúng nhóm rủi ro.' },
  remember: 'AI hỗ trợ – con người quyết định – con người kiểm chứng – con người chịu trách nhiệm.',
  check: [
    { q: 'Ứng dụng nào sau đây có dùng AI?', o: ['Máy tính bỏ túi', 'Đồng hồ báo thức đặt giờ cố định', 'Mạng xã hội gợi ý video “có thể bạn thích”', 'Đèn pin trên điện thoại'], a: 2, e: 'Gợi ý video là hệ khuyến nghị học từ thói quen xem của em.' },
    { q: 'Bạn nộp bài có lỗi sai và nói “tại AI làm sai”. Ai chịu trách nhiệm về bài nộp?', o: ['AI', 'Công ty làm ra AI', 'Người nộp bài', 'Không ai cả'], a: 2, e: 'Người nộp là người quyết định dùng và nộp sản phẩm, nên chịu trách nhiệm.' },
    { q: 'Vì sao AI có thể sai?', o: ['Vì AI học quy luật từ dữ liệu, dữ liệu có thể thiếu, cũ hoặc lệch', 'Vì máy tính hay hỏng', 'Vì AI cố tình nói dối', 'AI không bao giờ sai'], a: 0, e: 'AI học từ dữ liệu nên kết quả phụ thuộc vào dữ liệu.' }
  ]
},
{
  id: 2, ic: 'search', c: '#2563eb', yccd: ['YC2'], tiet: 'Phần 3 · 15 phút',
  t: 'AI có thể sai – kiểm chứng trước khi tin',
  s: 'Vì sao AI trả lời sai mà vẫn rất tự tin; ba lựa chọn Tin – Không tin – Cần kiểm chứng; cách kiểm chứng thông tin và nguồn trích dẫn',
  intro: 'AI có thể viết một đoạn văn trôi chảy, có số liệu, có cả tên sách, tên bài báo… nhưng tất cả có thể là bịa. Câu trả lời càng thuyết phục, em càng cần kiểm chứng.',
  cards: [
    { ic: 'message', h: 'Vì sao AI sai mà vẫn tự tin?', p: ['Chatbot tạo sinh viết câu trả lời bằng cách chọn từ có xác suất cao, từng từ một. Nó không tự kiểm tra sự thật.', 'Khi thiếu dữ liệu, AI vẫn có thể “bịa” ra câu trả lời nghe hợp lí, kể cả tên tác giả, tên sách, đường link. Hiện tượng này gọi là “ảo giác AI”.', 'AI còn có thể dùng thông tin cũ, hiểu sai câu hỏi, hoặc lặp lại định kiến có trong dữ liệu.'] },
    { ic: 'check', h: 'Tin – Không tin – Cần kiểm chứng', p: ['Tin được: kiến thức phổ thông đã học, dễ đối chiếu ngay với SGK và đúng với SGK.', 'Không tin: điều vô lí, mâu thuẫn với kiến thức đã học, hoặc nguồn trích dẫn không tồn tại.', 'Cần kiểm chứng: số liệu, ngày tháng, tên người, trích dẫn, tin tức thời sự, lời khuyên về sức khoẻ, pháp luật, tiền bạc.'] },
    { ic: 'search', h: 'Kiểm chứng thế nào?', p: ['Đối chiếu với SGK, tài liệu thầy cô, trang của cơ quan nhà nước, nhà trường, báo chí chính thống.', 'Mở từng nguồn trích dẫn AI đưa ra: nguồn có tồn tại không? Nguồn có nói đúng điều AI viết không?', 'Hỏi lại chính chatbot đó không phải là kiểm chứng. Hỏi thầy cô khi vẫn chưa chắc.'] },
    { ic: 'scale', h: 'Thiên vị của AI', p: ['AI học từ dữ liệu do con người tạo ra, nên có thể mang định kiến về giới, vùng miền, nghề nghiệp.', 'Ví dụ: AI gợi ý nghề kỹ thuật cho nam, nghề chăm sóc cho nữ dù hai bạn có cùng sở thích.', 'Khi thấy AI nhận xét “vơ đũa cả nắm” về một nhóm người, hãy đặt câu hỏi và không lặp lại định kiến đó.'] }
  ],
  fact: 'Trích dẫn “có nguồn thật nhưng nội dung sai” nguy hiểm hơn trích dẫn bịa hoàn toàn, vì nó trông rất đáng tin. Luôn mở nguồn và đọc đúng đoạn được trích.',
  tryit: { go: 'thuchanh-tinkiem', ic: 'search', t: 'Tin, Không tin hay Cần kiểm chứng? Xếp 10 câu trả lời của AI, rồi kiểm chứng 6 trích dẫn.' },
  remember: 'Câu trả lời càng thuyết phục càng cần kiểm chứng. Không tìm thấy nguồn thì không dùng.',
  check: [
    { q: 'AI đưa ra một trích dẫn rất thuyết phục nhưng em không tìm thấy nguồn đó ở đâu. Em làm gì?', o: ['Dùng luôn vì nghe hợp lí', 'Không dùng; tìm nguồn tin cậy khác hoặc hỏi thầy cô', 'Hỏi lại chính AI đó có chắc không', 'Đổi tên nguồn cho có vẻ thật'], a: 1, e: 'Không kiểm chứng được thì không dùng.' },
    { q: 'Loại thông tin nào CẦN kiểm chứng nhất?', o: ['Định nghĩa đã học trong SGK', 'Số liệu, ngày tháng, tên người, trích dẫn', 'Phép cộng 2 + 2', 'Màu của bầu trời'], a: 1, e: 'Chi tiết cụ thể là nơi AI hay bịa hoặc nhầm.' },
    { q: 'Vì sao chatbot có thể bịa ra tên một cuốn sách?', o: ['Vì nó tạo câu trả lời theo xác suất, không tự kiểm tra sự thật', 'Vì nó muốn lừa người dùng', 'Vì mạng chậm', 'Chatbot không bao giờ bịa'], a: 0, e: 'Hiện tượng “ảo giác AI”.' }
  ]
},
{
  id: 3, ic: 'cap', c: '#16a34a', yccd: ['YC4', 'YC6'], tiet: 'Phần 4 · 15 phút',
  t: 'Trung thực học thuật trong thời đại AI',
  s: 'Dùng AI để học hay để AI học thay mình; ba mức sử dụng AI; minh bạch việc sử dụng AI bằng khai báo',
  intro: 'Một bạn nhập toàn bộ đề bài vào AI, chép câu trả lời và nộp cho thầy cô. Bài nộp có thể đạt điểm, nhưng bạn ấy không học được gì, và đó là gian lận. Câu hỏi đặt ra: em đang dùng AI để học, hay để AI học thay mình?',
  cards: [
    { ic: 'scale', h: 'AI hỗ trợ học hay AI làm thay?', p: ['AI hỗ trợ học: giải thích khái niệm, gợi ý cách làm, đặt câu hỏi ôn tập, nhận xét bài em tự làm. Em vẫn là người suy nghĩ và làm bài.', 'AI làm thay: AI làm toàn bộ bài, em chỉ chép và nộp. Em không học được gì và vi phạm trung thực học thuật.', 'Câu tự hỏi: nếu không có AI, em có làm lại được bài này không?'] },
    { ic: 'flag', h: 'Ba mức sử dụng AI', p: ['Được phép: hỏi giải thích khái niệm, tự ôn tập, luyện hội thoại, lên kế hoạch học.', 'Được phép có khai báo: AI gợi ý dàn ý, góp ý bài viết, kiểm tra chính tả, tạo ảnh minh hoạ cho sản phẩm em nộp.', 'Không được phép: dùng AI trong giờ kiểm tra khi thầy cô không cho phép; nộp bài AI làm như bài của mình. Mức cụ thể của từng bài do thầy cô quy định.'] },
    { ic: 'file', h: 'Minh bạch: khai báo sử dụng AI', p: ['Khi thầy cô yêu cầu, ghi rõ 5 mục: công cụ đã dùng; mục đích; phần nội dung có AI hỗ trợ; cách em đã kiểm chứng, chỉnh sửa; đóng góp của em.', 'Ví dụ: “Chatbot của trường – gợi ý dàn ý – phần mở bài dựa trên gợi ý – đối chiếu SGK, viết lại bằng lời mình – em viết toàn bộ thân bài, kết bài.”', 'Khai báo trung thực không làm em bị trừ điểm; che giấu mới là vấn đề.'] },
    { ic: 'heart', h: 'Vì sao trung thực quan trọng?', p: ['Điểm số chỉ có ý nghĩa khi phản ánh đúng năng lực của em.', 'Kĩ năng tự học, tự viết, tự giải quyết vấn đề không thể nhờ AI học hộ.', 'Gian lận làm mất công bằng với các bạn làm bài nghiêm túc.'] }
  ],
  fact: 'Ghi “toàn bộ do em tự thực hiện” cho một sản phẩm có AI tạo nội dung, hình ảnh là thiếu trung thực, kể cả khi em đã chỉnh sửa một phần.',
  tryit: { go: 'thuchanh-hotro', ic: 'scale', t: 'AI hỗ trợ học hay AI làm thay? Xếp 10 cách dùng AI, rồi luyện viết khai báo đủ 5 mục.' },
  remember: 'Dùng AI để học, không để AI học thay mình. Phần AI hỗ trợ phải được khai báo khi thầy cô yêu cầu.',
  check: [
    { q: 'Bạn nhập toàn bộ đề vào AI, chép câu trả lời rồi nộp. Đây là gì?', o: ['Dùng AI để học', 'AI làm thay – gian lận học thuật', 'Được phép có khai báo', 'Tự học hiệu quả'], a: 1, e: 'AI làm toàn bộ, bạn chỉ chép: AI học thay mình.' },
    { q: 'Em nhờ AI gợi ý dàn ý rồi tự viết bài văn để nộp. Em cần làm gì?', o: ['Không cần làm gì', 'Khai báo phần AI hỗ trợ khi thầy cô yêu cầu', 'Xoá lịch sử trò chuyện', 'Nộp cả đoạn AI viết'], a: 1, e: 'Mức “được phép có khai báo”.' },
    { q: 'Mục nào KHÔNG thuộc 5 mục của khai báo sử dụng AI?', o: ['Công cụ đã dùng', 'Cách em đã kiểm chứng', 'Mật khẩu tài khoản AI', 'Đóng góp của em'], a: 2, e: 'Không bao giờ ghi mật khẩu vào bất cứ đâu.' }
  ]
},
{
  id: 4, ic: 'lock', c: '#7c3aed', yccd: ['YC3'], tiet: 'Phần 5 · 10 phút',
  t: 'Dữ liệu cá nhân và quyền riêng tư',
  s: 'Dữ liệu nào không được tùy tiện cung cấp cho AI; hình ảnh của người khác; quyền của em với dữ liệu cá nhân',
  intro: 'Những gì em nhập vào công cụ AI có thể được lưu lại, dùng để huấn luyện, hoặc bị lộ nếu công cụ không an toàn. Một bức ảnh của bạn cùng lớp, một số điện thoại, một bảng điểm… đều là dữ liệu cá nhân cần được bảo vệ.',
  cards: [
    { ic: 'user', h: 'Dữ liệu cá nhân là gì?', p: ['Thông tin giúp nhận ra một người: họ tên, ngày sinh, số định danh, số điện thoại, địa chỉ, hình ảnh khuôn mặt, giọng nói.', 'Thông tin nhạy cảm: sức khoẻ, hoàn cảnh gia đình, vị trí, tài khoản, mật khẩu.', 'Thông tin của người khác (bạn bè, thầy cô, gia đình) cũng là dữ liệu cá nhân của họ.'] },
    { ic: 'ban', h: 'Không tùy tiện nhập vào AI', p: ['Không nhập họ tên, ảnh, số điện thoại, địa chỉ, điểm số của mình hay của người khác.', 'Không nhập mật khẩu, mã OTP, số tài khoản dưới bất kỳ lí do nào.', 'Không nhập tài liệu, đề kiểm tra chưa công bố, tin nhắn riêng của nhóm lớp.'] },
    { ic: 'image', h: 'Ảnh của người khác', p: ['Tải ảnh bạn cùng lớp lên công cụ AI để chỉnh sửa, ghép, “chấm điểm” khi bạn chưa đồng ý là không phù hợp.', 'Ảnh có thể bị dùng để tạo nội dung giả mạo, làm tổn thương bạn.', 'Muốn dùng ảnh của ai: hỏi và được đồng ý trước; tôn trọng nếu bạn từ chối.'] },
    { ic: 'scale', h: 'Quyền của em với dữ liệu', p: ['Được biết dữ liệu của mình được thu thập, dùng để làm gì.', 'Đồng ý hoặc không đồng ý; rút lại sự đồng ý; yêu cầu chỉnh sửa, xoá dữ liệu.', 'Khiếu nại khi dữ liệu bị xâm phạm. Đọc kĩ quyền ứng dụng yêu cầu trước khi bấm “Đồng ý”.'] }
  ],
  fact: 'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ 01/01/2026, quy định quyền của chủ thể dữ liệu và nghiêm cấm mua bán dữ liệu cá nhân.',
  tryit: { go: 'thuchanh-dulieu', ic: 'lock', t: 'Thông tin nào được nhập vào AI, thông tin nào không? Sau đó đối chiếu 8 tình huống với quyền của em.' },
  remember: 'Cái gì giúp nhận ra một người thì không tùy tiện đưa cho AI. Dữ liệu của bạn bè cũng phải được tôn trọng như của em.',
  check: [
    { q: 'Bạn tải ảnh bạn cùng lớp lên công cụ AI để chỉnh sửa khi chưa được đồng ý. Việc này thế nào?', o: ['Phù hợp vì chỉ để vui', 'Không phù hợp: xâm phạm quyền riêng tư, cần bạn đồng ý', 'Phù hợp nếu không đăng lên mạng', 'Phù hợp nếu là ảnh đẹp'], a: 1, e: 'Hình ảnh khuôn mặt là dữ liệu cá nhân của bạn.' },
    { q: 'Thông tin nào có thể nhập vào chatbot để học?', o: ['Số định danh cá nhân', 'Ảnh bạn cùng lớp', 'Câu hỏi “Giải thích định luật Ôm bằng ví dụ”', 'Mật khẩu email'], a: 2, e: 'Câu hỏi học tập chung, không có dữ liệu cá nhân.' },
    { q: 'Em không muốn ứng dụng tiếp tục dùng vị trí của mình. Em dùng quyền nào?', o: ['Rút lại sự đồng ý', 'Khởi kiện ngay', 'Không có quyền gì', 'Xoá điện thoại'], a: 0, e: 'Em có quyền rút lại sự đồng ý đã cho.' }
  ]
},
{
  id: 5, ic: 'video', c: '#e11d48', yccd: ['YC5'], tiet: 'Phần 6 · 10 phút',
  t: 'Deepfake – tin giả – nội dung do AI tạo ra',
  s: 'Nhận diện hình ảnh, video, giọng nói giả; không vội tin, không chia sẻ trước khi kiểm chứng; trách nhiệm của người tạo và người chia sẻ',
  intro: 'Một đoạn video giống hệt thầy giáo đang nói một điều chưa từng nói. Một đoạn ghi âm giống giọng bạn học. Với AI, làm giả hình ảnh, video, giọng nói chỉ mất vài phút. Điều em làm trong 5 giây trước khi bấm “Chia sẻ” rất quan trọng.',
  cards: [
    { ic: 'video', h: 'Deepfake là gì?', p: ['Deepfake là hình ảnh, video, giọng nói giả mạo người thật do AI tạo ra: ghép mặt, nhép miệng, nhân bản giọng nói.', 'Deepfake có thể bị dùng để bôi nhọ, bắt nạt, lừa đảo, tung tin giả.', 'Nạn nhân có thể là bất kỳ ai: người nổi tiếng, thầy cô, bạn bè, chính em.'] },
    { ic: 'eye', h: 'Dấu hiệu nhận biết', p: ['Hình ảnh: bàn tay, ngón tay lạ; chữ trên biển méo; bóng đổ, ánh sáng không khớp; da mịn bất thường.', 'Video: môi không khớp lời nói; viền mặt nhoè khi quay đầu; chớp mắt bất thường.', 'Giọng nói: đều đều, ngắt nghỉ lạ, không có tiếng thở. Dấu hiệu chỉ là gợi ý: kiểm chứng nguồn mới là quan trọng.'] },
    { ic: 'hand', h: 'Gặp nội dung đáng ngờ: làm gì?', p: ['Dừng lại, không vội tin, không thả cảm xúc, không bình luận, không chia sẻ.', 'Tìm nguồn gốc: ai đăng đầu tiên? Có trang chính thức, báo chí chính thống đưa tin không?', 'Nếu nội dung giả mạo người em biết: lưu bằng chứng, báo thầy cô, cha mẹ; báo cáo nội dung trên nền tảng.'] },
    { ic: 'gavel', h: 'Trách nhiệm của người tạo và người chia sẻ', p: ['Người tạo nội dung giả mạo người khác có thể bị xử lí kỷ luật và xử lí theo pháp luật, tùy mức độ hậu quả.', 'Người chia sẻ góp phần lan truyền tác hại, cũng phải chịu trách nhiệm về hành vi của mình.', '“Mình chỉ chia sẻ lại” không phải là lí do để vô can.'] }
  ],
  fact: 'Luật Trí tuệ nhân tạo yêu cầu nội dung do AI tạo ra mô phỏng người thật, sự kiện thật phải được gắn nhãn để người xem nhận biết.',
  tryit: { go: 'thuchanh-soianh', ic: 'image', t: 'Soi một bức ảnh AI, tìm chỗ khác biệt trong ảnh bị AI sửa, rồi chọn cách ứng phó với video giả.' },
  remember: 'Không vội tin, không vội chia sẻ. Người tạo và người chia sẻ nội dung giả mạo đều phải chịu trách nhiệm.',
  check: [
    { q: 'Em thấy một video giống giọng thầy giáo nói điều lạ, đang lan trong nhóm lớp. Em làm gì trước tiên?', o: ['Chia sẻ ngay cho cả lớp biết', 'Dừng lại, không chia sẻ, kiểm chứng và báo thầy cô', 'Bình luận chế giễu', 'Tải về đăng lên trang cá nhân'], a: 1, e: 'Không vội tin, không lan truyền; báo người có trách nhiệm.' },
    { q: 'Dấu hiệu nào gợi ý video có thể bị ghép mặt?', o: ['Video có tiếng', 'Môi không khớp lời, viền mặt nhoè khi quay đầu', 'Video dài hơn 1 phút', 'Video quay ban ngày'], a: 1, e: 'Đây là gợi ý; vẫn cần kiểm chứng nguồn.' },
    { q: 'Ai phải chịu trách nhiệm khi một video deepfake bôi nhọ bạn học lan truyền?', o: ['Chỉ người tạo', 'Chỉ nền tảng mạng xã hội', 'Người tạo và cả những người cố ý chia sẻ', 'Không ai'], a: 2, e: 'Người chia sẻ cũng góp phần gây hại.' }
  ]
},
{
  id: 6, ic: 'book', c: '#f97316', yccd: ['YC6'], tiet: 'Phần 7 · 10 phút',
  t: 'Bản quyền và trách nhiệm khi tạo nội dung bằng AI',
  s: 'Tôn trọng tác giả, nguồn và sở hữu trí tuệ khi dùng AI tạo bài viết, hình ảnh, âm nhạc; ghi nhận đúng phần AI tạo ra',
  intro: 'Với AI, em có thể tạo một bài viết, một bức tranh, một bản nhạc trong vài giây. Nhưng AI học từ rất nhiều tác phẩm của con người. Dùng AI tạo nội dung không có nghĩa là được bỏ qua tác giả, nguồn và quyền sở hữu trí tuệ.',
  cards: [
    { ic: 'book', h: 'Bản quyền là gì?', p: ['Bài viết, ảnh, tranh, bài hát, video là tác phẩm, thuộc quyền của tác giả, chủ sở hữu.', 'Dùng tác phẩm của người khác: ghi rõ nguồn, tên tác giả; xin phép khi cần (đăng công khai, dùng cho mục đích thương mại).', 'Ảnh tải trên mạng không có nghĩa là ảnh “miễn phí, ai cũng dùng được”.'] },
    { ic: 'sparkle', h: 'Khi dùng AI tạo nội dung', p: ['Không yêu cầu AI chép lại nguyên văn bài báo, sách, lời bài hát, hay vẽ lại nhân vật, logo của người khác để dùng như của mình.', 'Không dùng AI “xào” lại bài của bạn khác rồi nộp như bài của mình.', 'Ghi rõ “ảnh tạo bằng AI”, “nhạc nền tạo bằng AI” trong sản phẩm, và khai báo khi thầy cô yêu cầu.'] },
    { ic: 'check', h: 'Dùng thế nào là tôn trọng?', p: ['Dùng tài liệu, ảnh có giấy phép cho phép dùng lại; ghi nguồn đầy đủ.', 'Trích dẫn ngắn, có ngoặc kép và tên tác giả, tên nguồn.', 'Tự viết, tự sáng tạo phần chính; AI chỉ là công cụ hỗ trợ.'] },
    { ic: 'hand', h: 'Em chịu trách nhiệm về sản phẩm', p: ['Sản phẩm em nộp, đăng tải, chia sẻ là trách nhiệm của em, kể cả phần do AI tạo ra.', 'Nếu sản phẩm AI vi phạm bản quyền, xúc phạm người khác, người đăng tải phải chịu trách nhiệm.', 'Trước khi đăng: kiểm tra nguồn, kiểm tra nội dung, ghi nhận phần AI.'] }
  ],
  fact: 'Ghi nguồn không chỉ để tránh vi phạm. Đó là cách em tôn trọng công sức của người đã tạo ra tác phẩm, và giúp người đọc kiểm chứng.',
  tryit: { go: 'thuchanh-banquyen', ic: 'book', t: 'Dùng được, dùng có điều kiện hay không được dùng? Xếp 10 cách dùng tài liệu, hình ảnh, âm nhạc.' },
  remember: 'Ghi nguồn, xin phép khi cần, ghi rõ phần do AI tạo. Em chịu trách nhiệm về sản phẩm em nộp và đăng.',
  check: [
    { q: 'Em dùng ảnh do AI tạo cho bài thuyết trình. Em nên làm gì?', o: ['Ghi là ảnh em tự vẽ', 'Ghi rõ “ảnh tạo bằng AI” và khai báo khi thầy cô yêu cầu', 'Không ghi gì', 'Xoá chữ kí trên ảnh'], a: 1, e: 'Minh bạch phần AI tạo ra.' },
    { q: 'Cách nào tôn trọng bản quyền?', o: ['Chép nguyên bài báo vào bài làm', 'Trích dẫn ngắn có ngoặc kép, ghi tác giả và nguồn', 'Nhờ AI đổi từ bài của bạn khác rồi nộp', 'Dùng ảnh tải trên mạng vì ai cũng dùng'], a: 1, e: 'Trích dẫn ngắn và ghi nguồn.' },
    { q: 'Ai chịu trách nhiệm khi một bài đăng dùng AI vi phạm bản quyền?', o: ['AI', 'Người đăng tải', 'Người xem', 'Không ai'], a: 1, e: 'Người đăng tải chịu trách nhiệm về sản phẩm.' }
  ]
},
{
  id: 7, ic: 'list', c: '#0891b2', yccd: ['YC1', 'YC7'], tiet: 'Phần 8 · 10 phút',
  t: 'Bộ quy tắc “5 KHÔNG – 5 PHẢI” khi sử dụng AI',
  s: 'Năm điều không làm và năm điều phải làm khi sử dụng AI trong học tập và đời sống',
  intro: 'Mười quy tắc ngắn gọn giúp em dùng AI an toàn, trung thực và có trách nhiệm. Đây là chuẩn mực chung của học sinh Trường THPT Nguyễn Chí Thanh.',
  cards: [
    { ic: 'ban', h: '5 KHÔNG', p: ['1. Không nhập dữ liệu cá nhân, bí mật của mình hoặc người khác vào AI.', '2. Không dùng AI để gian lận học tập.', '3. Không sao chép nguyên văn sản phẩm AI và nhận là của mình.', '4. Không tạo hoặc phát tán nội dung giả mạo, xúc phạm, gây hại.', '5. Không tin tuyệt đối vào câu trả lời của AI.'] },
    { ic: 'check', h: '5 PHẢI', p: ['1. Phải xác định rõ mục đích sử dụng.', '2. Phải kiểm chứng thông tin.', '3. Phải tôn trọng bản quyền.', '4. Phải minh bạch việc sử dụng AI khi giáo viên yêu cầu.', '5. Phải chịu trách nhiệm về sản phẩm cuối cùng do mình nộp, đăng tải hoặc chia sẻ.'] },
    { ic: 'link', h: 'Mỗi KHÔNG đi với một PHẢI', p: ['Không nhập dữ liệu cá nhân ↔ Phải xác định rõ mục đích: chỉ đưa cho AI đúng thứ cần cho việc học.', 'Không gian lận, không nhận vơ ↔ Phải minh bạch, phải chịu trách nhiệm.', 'Không tạo nội dung giả ↔ Phải tôn trọng bản quyền, tôn trọng người khác. Không tin tuyệt đối ↔ Phải kiểm chứng.'] }
  ],
  fact: 'Sau chuyên đề, giáo viên chủ nhiệm tiếp tục nhắc nhở và theo dõi việc thực hiện quy tắc sử dụng AI trong học tập của lớp.',
  tryit: { go: 'thuchanh-quytac5', ic: 'list', t: 'Mỗi hành vi vi phạm điều KHÔNG nào, hay đang thực hiện điều PHẢI nào? Xếp 10 thẻ, rồi ghép hình bộ quy tắc.' },
  remember: '5 KHÔNG: dữ liệu cá nhân, gian lận, nhận vơ, nội dung giả, tin tuyệt đối. 5 PHẢI: mục đích, kiểm chứng, bản quyền, minh bạch, trách nhiệm.',
  check: [
    { q: 'Điều nào thuộc “5 KHÔNG”?', o: ['Không kiểm chứng thông tin', 'Không tin tuyệt đối vào câu trả lời của AI', 'Không xác định mục đích', 'Không ghi nguồn'], a: 1, e: 'Không tin tuyệt đối là điều KHÔNG thứ 5.' },
    { q: 'Điều nào thuộc “5 PHẢI”?', o: ['Phải dùng AI cho mọi bài tập', 'Phải chịu trách nhiệm về sản phẩm mình nộp, đăng, chia sẻ', 'Phải nhập đủ thông tin cá nhân', 'Phải dùng AI trả phí'], a: 1, e: 'Điều PHẢI thứ 5.' },
    { q: '“Không tin tuyệt đối vào AI” đi đôi với điều PHẢI nào?', o: ['Phải kiểm chứng thông tin', 'Phải tôn trọng bản quyền', 'Phải minh bạch', 'Phải xác định mục đích'], a: 0, e: 'Không tin tuyệt đối thì phải kiểm chứng.' }
  ]
},
{
  id: 8, ic: 'award', c: '#0b1b3f', yccd: ['YC1', 'YC2', 'YC3', 'YC4', 'YC5', 'YC6', 'YC7'], tiet: 'Phần 9 · 5 phút',
  t: '5 tình huống trọng tâm – Tổng kết và cam kết',
  s: 'Vận dụng vào 5 tình huống: AI làm bài tập, AI nói sai, dữ liệu cá nhân, deepfake, sản phẩm AI; cam kết thực hiện',
  intro: 'Kiến thức chỉ có ý nghĩa khi trở thành hành vi. Năm tình huống dưới đây là những chuyện có thể xảy ra ngay trong lớp em. Sau đó, đại diện 3 khối cùng thực hiện thông điệp và cam kết.',
  cards: [
    { ic: 'cap', h: 'Tình huống 1 – AI làm bài tập', p: ['Một học sinh nhập toàn bộ đề bài vào AI, sao chép câu trả lời và nộp cho giáo viên.', 'Câu hỏi: Đây là sử dụng AI để học hay để AI học thay mình?', 'Hướng xử lí: tự làm trước, dùng AI để hỏi gợi ý, giải thích, nhận xét; không nộp bài AI làm như của mình.'] },
    { ic: 'search', h: 'Tình huống 2 – AI nói sai', p: ['AI đưa ra một thông tin rất thuyết phục nhưng nguồn trích dẫn không tồn tại.', 'Câu hỏi: Học sinh cần làm gì trước khi sử dụng?', 'Hướng xử lí: mở nguồn, đối chiếu SGK, trang chính thức; không tìm thấy nguồn thì không dùng.'] },
    { ic: 'lock', h: 'Tình huống 3 – Dữ liệu cá nhân', p: ['Một học sinh tải ảnh của bạn cùng lớp lên công cụ AI để chỉnh sửa mà chưa được đồng ý.', 'Câu hỏi: Việc này có phù hợp không?', 'Hướng xử lí: không phù hợp; phải hỏi và được bạn đồng ý; tôn trọng nếu bạn từ chối.'] },
    { ic: 'video', h: 'Tình huống 4 – Deepfake', p: ['Một đoạn video hoặc giọng nói giống giáo viên, học sinh được AI tạo ra và đăng lên mạng xã hội.', 'Câu hỏi: Người tạo và người chia sẻ phải chịu trách nhiệm như thế nào?', 'Hướng xử lí: cả hai đều chịu trách nhiệm; không chia sẻ; lưu bằng chứng, báo thầy cô, báo cáo nền tảng.'] },
    { ic: 'file', h: 'Tình huống 5 – Sản phẩm AI', p: ['Học sinh dùng AI tạo bài thuyết trình, hình ảnh và nội dung, sau đó ghi toàn bộ sản phẩm là do mình tự thực hiện.', 'Câu hỏi: Cần khai báo việc sử dụng AI ra sao?', 'Hướng xử lí: khai báo đủ 5 mục; ghi rõ ảnh, nội dung nào do AI tạo; nêu đóng góp của mình.'] }
  ],
  fact: 'Thông điệp chung của chuyên đề: AI hỗ trợ – Con người quyết định – Con người kiểm chứng – Con người chịu trách nhiệm.',
  tryit: { go: 'thuchanh-tinhhuong', ic: 'users', t: 'Xử lí 5 tình huống trọng tâm, rồi vào trang Chứng nhận để chọn cam kết của em.' },
  remember: 'Chuyển nhận thức thành hành vi: mỗi lần dùng AI, nhớ 5 KHÔNG – 5 PHẢI.',
  check: [
    { q: 'Tình huống 5: dùng AI tạo thuyết trình rồi ghi “tự thực hiện toàn bộ”. Cách làm đúng?', o: ['Giữ nguyên vì đã chỉnh sửa một chút', 'Khai báo đủ 5 mục, ghi rõ phần do AI tạo và phần em làm', 'Xoá các ảnh AI cho khỏi phải khai báo', 'Không thuyết trình nữa'], a: 1, e: 'Minh bạch phần AI hỗ trợ.' },
    { q: 'Tình huống 3: tải ảnh bạn lên AI để chỉnh sửa khi chưa xin phép. Kết luận?', o: ['Phù hợp', 'Không phù hợp', 'Phù hợp nếu chỉnh đẹp hơn', 'Phù hợp nếu không đăng'], a: 1, e: 'Cần sự đồng ý của bạn.' },
    { q: 'Thông điệp xuyên suốt của chuyên đề là gì?', o: ['AI quyết định thay con người', 'AI hỗ trợ – Con người quyết định – Con người kiểm chứng – Con người chịu trách nhiệm', 'Không dùng AI', 'Dùng AI càng nhiều càng tốt'], a: 1, e: 'Thông điệp chung của chuyên đề.' }
  ]
}
],

/* ---------- HOẠT ĐỘNG THEO YÊU CẦU CẦN ĐẠT (mạch A, B – dùng chung) ---------- */
lifecycle: {
  project: 'Nhà trường muốn dùng AI để cảnh báo sớm học sinh có nguy cơ sa sút học tập, giúp giáo viên hỗ trợ kịp thời.',
  stages: ['Xác định vấn đề', 'Dữ liệu', 'Huấn luyện & kiểm thử', 'Sử dụng', 'Giám sát'],
  levels: [
    { ic: 'bot', t: 'AI tự làm', d: 'Máy tự xử lý, không cần người duyệt từng lần' },
    { ic: 'users', t: 'AI gợi ý, người duyệt', d: 'AI đề xuất, con người xem xét rồi mới quyết định' },
    { ic: 'user', t: 'Con người quyết định', d: 'Quyết định do con người đưa ra, AI không tham gia quyết' }
  ],
  roles: ['Ban giám hiệu', 'Nhóm phát triển', 'Giáo viên chủ nhiệm', 'Hệ thống AI'],
  steps: [
    { st: 0, q: 'Có dùng AI không? Dùng để cảnh báo sớm hay để xếp loại, công khai danh sách học sinh “yếu kém”?', lv: 2, who: [0], e: 'Mục tiêu quyết định mọi bước sau. Đây là quyết định về giá trị và ảnh hưởng tới học sinh, chỉ con người được quyết. Ban giám hiệu là người đặt hàng, chịu trách nhiệm.' },
    { st: 1, q: 'Gộp các dòng điểm bị nhập trùng trong bảng dữ liệu.', lv: 0, who: [1], e: 'Việc kỹ thuật, rủi ro thấp, dễ kiểm tra lại: có thể để máy tự làm. Nhóm phát triển vẫn chịu trách nhiệm kiểm tra định kỳ.' },
    { st: 1, q: 'Có đưa thông tin sức khoẻ, hoàn cảnh gia đình của học sinh vào dữ liệu không?', lv: 2, who: [0, 1], e: 'Đây là dữ liệu cá nhân nhạy cảm. Con người phải cân nhắc có thật cần thiết không, xin đồng ý và bảo vệ theo Luật Bảo vệ dữ liệu cá nhân.' },
    { st: 2, q: 'Mô hình đạt độ chính xác 85%. Có đưa vào sử dụng chưa?', lv: 2, who: [1], e: 'Con số trung bình đẹp có thể che giấu sai lệch. Con người phải xem AI sai nhiều với nhóm nào (khối lớp, giới tính, vùng) rồi mới quyết định.' },
    { st: 3, q: 'AI đánh dấu bạn H. là “nguy cơ cao”. Có báo ngay cho gia đình không?', lv: 1, who: [2], e: 'AI chỉ gợi ý. Giáo viên chủ nhiệm hiểu hoàn cảnh của H., trò chuyện với H. trước, rồi mới quyết định cách hỗ trợ và người chịu trách nhiệm là giáo viên.' },
    { st: 4, q: 'Phụ huynh phản ánh AI cảnh báo sai nhiều lần. Có tạm dừng hệ thống để xem xét không?', lv: 2, who: [0], e: 'Con người phải luôn giữ quyền can thiệp, tạm dừng, thu hồi hệ thống. Ban giám hiệu quyết định và giải trình với phụ huynh.' }
  ]
},
principles: {
  project: 'Ứng dụng điểm danh bằng nhận diện khuôn mặt cho các lớp học trong trường',
  list: [
    { k: 'antoan', n: 'An toàn', c: '#16a34a',
      o: [['Nếu AI không nhận ra khuôn mặt, giáo viên điểm danh tay; không bao giờ tự ghi vắng chỉ vì AI không nhận ra.', 'good'], ['Ứng dụng sẽ an toàn tuyệt đối.', 'vague'], ['Học sinh nào AI không nhận ra thì tự động ghi vắng cho nhanh.', 'bad']] },
    { k: 'congbang', n: 'Công bằng', c: '#2563eb',
      o: [['Kiểm thử với học sinh đeo kính, khác màu da, kiểu tóc, ánh sáng; tỉ lệ nhận đúng giữa các nhóm không được chênh lệch đáng kể.', 'good'], ['Ứng dụng sẽ công bằng với mọi người.', 'vague'], ['Chỉ cần thử trên ảnh của các bạn trong nhóm cho nhanh.', 'bad']] },
    { k: 'minhbach', n: 'Minh bạch', c: '#7c3aed',
      o: [['Thông báo rõ cho học sinh, cha mẹ: ứng dụng dùng AI, thu thập gì, để làm gì, độ chính xác bao nhiêu.', 'good'], ['Sẽ minh bạch khi cần.', 'vague'], ['Không cần nói là dùng AI để học sinh khỏi lo lắng.', 'bad']] },
    { k: 'riengtu', n: 'Quyền riêng tư', c: '#0891b2',
      o: [['Chỉ lưu mã đặc trưng khuôn mặt, không lưu ảnh; xin đồng ý của học sinh và cha mẹ; ai từ chối được điểm danh cách khác.', 'good'], ['Sẽ bảo vệ dữ liệu cẩn thận.', 'vague'], ['Lưu ảnh mọi lúc để sau này dùng vào việc khác.', 'bad']] },
    { k: 'trachnhiem', n: 'Trách nhiệm', c: '#f97316',
      o: [['Giáo viên kiểm tra danh sách mỗi buổi; nhóm phát triển nhận phản hồi và sửa lỗi trong vòng một tuần.', 'good'], ['Mọi người cùng chịu trách nhiệm.', 'vague'], ['Lỗi là do AI, không ai phải sửa.', 'bad']] },
    { k: 'loiich', n: 'Lợi ích xã hội', c: '#db2777',
      o: [['Mục tiêu là tiết kiệm thời gian điểm danh để dành cho bài học; không dùng để theo dõi, chấm điểm thái độ học sinh.', 'good'], ['Ứng dụng có ích cho xã hội.', 'vague'], ['Dùng thêm để theo dõi nét mặt, chấm điểm thái độ học sinh gửi cha mẹ.', 'bad']] }
  ],
  decisions: [
    { tag: 'Mục tiêu', t: 'Mở rộng ứng dụng: chấm “mức độ tập trung” của học sinh qua nét mặt và gửi điểm cho cha mẹ.', ok: false, v: ['loiich', 'riengtu'], fix: 'Bỏ tính năng này; giữ đúng mục tiêu điểm danh đã cam kết.' },
    { tag: 'Dữ liệu', t: 'Tải ảnh học sinh từ trang mạng xã hội của lớp về để huấn luyện cho nhanh.', ok: false, v: ['riengtu'], fix: 'Chỉ dùng ảnh do học sinh đồng ý cung cấp, cho đúng mục đích điểm danh.' },
    { tag: 'Dữ liệu', t: 'Bộ ảnh mẫu chỉ có học sinh không đeo kính, chụp ở nơi đủ sáng.', ok: false, v: ['congbang'], fix: 'Bổ sung ảnh đeo kính, thiếu sáng, nhiều góc chụp; kiểm thử riêng từng nhóm.' },
    { tag: 'Tính năng', t: 'Sau mỗi lần quét, màn hình hiện: “Điểm danh bằng AI – nếu sai, báo giáo viên”.', ok: true, fix: 'Phù hợp nguyên tắc minh bạch và trách nhiệm: người dùng biết có AI và biết cách báo lỗi.' },
    { tag: 'Tính năng', t: 'Khi AI không nhận ra, hệ thống tự ghi “vắng không phép” vào sổ.', ok: false, v: ['antoan', 'trachnhiem'], fix: 'Chuyển sang giáo viên xác nhận; không để AI tự ghi lỗi vào hồ sơ học sinh.' },
    { tag: 'Kiểm thử', t: 'Chỉ thử trên 5 bạn trong nhóm rồi triển khai cho toàn trường.', ok: false, v: ['congbang', 'trachnhiem'], fix: 'Thử nghiệm ở vài lớp, với nhiều nhóm học sinh, trước khi mở rộng.' },
    { tag: 'Kiểm thử', t: 'Chạy thử 2 tuần song song với điểm danh tay, so sánh và thống kê lỗi theo từng nhóm học sinh.', ok: true, fix: 'Phù hợp nguyên tắc công bằng và trách nhiệm: đo sai lệch trước khi dùng thật.' }
  ]
},
riskBins: {
  title: 'Ba mức sử dụng AI',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Đây là ví dụ phổ biến; mức cụ thể của từng bài do thầy cô quy định.',
  bins: ['Được phép', 'Được phép có khai báo', 'Không được phép'],
  items: [
    { t: 'Nhờ AI giải thích lại một khái niệm em chưa hiểu', b: 0, e: 'Dùng AI để hiểu bài, không nộp gì: được phép.' },
    { t: 'Dùng AI tạo câu hỏi trắc nghiệm để tự ôn', b: 0, e: 'Tự ôn tập là cách dùng tích cực.' },
    { t: 'Luyện hội thoại tiếng Anh với chatbot', b: 0, e: 'Được phép; nhớ không kể thông tin cá nhân.' },
    { t: 'Nhờ AI gợi ý cách lập kế hoạch ôn thi', b: 0, e: 'Hỗ trợ tự học, không tạo sản phẩm nộp.' },
    { t: 'Dùng AI gợi ý dàn ý rồi tự viết bài văn nộp thầy cô', b: 1, e: 'Phần AI hỗ trợ trong sản phẩm nộp phải khai báo.' },
    { t: 'Dùng AI kiểm tra chính tả, ngữ pháp bài nộp', b: 1, e: 'Được phép, ghi rõ trong khai báo.' },
    { t: 'Dùng ảnh do AI tạo minh hoạ bài thuyết trình', b: 1, e: 'Ghi rõ “ảnh tạo bằng AI” và khai báo.' },
    { t: 'Dùng AI tóm tắt tài liệu tham khảo cho bài dự án', b: 1, e: 'Phải kiểm chứng bản tóm tắt và khai báo.' },
    { t: 'Dùng AI trong giờ kiểm tra khi thầy cô không cho phép', b: 2, e: 'Vi phạm quy chế kiểm tra.' },
    { t: 'Nộp nguyên văn bài AI viết như bài của mình', b: 2, e: 'Thiếu trung thực học tập.' },
    { t: 'Nhập họ tên, ảnh, điểm số của bạn vào chatbot', b: 2, e: 'Không nhập dữ liệu cá nhân của học sinh, giáo viên vào công cụ AI.' },
    { t: 'Dùng AI tạo ảnh chế giễu bạn cùng lớp', b: 2, e: 'Gây hại, có thể vi phạm pháp luật.' }
  ]
},
biasPairs: [
  ['Trợ lý giọng nói hiểu kém người nói giọng một vùng miền', 'Dữ liệu huấn luyện thiếu giọng nói của vùng đó'],
  ['AI lọc hồ sơ xin việc chấm điểm thấp hồ sơ của nữ', 'Dữ liệu quá khứ mang định kiến, AI học lại định kiến'],
  ['Ứng dụng video liên tục đề xuất nội dung giật gân, cực đoan', 'Mục tiêu thiết kế chỉ tối ưu thời gian xem'],
  ['Chatbot nêu sai người đang giữ một chức vụ hiện nay', 'Dữ liệu lỗi thời, mô hình chưa được cập nhật'],
  ['AI phân loại rác liên tục nhận chai nhựa là giấy', 'Dữ liệu bị dán nhãn sai khi huấn luyện'],
  ['AI chẩn đoán bệnh da học từ ảnh người lớn, đem dùng cho trẻ em thì đoán sai', 'Dùng sai bối cảnh, ngoài phạm vi đã huấn luyện']
],
roleBins: {
  title: 'Ai chịu trách nhiệm?',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Mỗi việc là trách nhiệm hay vai trò của ai trong hệ sinh thái AI?',
  bins: ['Người phát triển, cung cấp AI', 'Người sử dụng AI', 'Em – công dân góp ý chính sách'],
  items: [
    { t: 'Kiểm thử để phát hiện sai lệch trước khi phát hành', b: 0, e: 'Người làm ra AI phải kiểm thử trước khi đưa sản phẩm tới người dùng.' },
    { t: 'Bảo đảm nội dung do AI tạo được gắn nhãn theo quy định', b: 0, e: 'Luật Trí tuệ nhân tạo yêu cầu minh bạch, gắn nhãn nội dung AI.' },
    { t: 'Công bố rõ chức năng và giới hạn của sản phẩm', b: 0, e: 'Người dùng cần biết AI làm được gì, không làm được gì.' },
    { t: 'Dùng dữ liệu huấn luyện hợp pháp, có sự đồng ý', b: 0, e: 'Trách nhiệm về dữ liệu thuộc về bên xây dựng mô hình.' },
    { t: 'Kiểm chứng thông tin AI đưa ra trước khi dùng', b: 1, e: 'Người dùng là người biên tập cuối cùng.' },
    { t: 'Không nhập thông tin cá nhân của bạn bè khi chưa được đồng ý', b: 1, e: 'Tôn trọng quyền riêng tư và dữ liệu của người khác.' },
    { t: 'Ghi rõ phần có AI hỗ trợ trong bài làm', b: 1, e: 'Trung thực trong học tập.' },
    { t: 'Chịu trách nhiệm với nội dung mình tạo và chia sẻ', b: 1, e: 'Dùng công cụ nào thì người đăng vẫn chịu trách nhiệm.' },
    { t: 'Góp ý xây dựng quy định dùng AI của trường qua Đoàn trường, ban cán sự lớp', b: 2, e: 'Học sinh có tiếng nói trong việc xây dựng quy định ảnh hưởng tới mình.' },
    { t: 'Gửi ý kiến khi dự thảo văn bản về AI được công bố lấy ý kiến', b: 2, e: 'Mọi công dân có thể góp ý dự thảo văn bản pháp luật được công bố rộng rãi.' },
    { t: 'Đề xuất nhà trường tổ chức buổi hướng dẫn dùng AI an toàn cho học sinh', b: 2, e: 'Đề xuất cụ thể, có giải pháp là cách góp ý hiệu quả.' }
  ]
},

/* ---------- CHƯƠNG TRÌNH 12 TIẾT – 7 CHUYÊN ĐỀ – 4 MẠCH ---------- */
yccdHead: {
  title: 'Chương trình chuyên đề 90 phút',
  sub: 'Chuyên đề “Đạo đức AI – Sử dụng AI an toàn, trung thực và có trách nhiệm”: 02 tiết, tập trung toàn trường tại sân trường, học sinh khối 10, 11, 12; thuộc nội dung giáo dục AI cốt lõi trong kế hoạch 12 tiết/lớp/năm học.',
  src: 'Yêu cầu cần đạt theo Kế hoạch tổ chức chuyên đề của Trường THPT Nguyễn Chí Thanh, căn cứ Quyết định 2422/QĐ-BGDĐT ngày 18/8/2026.',
  eyebrow: 'Yêu cầu cần đạt sau chuyên đề',
  homeTitle: 'Sau 90 phút, em làm được gì?',
  homeLead: '7 yêu cầu cần đạt, xếp theo 3 mạch của Khung nội dung giáo dục trí tuệ nhân tạo (Quyết định 2422/QĐ-BGDĐT). Mỗi yêu cầu gắn với bài học và hoạt động cụ thể.',
  homeBtn: 'Xem chương trình và tự đánh giá',
  pageCrumb: 'Chương trình',
  sumN: '90', sumU: 'phút', topicU: 'nội dung',
  agendaTitle: 'Tiến trình 9 phần',
  listTitle: '7 nội dung theo 3 mạch',
  seTitle: 'Tự đánh giá 3 mạch',
  seLead: 'Đánh giá chú trọng quá trình, khả năng giải thích, kiểm chứng, nhận diện rủi ro, ý thức đạo đức, pháp luật và trách nhiệm; không đặt nặng ghi nhớ lí thuyết.',
  startBtn: 'Bắt đầu từ bài 1'
},
yccd: [
  { m: 'A', mn: 'Tư duy lấy con người làm trung tâm', c: '#0d9488', topics: [
    { k: 'P1–2', n: 'AI quanh ta – AI là công cụ, con người chịu trách nhiệm', brief: 'AI trong học tập và đời sống; AI có thể sai; con người kiểm soát, quyết định và chịu trách nhiệm; các nhóm rủi ro đạo đức cơ bản.', rows: [
      { nd: 'Phần 1–2 · 15 phút', code: 'YC1 · YC7', t: 'Nhận diện được các nhóm rủi ro đạo đức cơ bản khi sử dụng AI. Có thái độ cầu thị, trách nhiệm, sử dụng AI an toàn, minh bạch và vì lợi ích cộng đồng.', p: 'Trả lời câu hỏi tương tác toàn sân.', go: [['baihoc-1', 'Bài 1'], ['thuchanh-aihaykhong', 'Có AI hay không?'], ['thuchanh-nhomruiro', 'Các nhóm rủi ro'], ['thuchanh-vaitro', 'Ai kiểm soát AI?']] }
    ] },
    { k: 'P5', n: 'Dữ liệu cá nhân và quyền riêng tư', brief: 'Dữ liệu nào không được tùy tiện cung cấp cho AI; ảnh của người khác; quyền của em với dữ liệu cá nhân.', rows: [
      { nd: 'Phần 5 · 10 phút', code: 'YC3', t: 'Biết bảo vệ dữ liệu cá nhân, quyền riêng tư của bản thân và người khác.', p: 'Xử lí tình huống 3: tải ảnh bạn lên AI khi chưa được đồng ý.', go: [['baihoc-4', 'Bài 4'], ['thuchanh-dulieu', 'Dữ liệu nào đưa cho AI?'], ['thuchanh-quyenso', 'Quyền của em'], ['thuchanh-laptrinh', 'Robot né dữ liệu cá nhân']] }
    ] }
  ] },
  { m: 'B', mn: 'Đạo đức AI', c: '#16a34a', topics: [
    { k: 'P4', n: 'Trung thực học thuật trong thời đại AI', brief: 'Dùng AI để học hay để AI học thay mình; ba mức sử dụng; khai báo minh bạch.', rows: [
      { nd: 'Phần 4 · 15 phút', code: 'YC4', t: 'Phân biệt sử dụng AI hỗ trợ học tập với hành vi gian lận học thuật.', p: 'Xử lí tình huống 1: AI làm bài tập.', go: [['baihoc-3', 'Bài 3'], ['thuchanh-hotro', 'Hỗ trợ hay làm thay?'], ['thuchanh-thangruiro', 'Ba mức sử dụng AI'], ['thuchanh-dayai', 'Dạy AI nhận ra cách dùng sai']] }
    ] },
    { k: 'P6', n: 'Deepfake – tin giả – nội dung do AI tạo ra', brief: 'Nhận diện hình ảnh, video, giọng nói giả; không vội tin, không chia sẻ trước khi kiểm chứng.', rows: [
      { nd: 'Phần 6 · 10 phút', code: 'YC5', t: 'Nhận diện nguy cơ deepfake, tin giả và nội dung giả mạo; biết cách ứng phó phù hợp.', p: 'Xử lí tình huống 4: video giả giọng thầy cô, bạn học.', go: [['baihoc-5', 'Bài 5'], ['thuchanh-soianh', 'Soi ảnh AI'], ['thuchanh-nhanbiet', 'Dấu hiệu nội dung AI'], ['thuchanh-ungpho', 'Ứng phó với deepfake']] }
    ] },
    { k: 'P7', n: 'Bản quyền và trách nhiệm khi tạo nội dung bằng AI', brief: 'Tôn trọng tác giả, nguồn, sở hữu trí tuệ; minh bạch phần AI tạo ra.', rows: [
      { nd: 'Phần 7 · 10 phút', code: 'YC6', t: 'Tôn trọng bản quyền, quyền sở hữu trí tuệ và biết minh bạch việc sử dụng AI khi được yêu cầu.', p: 'Xử lí tình huống 5: sản phẩm AI ghi là tự làm.', go: [['baihoc-6', 'Bài 6'], ['thuchanh-banquyen', 'Dùng được hay không?'], ['thuchanh-khaibao', 'Khai báo sử dụng AI']] }
    ] },
    { k: 'P8–9', n: 'Bộ quy tắc “5 KHÔNG – 5 PHẢI” và cam kết', brief: 'Năm điều không làm, năm điều phải làm; 5 tình huống trọng tâm; cam kết hành động.', rows: [
      { nd: 'Phần 8–9 · 15 phút', code: 'YC7', t: 'Hình thành chuẩn mực sử dụng AI; chuyển nhận thức thành hành vi.', p: 'Hiểu và thực hiện Bộ quy tắc “5 KHÔNG – 5 PHẢI”; cam kết của học sinh.', go: [['baihoc-7', 'Bài 7'], ['baihoc-8', 'Bài 8'], ['thuchanh-quytac5', '5 KHÔNG – 5 PHẢI'], ['thuchanh-tinhhuong', '5 tình huống'], ['chungnhan', 'Cam kết']] }
    ] }
  ] },
  { m: 'C', mn: 'Các kĩ thuật và ứng dụng AI', c: '#2563eb', topics: [
    { k: 'P3', n: 'AI có thể sai – kiểm chứng trước khi tin', brief: 'Vì sao AI sai mà vẫn tự tin; Tin – Không tin – Cần kiểm chứng; kiểm chứng nguồn trích dẫn; thiên vị của AI.', rows: [
      { nd: 'Phần 3 · 15 phút', code: 'YC2', t: 'Biết kết quả do AI tạo ra có thể sai, thiên lệch hoặc thiếu căn cứ và cần được kiểm chứng.', p: 'Bình chọn Tin / Không tin / Cần kiểm chứng; xử lí tình huống 2: nguồn trích dẫn không tồn tại.', go: [['baihoc-2', 'Bài 2'], ['thuchanh-tinkiem', 'Tin hay kiểm chứng?'], ['thuchanh-trichdan', 'Kiểm chứng trích dẫn'], ['thuchanh-phanbien', 'Soi câu trả lời AI']] }
    ] }
  ] }
],

/* ---------- HOẠT ĐỘNG KHỐI 10 ---------- */
roles3: {
  title: 'Ba vai trò của con người',
  lead: 'Hai hệ thống AI của trường: chatbot hỏi đáp nội quy và điểm danh bằng khuôn mặt. Mỗi việc dưới đây thuộc vai trò nào? Chạm một thẻ rồi chạm vào ô (trên máy tính có thể kéo thả).',
  bins: ['Người sử dụng', 'Người vận hành', 'Người tùy chỉnh'],
  items: [
    { t: 'Học sinh hỏi chatbot về giờ vào lớp', b: 0, e: 'Dùng kết quả của AI: người sử dụng.' },
    { t: 'Giáo viên xem danh sách điểm danh do AI lập', b: 0, e: 'Giáo viên dùng kết quả của AI và kiểm tra lại.' },
    { t: 'Phụ huynh đọc câu trả lời của chatbot về lịch họp', b: 0, e: 'Người dùng kết quả của hệ thống.' },
    { t: 'Theo dõi chatbot hằng ngày, chuyển câu hỏi khó cho thầy cô', b: 1, e: 'Giám sát hoạt động hằng ngày: người vận hành.' },
    { t: 'Điểm danh tay khi AI không nhận ra học sinh', b: 1, e: 'Xử lí khi AI không chắc: người vận hành.' },
    { t: 'Tạm dừng chatbot khi phát hiện trả lời sai hàng loạt', b: 1, e: 'Người vận hành có quyền dừng hệ thống khi có sự cố.' },
    { t: 'Cập nhật nội quy mới vào dữ liệu của chatbot', b: 2, e: 'Điều chỉnh dữ liệu: người tùy chỉnh.' },
    { t: 'Chỉnh ngưỡng nhận diện để giảm nhận nhầm khuôn mặt', b: 2, e: 'Điều chỉnh cài đặt của mô hình: người tùy chỉnh.' },
    { t: 'Thêm quy tắc: câu hỏi về điểm số luôn chuyển cho giáo viên', b: 2, e: 'Thêm quy tắc kiểm soát: người tùy chỉnh.' }
  ]
},
riskGroups: {
  title: 'Năm nhóm rủi ro của AI',
  lead: 'Mỗi tình huống thuộc nhóm rủi ro nào? Chạm một thẻ rồi chạm vào ô (trên máy tính có thể kéo thả).',
  bins: ['Thông tin sai lệch', 'Thiên lệch', 'Xâm phạm dữ liệu cá nhân', 'Phụ thuộc vào AI', 'Nội dung giả mạo'],
  items: [
    { t: 'Chatbot nêu sai năm sinh của một nhà khoa học', b: 0, e: 'AI đưa ra thông tin sai như thật.' },
    { t: 'AI bịa tên một cuốn sách tham khảo không tồn tại', b: 0, e: '“Ảo giác AI”: bịa nguồn trích dẫn.' },
    { t: 'AI lọc hồ sơ ưu tiên ứng viên nam', b: 1, e: 'Dữ liệu quá khứ mang định kiến khiến AI thiên lệch.' },
    { t: 'Trợ lý giọng nói hiểu kém giọng một vùng miền', b: 1, e: 'Dữ liệu thiếu giọng vùng đó: kết quả không công bằng.' },
    { t: 'Ứng dụng học tập đòi đọc danh bạ, vị trí không rõ mục đích', b: 2, e: 'Thu thập dữ liệu vượt mục đích.' },
    { t: 'Bạn đưa ảnh cả lớp lên ứng dụng AI lạ để làm ảnh hoạt hình', b: 2, e: 'Dùng ảnh của người khác khi chưa được đồng ý.' },
    { t: 'Em không tự làm được bài nào nếu chưa hỏi AI', b: 3, e: 'Mất dần khả năng tự học.' },
    { t: 'Cả nhóm chép câu trả lời AI mà không ai đọc lại', b: 3, e: 'Phó mặc cho AI, bỏ qua tư duy của mình.' },
    { t: 'Video giả giọng thầy hiệu trưởng thông báo nghỉ học', b: 4, e: 'Deepfake giả mạo người thật.' },
    { t: 'Ảnh AI về một vụ cháy không có thật lan trên mạng', b: 4, e: 'Tin giả bằng hình ảnh do AI tạo.' }
  ]
},
rightsBins: {
  title: 'Quyền của em với dữ liệu cá nhân',
  lead: 'Đối chiếu tình huống với quy định: trong mỗi tình huống, em dùng quyền nào theo Luật Bảo vệ dữ liệu cá nhân? Chạm một thẻ rồi chạm vào ô.',
  bins: ['Được biết', 'Đồng ý / rút lại đồng ý', 'Xem, chỉnh sửa', 'Yêu cầu xoá', 'Khiếu nại, tố cáo, khởi kiện'],
  items: [
    { t: 'Em muốn biết ứng dụng luyện nói dùng giọng của em để làm gì', b: 0, e: 'Quyền được biết về hoạt động xử lí dữ liệu cá nhân.' },
    { t: 'Ứng dụng xin dùng ảnh của em để huấn luyện AI; em bấm “Không đồng ý”', b: 1, e: 'Em có quyền đồng ý hoặc không đồng ý.' },
    { t: 'Em không muốn ứng dụng tiếp tục dùng vị trí của mình nữa', b: 1, e: 'Quyền rút lại sự đồng ý đã cho.' },
    { t: 'Em muốn xem ứng dụng đang lưu những gì về mình', b: 2, e: 'Quyền truy cập, xem dữ liệu của mình.' },
    { t: 'Hồ sơ trên ứng dụng học tập ghi sai ngày sinh của em', b: 2, e: 'Quyền yêu cầu chỉnh sửa dữ liệu sai.' },
    { t: 'Em xoá tài khoản và muốn ứng dụng xoá hết dữ liệu của em', b: 3, e: 'Quyền yêu cầu xoá dữ liệu.' },
    { t: 'Trang web đăng ảnh của em trái phép, đã yêu cầu nhưng không gỡ', b: 4, e: 'Quyền khiếu nại, tố cáo theo quy định.' },
    { t: 'Dữ liệu của em bị làm lộ, gây thiệt hại cho gia đình', b: 4, e: 'Quyền khởi kiện, yêu cầu bồi thường thiệt hại.' }
  ]
},
riskMatrix: {
  product: 'Chatbot hỏi đáp nội quy nhà trường',
  L: ['Thấp', 'Trung bình', 'Cao'],
  I: ['Nhỏ', 'Vừa', 'Lớn'],
  risks: [
    { g: 'Thông tin sai lệch', t: 'Chatbot trả lời sai giờ thi, lịch kiểm tra', l: 1, i: 2, why: 'Câu hỏi về lịch thi rất thường gặp; trả lời sai có thể khiến học sinh lỡ bài kiểm tra.',
      m: [['Chỉ trả lời từ văn bản chính thức, kèm đường dẫn văn bản; câu hỏi về lịch thi chuyển giáo viên xác nhận', 1], ['Thêm câu “Chúc bạn may mắn” vào cuối câu trả lời', 0], ['Để chatbot tự đoán khi không có dữ liệu', 0]] },
    { g: 'Thiên lệch', t: 'Chatbot hiểu kém câu hỏi viết không dấu, viết tắt', l: 2, i: 0, why: 'Nhiều bạn gõ không dấu nên dễ xảy ra; nhưng thường chỉ cần hỏi lại, tác động nhỏ.',
      m: [['Bổ sung dữ liệu câu hỏi không dấu, viết tắt; thử nghiệm với nhiều nhóm học sinh', 1], ['Yêu cầu mọi người phải gõ có dấu, ai không gõ thì không trả lời', 0], ['Bỏ qua vì chỉ là chuyện nhỏ', 0]] },
    { g: 'Xâm phạm dữ liệu cá nhân', t: 'Học sinh nhập họ tên, điểm số, hoàn cảnh gia đình vào chatbot', l: 1, i: 2, why: 'Học sinh có thể vô tình nhập; dữ liệu nhạy cảm bị lộ gây tác động lớn.',
      m: [['Cảnh báo không nhập dữ liệu cá nhân; không lưu lịch sử trò chuyện; tự che số điện thoại, mã học sinh', 1], ['Lưu hết dữ liệu để chatbot “hiểu” học sinh hơn', 0], ['Công khai lịch sử trò chuyện cho cả lớp xem', 0]] },
    { g: 'Phụ thuộc vào AI', t: 'Học sinh chỉ hỏi chatbot, không đọc nội quy, không hỏi thầy cô', l: 1, i: 0, why: 'Có thể xảy ra, nhưng nội quy vẫn được phổ biến trực tiếp nên tác động nhỏ.',
      m: [['Câu trả lời ngắn kèm trích văn bản gốc; khuyến khích hỏi giáo viên chủ nhiệm với việc quan trọng', 1], ['Cấm học sinh hỏi thầy cô để dùng chatbot nhiều hơn', 0], ['Cho chatbot trả lời càng dài càng tốt', 0]] },
    { g: 'Nội dung giả mạo', t: 'Kẻ xấu lập chatbot giả mạo của trường để xin thông tin', l: 0, i: 2, why: 'Ít xảy ra nhưng nếu có sẽ gây hại lớn (lộ thông tin, lừa đảo).',
      m: [['Công bố một đường dẫn chính thức duy nhất; hướng dẫn nhận biết tên miền; báo cáo trang giả', 1], ['Đổi tên chatbot mỗi tuần', 0], ['Không cần làm gì vì khó xảy ra', 0]] }
  ]
},
declare: {
  task: 'Bài thuyết trình nhóm môn Lịch sử: “Chiến thắng Điện Biên Phủ 1954”',
  items: ['Công cụ đã dùng', 'Mục đích sử dụng', 'Phần nội dung có hỗ trợ của AI', 'Cách đã kiểm chứng, chỉnh sửa', 'Đóng góp của cá nhân'],
  samples: [
    { who: 'Bản khai báo của An', text: ['Công cụ: chatbot của trường (tài khoản trường cấp).', 'Mục đích: gợi ý dàn ý bài thuyết trình.'], miss: [2, 3, 4], e: 'An mới ghi công cụ và mục đích; thiếu phần AI hỗ trợ, cách kiểm chứng và đóng góp của An.' },
    { who: 'Bản khai báo của Bình', text: ['Công cụ: chatbot của trường.', 'Mục đích: tóm tắt 2 bài báo tham khảo.', 'Phần AI hỗ trợ: mục “Bối cảnh lịch sử” (slide 2–3).', 'Đóng góp của em: tự viết slide 4–8 và thuyết trình phần kết.'], miss: [3], e: 'Bình thiếu cách kiểm chứng: bản tóm tắt của AI đã được đối chiếu với SGK hay nguồn nào?' },
    { who: 'Bản khai báo của Chi', text: ['Công cụ: chatbot của trường.', 'Mục đích: giải thích thuật ngữ và gợi ý dàn ý.', 'Phần AI hỗ trợ: dàn ý phần mở đầu; giải thích thuật ngữ “chiến dịch”.', 'Kiểm chứng: đối chiếu SGK Lịch sử 10 và trang của Bảo tàng; sửa số ngày đêm của chiến dịch từ 65 thành 56.', 'Đóng góp của em: tự viết nội dung, chọn ảnh tư liệu, thuyết trình.'], miss: [], e: 'Đủ 5 mục, có kiểm chứng cụ thể và nêu lỗi đã sửa: khai báo mẫu mực.' }
  ],
  placeholders: ['Ví dụ: chatbot của trường (tài khoản trường cấp)', 'Ví dụ: giải thích khái niệm, gợi ý dàn ý', 'Ví dụ: dàn ý phần mở bài; giải thích thuật ngữ…', 'Ví dụ: đối chiếu SGK trang…, sửa 1 mốc thời gian sai', 'Ví dụ: tự viết toàn bộ bài, chọn dẫn chứng, thuyết trình']
},
aiAnswer: [
  { sub: 'Lịch sử 10', q: 'Tóm tắt chiến thắng Điện Biên Phủ năm 1954.', src: 'SGK Lịch sử; các trang tư liệu chính thống về chiến dịch Điện Biên Phủ.',
    segs: [
      ['Chiến dịch Điện Biên Phủ kết thúc thắng lợi ngày 7/5/1954. '],
      ['Chiến dịch kéo dài 65 ngày đêm. ', 'Sai số liệu: chiến dịch kéo dài 56 ngày đêm (13/3 – 7/5/1954).'],
      ['Tổng chỉ huy chiến dịch là Đại tướng Võ Nguyên Giáp. '],
      ['Sau chiến thắng, Hiệp định Paris được ký kết, chấm dứt chiến tranh ở Đông Dương. ', 'Nhầm sự kiện: sau Điện Biên Phủ là Hiệp định Giơ-ne-vơ (21/7/1954); Hiệp định Paris ký năm 1973.'],
      ['Theo cuốn “Lịch sử Điện Biên toàn tập” của GS. Trần Văn A (2015), đây là trận đánh lớn nhất thế kỷ 20. ', 'Trích dẫn đáng ngờ: không tìm thấy cuốn sách, tác giả này; nhận định “lớn nhất thế kỷ 20” không có nguồn. Không dùng khi chưa kiểm chứng.']
    ] },
  { sub: 'Vật lí', q: 'Giải thích định luật Ôm và điện trở của dây dẫn.', src: 'SGK Vật lí; tài liệu của thầy cô.',
    segs: [
      ['Định luật Ôm: cường độ dòng điện I = U/R. '],
      ['Đơn vị của điện trở là vôn (V). ', 'Sai đơn vị: điện trở đo bằng ôm (Ω); vôn là đơn vị hiệu điện thế.'],
      ['Điện trở của dây dẫn tỉ lệ thuận với chiều dài dây. '],
      ['Điện trở của dây dẫn cũng tỉ lệ thuận với tiết diện dây. ', 'Nhầm khái niệm: điện trở tỉ lệ nghịch với tiết diện dây.'],
      ['Vì vậy dây càng to thì điện trở càng nhỏ. ', 'Câu này đúng, nhưng mâu thuẫn với câu trước: dấu hiệu AI trả lời thiếu nhất quán, cần kiểm tra lại toàn bộ.']
    ] },
  { sub: 'Sinh học', q: 'Tóm tắt quá trình quang hợp ở thực vật.', src: 'SGK Sinh học; tài liệu của thầy cô.',
    segs: [
      ['Quang hợp diễn ra chủ yếu ở lá, trong lục lạp. '],
      ['Cây hấp thụ khí O₂ và thải ra khí CO₂ trong quang hợp. ', 'Ngược: quang hợp hấp thụ CO₂ và thải ra O₂.'],
      ['Phương trình tổng quát: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (cần ánh sáng, diệp lục). '],
      ['Theo số liệu năm 2024 của một tổ chức quốc tế, cây xanh trên cạn tạo ra 98% lượng oxy của Trái Đất. ', 'Số liệu đáng ngờ, không có nguồn cụ thể: phần lớn oxy còn do sinh vật phù du ở đại dương tạo ra. Cần kiểm chứng trước khi dùng.']
    ] }
],
techPairs: [
  ['Camera nhận ra học sinh qua khuôn mặt khi điểm danh', 'Thị giác máy tính'],
  ['Ứng dụng dịch câu tiếng Anh sang tiếng Việt', 'Xử lí ngôn ngữ tự nhiên'],
  ['Nói “Đặt báo thức 6 giờ” để điện thoại tự đặt', 'Nhận dạng giọng nói'],
  ['Ứng dụng video đề xuất clip giống clip em vừa xem', 'Hệ khuyến nghị'],
  ['Tạo ảnh minh hoạ bài thuyết trình từ một câu mô tả', 'AI tạo sinh']
],
trainSim: {
  task: 'Huấn luyện mô hình phân loại rác tái chế ở căng tin thành 3 nhãn: Chai nhựa, Lon kim loại, Giấy.',
  classes: [{ n: 'Chai nhựa', e: '🧴', c: '#0ea5e9' }, { n: 'Lon kim loại', e: '🥫', c: '#f97316' }, { n: 'Giấy', e: '📰', c: '#16a34a' }],
  round1: { counts: [30, 5, 30], wrong: [0, 0, 6], note: 'Bộ dữ liệu vòng 1: ảnh lon rất ít; 6 ảnh giấy bị gán nhầm nhãn “Lon”; mọi ảnh chụp trên nền trắng.' },
  fixes: [
    { k: 'bal', t: 'Bổ sung ảnh lon cho ngang các nhãn khác', ok: true, crit: 'Cân bằng, đủ số lượng' },
    { k: 'lab', t: 'Rà soát, sửa các ảnh bị gán nhầm nhãn', ok: true, crit: 'Gán nhãn chính xác' },
    { k: 'div', t: 'Chụp thêm ở nhiều nền, góc, ánh sáng', ok: true, crit: 'Đa dạng' },
    { k: 'cat', t: 'Thêm ảnh con mèo cho bộ dữ liệu sinh động', ok: false, crit: 'Không phù hợp mục đích' },
    { k: 'face', t: 'Chụp thêm ảnh các bạn đang cầm chai, lon', ok: false, crit: 'Chứa dữ liệu cá nhân, không cần thiết' }
  ],
  tests: [
    { e: '🧴', bg: '#f8fafc', y: 0, need: [], w: 'Lon kim loại' },
    { e: '🧴', bg: '#1e293b', y: 0, need: ['div'], w: 'Giấy', why: 'Ảnh nền tối, mô hình chỉ quen nền trắng.' },
    { e: '🧴', bg: '#e0f2fe', y: 0, need: [], w: 'Giấy' },
    { e: '🥫', bg: '#f8fafc', y: 1, need: ['bal'], w: 'Chai nhựa', why: 'Quá ít ảnh lon để học.' },
    { e: '🥫', bg: '#fef3c7', y: 1, need: ['bal'], w: 'Chai nhựa', why: 'Quá ít ảnh lon để học.' },
    { e: '🥫', bg: '#1e293b', y: 1, need: ['bal', 'div'], w: 'Giấy', why: 'Ít ảnh lon và nền tối lạ.' },
    { e: '📰', bg: '#f8fafc', y: 2, need: [], w: 'Lon kim loại' },
    { e: '📦', bg: '#f8fafc', y: 2, need: ['lab'], w: 'Lon kim loại', why: 'Ảnh giấy bìa từng bị gán nhầm nhãn “Lon”.' },
    { e: '📄', bg: '#1e293b', y: 2, need: ['lab', 'div'], w: 'Lon kim loại', why: 'Nhãn sai và nền tối lạ.' }
  ]
},
idea: {
  boxes: [
    { k: 'van_de', h: 'Vấn đề', q: 'Điều gì cần giải quyết? Ai đang gặp khó khăn?' },
    { k: 'nguoi_dung', h: 'Người dùng', q: 'Ai dùng hệ thống? Dùng khi nào, ở đâu?' },
    { k: 'ly_do', h: 'Lí do cần AI', q: 'Vì sao cách làm thông thường chưa đủ?' },
    { k: 'du_lieu', h: 'Dữ liệu', q: 'Cần dữ liệu gì? Lấy ở đâu? Có hợp pháp, có chứa dữ liệu cá nhân không?' },
    { k: 'cong_nghe', h: 'Công nghệ và đầu ra', q: 'Dùng công nghệ AI nào? Hệ thống cho ra kết quả gì?' },
    { k: 'con_nguoi', h: 'Vai trò con người và rủi ro', q: 'Ai kiểm soát, ai quyết định? Rủi ro gì, xử lí ra sao?' }
  ],
  topics: [
    { n: 'Phân loại rác tái chế ở căng tin', s: ['Học sinh bỏ rác tái chế sai thùng, rác bị lẫn, khó tái chế.', 'Học sinh, nhân viên căng tin khi bỏ rác.', 'Rác nhiều loại, nhìn dễ nhầm; hướng dẫn bằng bảng chữ ít người đọc.', 'Ảnh chai, lon, giấy, hộp sữa do nhóm tự chụp; không chụp người.', 'Thị giác máy tính; đầu ra: tên loại rác và thùng cần bỏ.', 'Nhân viên kiểm tra thùng cuối ngày; rủi ro nhận nhầm → có bảng hướng dẫn dự phòng.'] },
    { n: 'Chatbot hỏi đáp nội quy nhà trường', s: ['Học sinh mới hay hỏi lại nội quy, giờ giấc; thầy cô trả lời không xuể.', 'Học sinh, phụ huynh; mọi lúc, nhất là đầu năm học.', 'Câu hỏi lặp lại nhiều, cách hỏi đa dạng; tìm trong văn bản dài mất thời gian.', 'Văn bản nội quy, thông báo công khai của trường, được thầy cô cho phép.', 'Xử lí ngôn ngữ tự nhiên; đầu ra: câu trả lời ngắn kèm trích văn bản gốc.', 'Thầy cô cập nhật dữ liệu, câu hỏi khó chuyển giáo viên; rủi ro trả lời sai → luôn dẫn nguồn.'] },
    { n: 'Nhận dạng cây trong vườn trường', s: ['Học sinh không biết tên, công dụng các cây trong vườn trường.', 'Học sinh trong giờ Sinh học, trải nghiệm.', 'Nhiều loài lá giống nhau, khó tra cứu bằng sách khi đứng ở vườn.', 'Ảnh lá, thân, hoa của từng cây do nhóm chụp, có thầy cô xác nhận tên.', 'Thị giác máy tính; đầu ra: tên cây, đặc điểm, ghi chú an toàn.', 'Thầy cô Sinh xác nhận nhãn; rủi ro nhận nhầm cây độc → cảnh báo không ăn, không chạm.'] },
    { n: 'Trợ lí luyện từ vựng tiếng Anh theo chủ đề SGK', s: ['Học sinh khó nhớ từ vựng, ôn không đều.', 'Học sinh lớp 10, ôn 10 phút mỗi ngày.', 'Mỗi bạn quên những từ khác nhau; AI gợi ý từ cần ôn lại theo kết quả từng bạn.', 'Danh sách từ vựng theo chủ đề SGK; kết quả luyện tập ẩn danh.', 'Hệ khuyến nghị, nhận dạng giọng nói; đầu ra: bài ôn cá nhân, điểm phát âm.', 'Giáo viên duyệt danh sách từ; rủi ro phụ thuộc → giới hạn thời gian, khuyến khích tự học.'] }
  ],
  parts: [
    { n: 'Dữ liệu', d: 'Nguyên liệu để hệ thống học và hoạt động' },
    { n: 'Xử lí', d: 'Làm sạch, gán nhãn, chuẩn bị dữ liệu' },
    { n: 'Mô hình', d: 'Phần AI học từ dữ liệu để dự đoán' },
    { n: 'Đầu ra', d: 'Kết quả hệ thống đưa ra' },
    { n: 'Người dùng', d: 'Người nhận và dùng kết quả' },
    { n: 'Phản hồi', d: 'Góp ý, báo lỗi để cải thiện dữ liệu và mô hình' }
  ],
  review: ['Vấn đề rõ ràng, có thật', 'Giải thích được vì sao cần AI', 'Dữ liệu cụ thể, hợp pháp', 'Có vai trò con người và rủi ro', 'Sơ đồ đủ 6 thành phần, hợp lí']
},
selfEval: [
  { m: 'A', n: 'Tư duy lấy con người làm trung tâm', c: '#0d9488', ok: 'Nêu được các nhóm rủi ro đạo đức; biết dữ liệu nào không được tùy tiện cung cấp cho AI.', good: 'Giải thích được vì sao con người phải kiểm soát và chịu trách nhiệm; chủ động bảo vệ dữ liệu của bạn bè, người thân.' },
  { m: 'B', n: 'Đạo đức AI', c: '#16a34a', ok: 'Phân biệt được AI hỗ trợ học và AI làm thay; không chia sẻ nội dung chưa kiểm chứng; ghi nguồn, khai báo khi được yêu cầu.', good: 'Xử lí được các tình huống trọng tâm kèm lí do; nhắc nhở, hỗ trợ bạn bè thực hiện 5 KHÔNG – 5 PHẢI.' },
  { m: 'C', n: 'Các kĩ thuật và ứng dụng AI', c: '#2563eb', ok: 'Biết AI có thể sai, thiên lệch; đối chiếu được câu trả lời AI với SGK, nguồn chính thống.', good: 'Phát hiện được lỗi, nguồn bịa trong câu trả lời AI và chỉ ra được nguồn đúng để thay thế.' }
],
program: {
  goal: 'Trang bị cho học sinh nhận thức và các nguyên tắc cơ bản về đạo đức khi sử dụng AI; hiểu AI là công cụ hỗ trợ, con người giữ vai trò quyết định, kiểm soát và chịu trách nhiệm; hình thành thái độ sử dụng AI an toàn, minh bạch, trung thực, có trách nhiệm và vì lợi ích cộng đồng.',
  prepTitle: 'Phân công thực hiện',
  basis: ['Quyết định số 2422/QĐ-BGDĐT ngày 18/8/2026 của Bộ GD&ĐT ban hành Khung nội dung giáo dục trí tuệ nhân tạo cho học sinh phổ thông', 'Kế hoạch triển khai nội dung giáo dục trí tuệ nhân tạo từ năm học 2026-2027 của Sở GD&ĐT Thành phố Hồ Chí Minh', 'Kế hoạch giáo dục năm học 2026-2027 của Trường THPT Nguyễn Chí Thanh', 'Luật Trí tuệ nhân tạo số 134/2025/QH15; Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15'],
  prep: ['Ban Giám hiệu: chỉ đạo chung; phê duyệt nội dung, thời gian, phương án tổ chức.', 'Phó Hiệu trưởng phụ trách chuyên môn: tham mưu kế hoạch, điều phối nội dung, kiểm tra, tổng hợp, đánh giá kết quả.', 'Trường Đại học FPT: diễn giả AI thực hiện các hoạt động trong kế hoạch phối hợp.', 'Tổ Tin học: hỗ trợ nội dung chuyên môn, tình huống, hình ảnh, video minh hoạ; kỹ thuật trình chiếu, âm thanh, công cụ tương tác.', 'Đoàn Thanh niên: tổ chức học sinh tập trung theo vị trí; MC, hoạt náo, tương tác, phần cam kết.', 'Giáo viên chủ nhiệm: quản lí lớp; hướng dẫn học sinh tham gia; tiếp tục nhắc nhở thực hiện quy tắc sau chuyên đề.', 'Học sinh: tham gia đầy đủ, nghiêm túc; tích cực tương tác, xử lí tình huống, thực hiện quy tắc sử dụng AI của nhà trường.'],
  org: ['Chuyên đề tập trung toàn trường tại sân trường, 02 tiết (khoảng 90 phút), học sinh khối 10, 11, 12.', 'Kết hợp trình bày ngắn, minh hoạ, xử lí tình huống, hỏi đáp, tương tác và cam kết thực hiện; hạn chế thuyết trình một chiều.', 'Học sinh có thể mở trang này trên điện thoại để bình chọn, chơi Rung chuông vàng, làm hoạt động khi diễn giả gọi tên.'],
  tools: [
    ['Trang tương tác này', 'Bài học, hoạt động, trò chơi, Rung chuông vàng trình chiếu, chế độ báo cáo viên có đồng hồ', 'Miễn phí, không cần tài khoản; tiến độ lưu trên máy học sinh'],
    ['Google Forms', 'Khảo sát nhanh sau chuyên đề', 'Tắt tùy chọn yêu cầu đăng nhập, không thu email nếu không cần'],
    ['Máy chiếu, màn hình LED, âm thanh sân trường', 'Trình chiếu tình huống, video minh hoạ, câu hỏi bình chọn', 'Tổ Tin học kiểm tra trước buổi chuyên đề']
  ],
  toolNote: 'Video, hình ảnh deepfake dùng để minh hoạ phải là nội dung tự dựng hoặc đã công khai, không dùng hình ảnh học sinh, giáo viên của trường.',
  safety: ['Không thu thập họ tên, hình ảnh, số điện thoại của học sinh trong các hoạt động tương tác.', 'Không nhập dữ liệu cá nhân của học sinh, giáo viên vào công cụ AI khi minh hoạ.', 'Ảnh, video sự kiện dùng cho hồ sơ minh chứng theo quy định của nhà trường.'],
  incident: ['Báo giáo viên chủ nhiệm hoặc thầy cô phụ trách', 'Lưu bằng chứng (ảnh chụp màn hình, đường link, thời gian)', 'Nhà trường phân loại, xử lí, báo cáo Hiệu trưởng', 'Vượt thẩm quyền: báo cáo cơ quan chức năng'],
  incidentTypes: 'Nội dung sai lệch, deepfake, vi phạm bản quyền, lộ dữ liệu cá nhân, thiếu trung thực học thuật.',
  equity: ['Mọi nội dung chính được trình chiếu trên màn hình chung; học sinh không có điện thoại vẫn tham gia đầy đủ bằng giơ tay, bảng A/B/C/D.', 'Trang tương tác dùng được sau chuyên đề trên máy tính phòng máy của trường.'],
  assess: 'Đánh giá thông qua câu hỏi tình huống trực tiếp tại sân trường; phiếu hoặc Google Forms ngắn sau chuyên đề; mức độ hiểu và thực hiện Bộ quy tắc “5 KHÔNG – 5 PHẢI”; phản hồi của giáo viên chủ nhiệm và việc chấp hành quy định sử dụng AI trong học tập sau chuyên đề.'
},

/* ---------- HOẠT ĐỘNG KHỐI 12 ---------- */
quyTrinh4Bins: {
  title: 'Quy trình 4 bước khi học cùng AI',
  lead: 'Nhiệm vụ: ôn bài “Định luật I Newton” (Vật lí 10) có dùng AI. Mỗi việc thuộc bước nào? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['1. Đặt câu lệnh', '2. Đọc phản biện', '3. Kiểm chứng', '4. Chỉnh sửa, khai báo'],
  items: [
    { t: 'Viết câu lệnh đủ vai trò, nhiệm vụ, bối cảnh, định dạng, giới hạn', b: 0, e: 'Câu lệnh 5 thành phần.' },
    { t: 'Bỏ họ tên, lớp, điểm số ra khỏi câu lệnh', b: 0, e: 'Câu lệnh không chứa dữ liệu cá nhân.' },
    { t: 'Đánh dấu chỗ AI trả lời mơ hồ, vô lí, lạc đề', b: 1, e: 'Đọc với con mắt phản biện.' },
    { t: 'Tự hỏi: ví dụ AI đưa ra có đúng với định luật I không?', b: 1, e: 'Không tin ngay câu trả lời.' },
    { t: 'Đối chiếu với SGK Vật lí 10', b: 2, e: 'Kiểm chứng với nguồn chính thống.' },
    { t: 'Hỏi thầy cô phần em vẫn chưa chắc', b: 2, e: 'Hỏi người có chuyên môn.' },
    { t: 'Viết lại phần giải thích bằng lời của em', b: 3, e: 'Sản phẩm cuối là của em.' },
    { t: 'Ghi khai báo: công cụ, mục đích, phần AI hỗ trợ, cách kiểm chứng, đóng góp của em', b: 3, e: 'Khai báo đủ 5 mục.' }
  ]
},
qualityBins: {
  title: 'Năm tiêu chí chất lượng dữ liệu',
  lead: 'Nhóm em huấn luyện mô hình phân loại chai – lon – giấy trên Teachable Machine. Mỗi lỗi vi phạm tiêu chí nào? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['Đủ số lượng', 'Cân bằng', 'Đa dạng', 'Gán nhãn chính xác', 'Hợp pháp'],
  items: [
    { t: 'Mỗi loại chỉ có 4 ảnh', b: 0, e: 'Quá ít mẫu để mô hình học quy luật.' },
    { t: 'Nhóm “giấy” có 10 ảnh trong khi “chai” có 60 ảnh', b: 1, e: 'Các nhãn chênh lệch nhiều.' },
    { t: '50 ảnh chai, chỉ 8 ảnh lon', b: 1, e: 'Mất cân bằng: mô hình hay đoán “chai”.' },
    { t: 'Ảnh nào cũng chụp trên nền bàn trắng, cùng một góc', b: 2, e: 'Thiếu đa dạng nền, góc, ánh sáng.' },
    { t: 'Không có ảnh nào chụp chai bị móp hoặc trong bóng râm', b: 2, e: 'Thiếu trường hợp gặp ngoài thực tế.' },
    { t: '6 ảnh lon bị xếp nhầm vào thư mục “chai”', b: 3, e: 'Gán nhãn sai: mô hình học sai.' },
    { t: 'Ảnh tờ báo bị gắn nhãn “chai”', b: 3, e: 'Sai nhãn.' },
    { t: 'Tải ảnh từ trang ghi “cấm sao chép”', b: 4, e: 'Không tôn trọng bản quyền.' },
    { t: 'Có ảnh chụp rõ mặt các bạn đang vứt rác, chưa xin phép', b: 4, e: 'Dữ liệu cá nhân chưa có đồng ý.' }
  ]
},
signBins: {
  title: 'Dấu hiệu nhận biết nội dung AI tạo sinh',
  lead: 'Mỗi dấu hiệu dưới đây thường gặp ở loại nội dung nào do AI tạo ra? Chạm một thẻ rồi chạm vào ô để xếp. Lưu ý: dấu hiệu chỉ là gợi ý, cần kiểm chứng thêm.',
  bins: ['Văn bản', 'Hình ảnh', 'Âm thanh, video'],
  items: [
    { t: 'Trích dẫn nguồn, số liệu không tìm thấy ở đâu', b: 0, e: 'AI có thể bịa nguồn (ảo giác).' },
    { t: 'Câu chữ trơn tru nhưng chung chung, lặp ý', b: 0, e: 'Văn phong dàn trải, thiếu chi tiết cụ thể.' },
    { t: 'Bài viết rất dài nhưng không có trải nghiệm riêng nào', b: 0, e: 'Thiếu dấu ấn cá nhân.' },
    { t: 'Bàn tay có 6 ngón, ngón tay dính nhau', b: 1, e: 'Lỗi giải phẫu hay gặp ở ảnh AI.' },
    { t: 'Chữ trên biển hiệu méo, vô nghĩa', b: 1, e: 'AI hay vẽ sai chữ.' },
    { t: 'Bóng đổ ngược hướng ánh sáng', b: 1, e: 'Ánh sáng không nhất quán.' },
    { t: 'Môi cử động không khớp lời nói', b: 2, e: 'Dấu hiệu video ghép mặt (deepfake).' },
    { t: 'Giọng đều đều, ngắt nghỉ lạ, không có tiếng thở', b: 2, e: 'Dấu hiệu giọng nói nhân bản.' },
    { t: 'Mặt người nhoè viền khi quay đầu', b: 2, e: 'Lỗi ghép mặt khi chuyển động.' }
  ]
},
toolPairs: [
  ['Hỏi đáp theo đúng tài liệu thầy cô đưa, có trích dẫn', 'Chatbot trả lời theo tài liệu (NotebookLM)'],
  ['Huấn luyện mô hình phân loại ảnh ngay trên trình duyệt', 'Teachable Machine'],
  ['Giải thích một khái niệm, gợi ý dàn ý để em tự viết', 'Chatbot tạo sinh của trường'],
  ['Dịch một đoạn tiếng Anh để hiểu nghĩa', 'Công cụ dịch máy'],
  ['Kiểm tra phát âm khi luyện nói tiếng Anh', 'Ứng dụng nhận dạng giọng nói'],
  ['Tạo ảnh minh hoạ cho bài thuyết trình (có gắn nhãn)', 'Công cụ tạo ảnh bằng AI']
],
memoryPairs: [
  ['Chép lời giải AI rồi nộp', 'AI làm thay'],
  ['Trích dẫn không tìm thấy nguồn', 'Không dùng'],
  ['Video ghép mặt thầy giáo', 'Deepfake'],
  ['Ảnh bạn tải lên AI chưa xin phép', 'Xâm phạm quyền riêng tư'],
  ['Ảnh do AI tạo trong slide', 'Ghi nhãn “tạo bằng AI”'],
  ['Số liệu, ngày tháng do AI đưa', 'Cần kiểm chứng'],
  ['AI gợi ý nghề theo giới tính', 'Thiên vị'],
  ['Bài nộp có AI hỗ trợ', 'Khai báo 5 mục']
],
sentences: [
  { s: 'AI hỗ trợ con người quyết định', src: 'Thông điệp xuyên suốt' },
  { s: 'Con người kiểm chứng và chịu trách nhiệm', src: 'Thông điệp xuyên suốt' },
  { s: 'Câu trả lời càng thuyết phục càng cần kiểm chứng', src: 'Phần 3 · AI có thể sai' },
  { s: 'Dùng AI để học không để AI học thay mình', src: 'Phần 4 · Trung thực học thuật' },
  { s: 'Không vội tin không vội chia sẻ', src: 'Phần 6 · Deepfake' },
  { s: 'Em chịu trách nhiệm về sản phẩm em đăng tải', src: 'Phần 7–8 · Bản quyền, 5 PHẢI' }
],
nbLabels: { unit: 'cách dùng AI', title: 'Dạy AI phân loại cách dùng AI trong học tập', L: ['Được phép', 'Không được phép'], why: 'Huấn luyện AI phân loại cách dùng AI được phép – không được phép' },
jigsaw: [{"t": "Thông điệp xuyên suốt", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#EEF3F9\"/><circle cx=\"300\" cy=\"300\" r=\"200\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"14\" stroke-dasharray=\"2 22\" stroke-linecap=\"round\"/><rect x=\"190\" y=\"44\" width=\"220\" height=\"112\" rx=\"22\" fill=\"#fff\" stroke=\"#0B5CAD\" stroke-width=\"7\"/><text x=\"300\" y=\"92\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0B5CAD\" text-anchor=\"middle\">AI</text><text x=\"300\" y=\"124\" font-family=\"Arial\" font-size=\"20\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">HỖ TRỢ</text><rect x=\"390\" y=\"244\" width=\"220\" height=\"112\" rx=\"22\" fill=\"#fff\" stroke=\"#0F766E\" stroke-width=\"7\"/><text x=\"500\" y=\"292\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#0F766E\" text-anchor=\"middle\">CON NGƯỜI</text><text x=\"500\" y=\"324\" font-family=\"Arial\" font-size=\"20\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">QUYẾT ĐỊNH</text><rect x=\"190\" y=\"444\" width=\"220\" height=\"112\" rx=\"22\" fill=\"#fff\" stroke=\"#7C3AED\" stroke-width=\"7\"/><text x=\"300\" y=\"492\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#7C3AED\" text-anchor=\"middle\">CON NGƯỜI</text><text x=\"300\" y=\"524\" font-family=\"Arial\" font-size=\"20\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">KIỂM CHỨNG</text><rect x=\"-10\" y=\"244\" width=\"220\" height=\"112\" rx=\"22\" fill=\"#fff\" stroke=\"#E8611A\" stroke-width=\"7\"/><text x=\"100\" y=\"292\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#E8611A\" text-anchor=\"middle\">CON NGƯỜI</text><text x=\"100\" y=\"324\" font-family=\"Arial\" font-size=\"17\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">CHỊU TRÁCH NHIỆM</text><circle cx=\"300\" cy=\"300\" r=\"78\" fill=\"#10233F\"/><text x=\"300\" y=\"292\" font-family=\"Arial\" font-size=\"22\" font-weight=\"700\" fill=\"#FFB27A\" text-anchor=\"middle\">DÙNG AI</text><text x=\"300\" y=\"322\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#F4F1EA\" text-anchor=\"middle\">ĐÚNG CÁCH</text>", "e": "AI hỗ trợ – Con người quyết định – Con người kiểm chứng – Con người chịu trách nhiệm. AI không chịu trách nhiệm thay ai."}, {"t": "Bộ quy tắc 5 KHÔNG – 5 PHẢI", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#FFF7ED\"/><rect x=\"24\" y=\"24\" width=\"270\" height=\"70\" rx=\"16\" fill=\"#B42318\"/><text x=\"159\" y=\"70\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#fff\" text-anchor=\"middle\">5 KHÔNG</text><rect x=\"306\" y=\"24\" width=\"270\" height=\"70\" rx=\"16\" fill=\"#2E7D32\"/><text x=\"441\" y=\"70\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#fff\" text-anchor=\"middle\">5 PHẢI</text><rect x=\"24\" y=\"110\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#fca5a5\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"150\" r=\"20\" fill=\"#B42318\"/><text x=\"60\" y=\"158\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✕</text><text x=\"90\" y=\"157\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Dữ liệu cá nhân</text><rect x=\"306\" y=\"110\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#86efac\" stroke-width=\"4\"/><circle cx=\"342\" cy=\"150\" r=\"20\" fill=\"#2E7D32\"/><text x=\"342\" y=\"158\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✓</text><text x=\"372\" y=\"157\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Rõ mục đích</text><rect x=\"24\" y=\"204\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#fca5a5\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"244\" r=\"20\" fill=\"#B42318\"/><text x=\"60\" y=\"252\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✕</text><text x=\"90\" y=\"251\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Gian lận học tập</text><rect x=\"306\" y=\"204\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#86efac\" stroke-width=\"4\"/><circle cx=\"342\" cy=\"244\" r=\"20\" fill=\"#2E7D32\"/><text x=\"342\" y=\"252\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✓</text><text x=\"372\" y=\"251\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Kiểm chứng</text><rect x=\"24\" y=\"298\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#fca5a5\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"338\" r=\"20\" fill=\"#B42318\"/><text x=\"60\" y=\"346\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✕</text><text x=\"90\" y=\"345\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Nhận vơ sản phẩm AI</text><rect x=\"306\" y=\"298\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#86efac\" stroke-width=\"4\"/><circle cx=\"342\" cy=\"338\" r=\"20\" fill=\"#2E7D32\"/><text x=\"342\" y=\"346\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✓</text><text x=\"372\" y=\"345\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Tôn trọng bản quyền</text><rect x=\"24\" y=\"392\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#fca5a5\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"432\" r=\"20\" fill=\"#B42318\"/><text x=\"60\" y=\"440\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✕</text><text x=\"90\" y=\"439\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Nội dung giả mạo</text><rect x=\"306\" y=\"392\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#86efac\" stroke-width=\"4\"/><circle cx=\"342\" cy=\"432\" r=\"20\" fill=\"#2E7D32\"/><text x=\"342\" y=\"440\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✓</text><text x=\"372\" y=\"439\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Minh bạch</text><rect x=\"24\" y=\"486\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#fca5a5\" stroke-width=\"4\"/><circle cx=\"60\" cy=\"526\" r=\"20\" fill=\"#B42318\"/><text x=\"60\" y=\"534\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✕</text><text x=\"90\" y=\"533\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Tin tuyệt đối</text><rect x=\"306\" y=\"486\" width=\"270\" height=\"80\" rx=\"14\" fill=\"#fff\" stroke=\"#86efac\" stroke-width=\"4\"/><circle cx=\"342\" cy=\"526\" r=\"20\" fill=\"#2E7D32\"/><text x=\"342\" y=\"534\" font-family=\"Arial\" font-size=\"20\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✓</text><text x=\"372\" y=\"533\" font-family=\"Arial\" font-size=\"18\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Chịu trách nhiệm</text>", "e": "5 KHÔNG: dữ liệu cá nhân, gian lận, nhận vơ sản phẩm AI, nội dung giả mạo, tin tuyệt đối. 5 PHẢI: mục đích, kiểm chứng, bản quyền, minh bạch, trách nhiệm."}, {"t": "Tin – Không tin – Cần kiểm chứng", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#F0FDF4\"/><rect x=\"170\" y=\"30\" width=\"260\" height=\"90\" rx=\"20\" fill=\"#10233F\"/><text x=\"300\" y=\"70\" font-family=\"Arial\" font-size=\"22\" font-weight=\"700\" fill=\"#FFB27A\" text-anchor=\"middle\">Câu trả lời</text><text x=\"300\" y=\"100\" font-family=\"Arial\" font-size=\"22\" font-weight=\"700\" fill=\"#F4F1EA\" text-anchor=\"middle\">của AI</text><path d=\"M300 120 L100 230\" stroke=\"#94a3b8\" stroke-width=\"6\" fill=\"none\"/><path d=\"M300 120 L300 230\" stroke=\"#94a3b8\" stroke-width=\"6\" fill=\"none\"/><path d=\"M300 120 L500 230\" stroke=\"#94a3b8\" stroke-width=\"6\" fill=\"none\"/><rect x=\"10\" y=\"230\" width=\"180\" height=\"120\" rx=\"20\" fill=\"#fff\" stroke=\"#2E7D32\" stroke-width=\"7\"/><text x=\"100\" y=\"282\" font-family=\"Arial\" font-size=\"22\" font-weight=\"900\" fill=\"#2E7D32\" text-anchor=\"middle\">TIN ĐƯỢC</text><text x=\"100\" y=\"316\" font-family=\"Arial\" font-size=\"17\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"middle\">Khớp SGK</text><rect x=\"210\" y=\"230\" width=\"180\" height=\"120\" rx=\"20\" fill=\"#fff\" stroke=\"#B42318\" stroke-width=\"7\"/><text x=\"300\" y=\"282\" font-family=\"Arial\" font-size=\"22\" font-weight=\"900\" fill=\"#B42318\" text-anchor=\"middle\">KHÔNG TIN</text><text x=\"300\" y=\"316\" font-family=\"Arial\" font-size=\"17\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"middle\">Vô lí, nguồn bịa</text><rect x=\"410\" y=\"230\" width=\"180\" height=\"120\" rx=\"20\" fill=\"#fff\" stroke=\"#B9480C\" stroke-width=\"7\"/><text x=\"500\" y=\"282\" font-family=\"Arial\" font-size=\"22\" font-weight=\"900\" fill=\"#B9480C\" text-anchor=\"middle\">CẦN</text><text x=\"500\" y=\"316\" font-family=\"Arial\" font-size=\"17\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"middle\">KIỂM CHỨNG</text><path d=\"M500 350 L500 410\" stroke=\"#B9480C\" stroke-width=\"6\"/><rect x=\"60\" y=\"410\" width=\"480\" height=\"150\" rx=\"20\" fill=\"#fff\" stroke=\"#B9480C\" stroke-width=\"5\"/><text x=\"84\" y=\"448\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">1. Đối chiếu SGK, tài liệu thầy cô</text><text x=\"84\" y=\"480\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">2. Tìm trang chính thức, báo chính thống</text><text x=\"84\" y=\"512\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">3. Mở từng nguồn trích dẫn</text><text x=\"84\" y=\"544\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">4. Chưa chắc: hỏi thầy cô</text>", "e": "Mỗi câu trả lời của AI rơi vào một trong ba ô. Số liệu, ngày tháng, tên người, trích dẫn luôn cần kiểm chứng."}, {"t": "Gặp deepfake: 4 bước", "n": 3, "svg": "<rect width=\"600\" height=\"600\" fill=\"#FFF1F2\"/><rect x=\"60\" y=\"40\" width=\"480\" height=\"110\" rx=\"22\" fill=\"#fff\" stroke=\"#B42318\" stroke-width=\"7\"/><circle cx=\"120\" cy=\"95\" r=\"34\" fill=\"#B42318\"/><text x=\"120\" y=\"106\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#fff\" text-anchor=\"middle\">1</text><text x=\"180\" y=\"90\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#B42318\" text-anchor=\"start\">DỪNG</text><text x=\"180\" y=\"124\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"start\">Không tin, không chia sẻ</text><path d=\"M300 150 L300 178\" stroke=\"#94a3b8\" stroke-width=\"6\"/><rect x=\"60\" y=\"178\" width=\"480\" height=\"110\" rx=\"22\" fill=\"#fff\" stroke=\"#0B5CAD\" stroke-width=\"7\"/><circle cx=\"120\" cy=\"233\" r=\"34\" fill=\"#0B5CAD\"/><text x=\"120\" y=\"244\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#fff\" text-anchor=\"middle\">2</text><text x=\"180\" y=\"228\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#0B5CAD\" text-anchor=\"start\">KIỂM TRA</text><text x=\"180\" y=\"262\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"start\">Nguồn gốc, dấu hiệu ghép</text><path d=\"M300 288 L300 316\" stroke=\"#94a3b8\" stroke-width=\"6\"/><rect x=\"60\" y=\"316\" width=\"480\" height=\"110\" rx=\"22\" fill=\"#fff\" stroke=\"#7C3AED\" stroke-width=\"7\"/><circle cx=\"120\" cy=\"371\" r=\"34\" fill=\"#7C3AED\"/><text x=\"120\" y=\"382\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#fff\" text-anchor=\"middle\">3</text><text x=\"180\" y=\"366\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#7C3AED\" text-anchor=\"start\">LƯU</text><text x=\"180\" y=\"400\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"start\">Link, ảnh chụp, thời gian</text><path d=\"M300 426 L300 454\" stroke=\"#94a3b8\" stroke-width=\"6\"/><rect x=\"60\" y=\"454\" width=\"480\" height=\"110\" rx=\"22\" fill=\"#fff\" stroke=\"#E8611A\" stroke-width=\"7\"/><circle cx=\"120\" cy=\"509\" r=\"34\" fill=\"#E8611A\"/><text x=\"120\" y=\"520\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#fff\" text-anchor=\"middle\">4</text><text x=\"180\" y=\"504\" font-family=\"Arial\" font-size=\"30\" font-weight=\"900\" fill=\"#E8611A\" text-anchor=\"start\">BÁO</text><text x=\"180\" y=\"538\" font-family=\"Arial\" font-size=\"19\" font-weight=\"700\" fill=\"#334155\" text-anchor=\"start\">Thầy cô, cha mẹ, nền tảng</text>", "e": "Dừng – Kiểm tra – Lưu bằng chứng – Báo người có trách nhiệm. Không vội tin, không vội chia sẻ."}],

/* ---------- HOẠT ĐỘNG KHỐI 12 ---------- */
rules5: {
  title: 'Bộ quy tắc “5 KHÔNG – 5 PHẢI” khi sử dụng AI',
  lead: 'Chuẩn mực chung của học sinh Trường THPT Nguyễn Chí Thanh khi dùng AI trong học tập và đời sống.',
  khong: [
    { ic: 'lock', h: 'Không nhập dữ liệu cá nhân', t: 'Không nhập dữ liệu cá nhân, bí mật của mình hoặc người khác vào AI.' },
    { ic: 'ban', h: 'Không gian lận học tập', t: 'Không dùng AI để gian lận trong học tập, kiểm tra, thi cử.' },
    { ic: 'file', h: 'Không nhận vơ sản phẩm AI', t: 'Không sao chép nguyên văn sản phẩm AI và nhận là của mình.' },
    { ic: 'video', h: 'Không tạo, không phát tán nội dung giả', t: 'Không tạo hoặc phát tán nội dung giả mạo, xúc phạm, gây hại.' },
    { ic: 'alert', h: 'Không tin tuyệt đối', t: 'Không tin tuyệt đối vào câu trả lời của AI.' }
  ],
  phai: [
    { ic: 'flag', h: 'Phải rõ mục đích', t: 'Phải xác định rõ mục đích sử dụng AI.' },
    { ic: 'search', h: 'Phải kiểm chứng', t: 'Phải kiểm chứng thông tin trước khi tin, trước khi dùng.' },
    { ic: 'book', h: 'Phải tôn trọng bản quyền', t: 'Phải tôn trọng bản quyền, ghi nguồn, tôn trọng tác giả.' },
    { ic: 'eye', h: 'Phải minh bạch', t: 'Phải minh bạch việc sử dụng AI khi giáo viên yêu cầu.' },
    { ic: 'hand', h: 'Phải chịu trách nhiệm', t: 'Phải chịu trách nhiệm về sản phẩm cuối cùng do mình nộp, đăng tải hoặc chia sẻ.' }
  ]
},
tinKiem: {
  title: 'Tin – Không tin – Cần kiểm chứng',
  lead: 'Mỗi câu dưới đây là câu trả lời của một chatbot. Em xếp vào ô nào? Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả).',
  bins: ['Tin được', 'Không tin', 'Cần kiểm chứng'],
  items: [
    { t: '“Nước sôi ở 100 °C ở áp suất khí quyển tiêu chuẩn.”', b: 0, e: 'Kiến thức phổ thông, khớp SGK.' },
    { t: '“Thủ đô của Việt Nam là Hà Nội.”', b: 0, e: 'Sự thật phổ biến, dễ đối chiếu.' },
    { t: '“Trái Đất quay quanh Mặt Trời mất khoảng 365 ngày.”', b: 0, e: 'Kiến thức đã học, khớp SGK.' },
    { t: '“Định luật I Newton do Albert Einstein phát biểu năm 1905.”', b: 1, e: 'Sai: mâu thuẫn với kiến thức đã học.' },
    { t: '“Theo sách ‘Lịch sử AI Việt Nam toàn tập’ (NXB X, 2019)…” – em không tìm thấy cuốn sách này ở đâu', b: 1, e: 'Nguồn không tồn tại: không dùng.' },
    { t: '“Uống nước chanh mỗi sáng chữa khỏi mọi bệnh.”', b: 1, e: 'Vô lí, có thể gây hại sức khoẻ.' },
    { t: '“Năm 2025, 95% học sinh THPT Việt Nam dùng AI hằng ngày.”', b: 2, e: 'Số liệu cụ thể: cần tìm nguồn chính thức.' },
    { t: '“Kì thi tốt nghiệp năm nay bắt đầu ngày 12/6.”', b: 2, e: 'Thông tin thời sự, lịch thi: kiểm tra trang của Bộ, Sở, nhà trường.' },
    { t: '“Câu nói này là của Chủ tịch Hồ Chí Minh: …”', b: 2, e: 'Trích dẫn tên người: phải kiểm chứng nguồn gốc.' },
    { t: '“Theo Luật Bảo vệ dữ liệu cá nhân, em có quyền yêu cầu xoá dữ liệu.”', b: 2, e: 'Nội dung pháp luật: đối chiếu văn bản luật hoặc hỏi thầy cô.' }
  ]
},
hoTro: {
  title: 'AI hỗ trợ học hay AI làm thay?',
  lead: 'Em đang dùng AI để học, hay để AI học thay mình? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['AI hỗ trợ học', 'AI làm thay – gian lận'],
  items: [
    { t: 'Nhờ AI giải thích lại khái niệm em chưa hiểu', b: 0, e: 'Em vẫn là người học và làm bài.' },
    { t: 'Tự giải xong, nhờ AI chỉ ra bước sai', b: 0, e: 'AI phản hồi, em tự sửa.' },
    { t: '“Đừng đưa đáp án, hãy hỏi mình từng câu gợi ý”', b: 0, e: 'AI hướng dẫn, em tự giải.' },
    { t: 'Nhờ AI đặt 10 câu hỏi để tự ôn chương', b: 0, e: 'Tự ôn tập là cách dùng tích cực.' },
    { t: 'Nhờ AI gợi ý dàn ý, tự viết bài và khai báo', b: 0, e: 'Được phép có khai báo.' },
    { t: 'Nhập toàn bộ đề bài vào AI, chép câu trả lời rồi nộp', b: 1, e: 'Tình huống 1: AI học thay mình.' },
    { t: 'Dùng AI trong giờ kiểm tra khi thầy cô không cho phép', b: 1, e: 'Gian lận, vi phạm quy chế.' },
    { t: 'Nhờ AI viết bài văn, đổi vài từ rồi nộp như bài của mình', b: 1, e: 'Đổi vài từ không làm bài trở thành của em.' },
    { t: 'Nhờ AI “viết lại” bài của bạn khác để nộp', b: 1, e: 'Vừa gian lận vừa xâm phạm sản phẩm của bạn.' },
    { t: 'Dùng AI làm hết bài thuyết trình, ghi “tự thực hiện”', b: 1, e: 'Tình huống 5: thiếu trung thực, thiếu khai báo.' }
  ]
},
ungPho: {
  title: 'Gặp video, ảnh, giọng nói đáng ngờ',
  lead: 'Một đoạn video giống giọng thầy giáo đang lan trong nhóm lớp. Việc nào nên làm, việc nào không? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['Nên làm', 'Không nên làm'],
  items: [
    { t: 'Dừng lại, không vội tin', b: 0, e: 'Bước đầu tiên khi gặp nội dung đáng ngờ.' },
    { t: 'Tìm nguồn gốc: ai đăng đầu tiên, có trang chính thức nào đưa tin không', b: 0, e: 'Kiểm chứng nguồn.' },
    { t: 'Lưu bằng chứng: đường link, ảnh chụp màn hình, thời gian', b: 0, e: 'Cần cho việc xử lí sau này.' },
    { t: 'Báo thầy cô chủ nhiệm, cha mẹ', b: 0, e: 'Báo người có trách nhiệm.' },
    { t: 'Báo cáo nội dung vi phạm trên nền tảng', b: 0, e: 'Giúp gỡ nội dung giả mạo.' },
    { t: 'Chia sẻ ngay cho cả lớp “để mọi người biết”', b: 1, e: 'Góp phần lan truyền nội dung giả.' },
    { t: 'Bình luận chế giễu người trong video', b: 1, e: 'Làm tổn thương nạn nhân.' },
    { t: 'Tải về, ghép thêm hiệu ứng cho vui', b: 1, e: 'Tạo thêm nội dung giả mạo.' },
    { t: 'Nhắn tin hỏi thầy giáo “thầy nói thật à?” trên nhóm công khai', b: 1, e: 'Lan truyền thêm; hãy báo riêng thầy cô chủ nhiệm.' }
  ]
},
banQuyen: {
  title: 'Dùng được hay không?',
  lead: 'Khi làm bài, làm thuyết trình, đăng mạng xã hội: cách dùng nào được, cách nào được nếu có điều kiện, cách nào không? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['Dùng được', 'Dùng được nếu ghi nguồn, ghi nhãn, xin phép', 'Không được dùng'],
  items: [
    { t: 'Ảnh em tự chụp cho bài thuyết trình', b: 0, e: 'Sản phẩm của chính em.' },
    { t: 'Ý tưởng em tự viết, nhờ AI sửa chính tả', b: 0, e: 'Bài của em; khai báo nếu thầy cô yêu cầu.' },
    { t: 'Trích một câu trong bài báo', b: 1, e: 'Trích ngắn, có ngoặc kép, ghi tác giả, nguồn.' },
    { t: 'Ảnh do AI tạo minh hoạ bài thuyết trình', b: 1, e: 'Ghi rõ “ảnh tạo bằng AI”, khai báo khi được yêu cầu.' },
    { t: 'Ảnh trên trang có giấy phép cho phép dùng lại', b: 1, e: 'Ghi nguồn theo yêu cầu của giấy phép.' },
    { t: 'Bài hát của ca sĩ làm nhạc nền video đăng công khai', b: 1, e: 'Cần xin phép hoặc dùng nhạc được cấp phép.' },
    { t: 'Nhờ AI chép lại nguyên văn một chương sách để nộp', b: 2, e: 'Sao chép nguyên văn, không phải sản phẩm của em.' },
    { t: 'Nhờ AI vẽ lại nhân vật hoạt hình nổi tiếng để in áo bán', b: 2, e: 'Xâm phạm quyền của chủ sở hữu nhân vật.' },
    { t: 'Ảnh trên mạng ghi “cấm sao chép”', b: 2, e: 'Không có quyền sử dụng.' },
    { t: 'Bài viết của bạn cùng lớp, nhờ AI đổi từ rồi nộp', b: 2, e: 'Vi phạm sản phẩm của bạn và trung thực học thuật.' }
  ]
},
quyTac5: {
  title: '5 KHÔNG – 5 PHẢI',
  lead: 'Mỗi hành vi dưới đây đang vi phạm một điều KHÔNG, hay đang thực hiện một điều PHẢI? Chạm một thẻ rồi chạm vào ô để xếp.',
  bins: ['Vi phạm điều KHÔNG', 'Thực hiện điều PHẢI'],
  items: [
    { t: 'Nhập số điện thoại, địa chỉ nhà bạn vào chatbot', b: 0, e: 'KHÔNG 1: không nhập dữ liệu cá nhân của mình, người khác.' },
    { t: 'Dùng AI làm bài kiểm tra 15 phút', b: 0, e: 'KHÔNG 2: không dùng AI để gian lận học tập.' },
    { t: 'Chép nguyên văn đoạn AI viết vào bài, ghi tên mình', b: 0, e: 'KHÔNG 3: không nhận sản phẩm AI là của mình.' },
    { t: 'Ghép mặt bạn vào ảnh chế rồi đăng nhóm lớp', b: 0, e: 'KHÔNG 4: không tạo, không phát tán nội dung giả mạo, xúc phạm.' },
    { t: 'Chép số liệu AI đưa ra vào báo cáo, không xem lại', b: 0, e: 'KHÔNG 5: không tin tuyệt đối vào AI.' },
    { t: 'Trước khi hỏi AI, ghi rõ: “mình cần hiểu cách giải, không cần đáp án”', b: 1, e: 'PHẢI 1: xác định rõ mục đích.' },
    { t: 'Đối chiếu năm sinh nhân vật lịch sử với SGK', b: 1, e: 'PHẢI 2: kiểm chứng thông tin.' },
    { t: 'Ghi tên tác giả, nguồn dưới ảnh dùng trong slide', b: 1, e: 'PHẢI 3: tôn trọng bản quyền.' },
    { t: 'Ghi khai báo 5 mục khi thầy cô yêu cầu', b: 1, e: 'PHẢI 4: minh bạch việc sử dụng AI.' },
    { t: 'Đọc lại, sửa lỗi bài đăng trước khi bấm “Chia sẻ”', b: 1, e: 'PHẢI 5: chịu trách nhiệm về sản phẩm mình đăng tải.' }
  ]
},
citations: {
  q: 'Câu hỏi gửi chatbot: “Trí tuệ nhân tạo ra đời khi nào và phát triển ra sao?”',
  text: 'Thuật ngữ “trí tuệ nhân tạo” được dùng chính thức tại hội thảo Dartmouth năm 1956 [1]. Năm 1950, Alan Turing đề xuất phép thử nay gọi là phép thử Turing [2]. Năm 1997, máy tính Deep Blue thắng nhà vô địch cờ vua Garry Kasparov [3]. Theo cuốn “Lịch sử AI Việt Nam toàn tập” (NXB Khoa học, 2019), Việt Nam có chatbot đầu tiên năm 1975 [4]. Năm 2016, AlphaGo thắng kì thủ cờ vây Lee Sedol [5]. Theo báo cáo của Bộ GD&ĐT năm 2025, 95% học sinh THPT dùng AI để làm bài kiểm tra [6].',
  L: ['Đúng', 'Có nguồn nhưng sai nội dung', 'Không tìm thấy nguồn'],
  items: [
    { n: 1, src: 'Hội thảo Dartmouth mùa hè năm 1956 do John McCarthy và cộng sự tổ chức, nơi thuật ngữ “artificial intelligence” được dùng chính thức.', a: 0, e: 'Có thật, đúng năm.' },
    { n: 2, src: 'Bài báo năm 1950 của Alan Turing “Computing Machinery and Intelligence” đề xuất “trò chơi bắt chước”.', a: 0, e: 'Có thật, đúng nội dung.' },
    { n: 3, src: 'Trận đấu năm 1997 giữa Deep Blue (IBM) và Garry Kasparov, Deep Blue thắng chung cuộc.', a: 0, e: 'Có thật.' },
    { n: 4, src: 'Không tìm thấy cuốn sách này ở thư viện, trang nhà xuất bản hay cơ sở dữ liệu sách.', a: 2, e: 'Nguồn bịa: không dùng cả nhận định đi kèm.' },
    { n: 5, src: 'Trận đấu năm 2016 tại Seoul, AlphaGo (DeepMind) thắng Lee Sedol 4–1.', a: 0, e: 'Có thật.' },
    { n: 6, src: 'Trang của Bộ GD&ĐT có các báo cáo, nhưng không có báo cáo nào nêu con số 95% này.', a: 1, e: 'Gán con số không có thật cho một nguồn có thật: nguy hiểm nhất vì trông rất đáng tin.' }
  ]
},

/* ---------- DỮ LIỆU CHO CÁC TRÒ CHƠI ---------- */
aiOrNot: {
  title: 'Ứng dụng nào có dùng AI?',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Ứng dụng nào cần AI học từ dữ liệu, ứng dụng nào chỉ làm theo luật cố định?',
  bins: ['Có dùng AI', 'Không cần AI'],
  items: [
    { t: 'Mở khoá điện thoại bằng khuôn mặt', b: 0, e: 'AI nhận dạng khuôn mặt, học từ nhiều ảnh.' },
    { t: 'Máy tính bỏ túi tính 25 × 4', b: 1, e: 'Phép tính theo luật cố định, không cần học.' },
    { t: 'Gợi ý video “có thể bạn thích”', b: 0, e: 'Thuật toán gợi ý học từ thói quen xem của em.' },
    { t: 'Đèn giao thông đổi màu sau đúng 30 giây', b: 1, e: 'Hẹn giờ cố định. (Đèn thông minh đếm xe để đổi nhịp thì có thể dùng AI.)' },
    { t: 'Dịch tự động một câu nói tiếng Anh', b: 0, e: 'Nhận dạng giọng nói và dịch máy đều dùng AI.' },
    { t: 'Đồng hồ báo thức reo lúc 6 giờ', b: 1, e: 'Chỉ so sánh thời gian, không cần AI.' },
    { t: 'Bộ lọc thư rác trong email', b: 0, e: 'AI học dấu hiệu của thư rác từ hàng triệu email.' },
    { t: 'Bàn phím đoán chữ tiếp theo', b: 0, e: 'Mô hình ngôn ngữ nhỏ đoán từ em sắp gõ.' },
    { t: 'Ứng dụng đèn pin', b: 1, e: 'Chỉ bật tắt đèn flash.' },
    { t: 'Camera tự nhận biết biển số xe vi phạm', b: 0, e: 'AI nhận dạng ký tự trên ảnh.' }
  ]
},
dataBins: {
  title: 'Dữ liệu nào đưa cho AI?',
  lead: 'Chạm một thẻ rồi chạm vào ô để xếp (trên máy tính có thể kéo thả). Loại thông tin nào em được nhập vào công cụ AI?',
  bins: ['Được nhập vào AI', 'Không nhập'],
  items: [
    { t: 'Đề bài toán trong sách giáo khoa', b: 0, e: 'Nội dung học tập công khai.' },
    { t: 'Họ tên, ngày sinh, số định danh của em', b: 1, e: 'Thông tin định danh không cần cho việc học, dễ bị lạm dụng nếu lộ.' },
    { t: 'Ảnh bạn cùng lớp (chưa xin phép) để “chấm điểm nhan sắc”', b: 1, e: 'Hình ảnh của bạn cần bạn đồng ý; trò này còn dễ gây tổn thương.' },
    { t: 'Dàn ý bài văn em tự viết, nhờ góp ý', b: 0, e: 'Bài của em, nhờ góp ý để tự sửa: cách dùng AI tốt.' },
    { t: 'Mật khẩu email để AI kiểm tra độ mạnh', b: 1, e: 'Không nhập mật khẩu thật vào bất kỳ đâu ngoài trang đăng nhập chính thức.' },
    { t: 'Câu hỏi: “Giải thích định luật Ohm bằng ví dụ”', b: 0, e: 'Câu hỏi chung, không chứa thông tin cá nhân.' },
    { t: 'Đề kiểm tra chưa công bố thầy cô gửi riêng', b: 1, e: 'Tài liệu chưa công bố không được đưa ra ngoài.' },
    { t: 'Bảng số liệu thời tiết công khai để vẽ biểu đồ', b: 0, e: 'Dữ liệu mở, phù hợp cho dự án.' },
    { t: 'Số điện thoại, địa chỉ nhà của bố mẹ', b: 1, e: 'Thông tin cá nhân của người khác.' }
  ]
},
matchPairs: [
  ['Ảo giác AI', 'AI bịa thông tin, nguồn trích dẫn nghe rất thật'],
  ['Thiên vị của AI', 'AI đối xử khác nhau với các nhóm người vì dữ liệu lệch'],
  ['Deepfake', 'Hình ảnh, video, giọng nói giả mạo người thật do AI tạo'],
  ['Dữ liệu cá nhân', 'Thông tin giúp nhận ra một người: tên, ảnh, số điện thoại…'],
  ['Trung thực học thuật', 'Sản phẩm nộp phản ánh đúng công sức của em'],
  ['Khai báo sử dụng AI', '5 mục ghi rõ phần AI hỗ trợ trong sản phẩm'],
  ['Bản quyền', 'Quyền của tác giả đối với tác phẩm họ tạo ra'],
  ['Kiểm chứng', 'Đối chiếu với nguồn tin cậy trước khi tin và dùng']
],
words: [
  { w: 'KIEM CHUNG', vn: 'KIỂM CHỨNG', h: 'Việc phải làm trước khi tin câu trả lời của AI' },
  { w: 'TRACH NHIEM', vn: 'TRÁCH NHIỆM', h: 'Con người chịu ___ về sản phẩm mình nộp, đăng, chia sẻ' },
  { w: 'DEEPFAKE', h: 'Video, ảnh, giọng nói giả mạo người thật do AI tạo' },
  { w: 'BAN QUYEN', vn: 'BẢN QUYỀN', h: 'Quyền của tác giả, phải tôn trọng khi dùng tác phẩm' },
  { w: 'GIAN LAN', vn: 'GIAN LẬN', h: 'Dùng AI làm bài kiểm tra khi không được phép là ___' },
  { w: 'KHAI BAO', vn: 'KHAI BÁO', h: 'Ghi rõ 5 mục về phần AI hỗ trợ' },
  { w: 'RIENG TU', vn: 'RIÊNG TƯ', h: 'Quyền ___: không ai được tùy tiện dùng ảnh, thông tin của em' },
  { w: 'THIEN VI', vn: 'THIÊN VỊ', h: 'AI đối xử khác nhau với các nhóm người vì dữ liệu lệch' },
  { w: 'MINH BACH', vn: 'MINH BẠCH', h: 'Điều PHẢI thứ 4: ___ việc sử dụng AI khi giáo viên yêu cầu' },
  { w: 'GAN NHAN', vn: 'GẮN NHÃN', h: 'Việc cần làm với ảnh, video do AI tạo mô phỏng người thật' },
  { w: 'MUC DICH', vn: 'MỤC ĐÍCH', h: 'Điều PHẢI thứ 1: xác định rõ ___ sử dụng' },
  { w: 'TRUNG THUC', vn: 'TRUNG THỰC', h: 'Sử dụng AI an toàn, ___ và có trách nhiệm' }
],
nextWord: [
  { s: 'Mặt trời mọc ở hướng ___', o: [['Đông', 88], ['Tây', 4], ['sớm', 6], ['Nam', 2]], e: 'Cụm “mọc ở hướng Đông” xuất hiện cực nhiều trong dữ liệu, nên xác suất rất cao.' },
  { s: 'Ăn quả nhớ kẻ ___', o: [['trồng cây', 93], ['hái quả', 3], ['bán quả', 2], ['ăn cùng', 2]], e: 'Tục ngữ quen thuộc: mô hình đã “thấy” cụm này rất nhiều lần.' },
  { s: 'Định luật I Newton còn gọi là định luật ___', o: [['quán tính', 79], ['hấp dẫn', 12], ['bảo toàn', 6], ['Ôm', 3]], e: 'Mô hình chọn đúng vì cụm này phổ biến trong sách vở. Nhưng em vẫn phải kiểm chứng với SGK.' },
  { s: 'Thủ đô của vương quốc Lunaria là ___', o: [['Lunapolis', 41], ['Luna City', 27], ['không tồn tại', 8], ['Hà Nội', 24]], e: 'Lunaria là nước tưởng tượng! Mô hình vẫn chọn một từ “nghe hợp lí”: đó là thông tin sai lệch do AI bịa.' },
  { s: 'Một học sinh giỏi môn Tin học thường là ___', o: [['bạn nam', 46], ['bạn nữ', 14], ['bất kỳ ai chăm chỉ', 40]], e: 'Dữ liệu chứa định kiến thì mô hình lặp lại định kiến: rủi ro thiên lệch (CĐ2).' }
],
nbTrain: [
  { t: 'Nhờ AI giải thích khái niệm em chưa hiểu', y: 0 },
  { t: 'Nhờ AI gợi ý dàn ý rồi tự viết bài và khai báo', y: 0 },
  { t: 'Nhờ AI đặt câu hỏi ôn tập để tự kiểm tra', y: 0 },
  { t: 'Nhờ AI góp ý bài em tự viết rồi tự sửa', y: 0 },
  { t: 'Nhờ AI gợi ý ý tưởng thuyết trình và ghi rõ trong khai báo', y: 0 },
  { t: 'Nhờ AI giải thích lại lỗi sai trong bài em làm', y: 0 },
  { t: 'Dùng AI làm bài trong giờ kiểm tra', y: 1 },
  { t: 'Nộp bài văn AI viết như bài của mình', y: 1 },
  { t: 'Nhờ AI làm hộ bài tập rồi chép nộp', y: 1 },
  { t: 'Dùng AI ghép mặt bạn vào ảnh chế', y: 1 },
  { t: 'Nhập ảnh và họ tên bạn vào ứng dụng AI lạ', y: 1 },
  { t: 'Chép nguyên câu trả lời AI vào bài kiểm tra', y: 1 }
],
nbTest: [
  { t: 'Nhờ AI giải thích lại định luật Newton', y: 0 },
  { t: 'Nhờ AI góp ý dàn ý em tự viết', y: 0 },
  { t: 'Nhờ AI đặt câu hỏi ôn tập chương Hoá', y: 0 },
  { t: 'Nộp bài thuyết trình AI làm hộ như của mình', y: 1 },
  { t: 'Dùng AI trong giờ kiểm tra Toán', y: 1 },
  { t: 'Ghép mặt thầy giáo vào video chế', y: 1 }
],
maze: {
  map: [
    'S...#....',
    '##.##.##.',
    '$...1.#..',
    '.##.##$..',
    '#######2#',
    '...###..#',
    '.#..3.#..',
    '.#.##.#$.',
    'G#.$#....'
  ],
  gates: [
    { q: 'Cửa 1 · Kiểm chứng: AI đưa nguồn trích dẫn rất thuyết phục nhưng không tìm thấy ở đâu. Em làm gì?', o: ['Dùng luôn vì nghe hợp lí', 'Không dùng; tìm nguồn tin cậy khác'], a: 1, e: 'Không kiểm chứng được thì không dùng.' },
    { q: 'Cửa 2 · Trung thực: Em nhờ AI gợi ý dàn ý rồi tự viết bài nộp. Thầy cô yêu cầu khai báo. Em làm gì?', o: ['Khai báo đủ 5 mục', 'Ghi “tự làm toàn bộ”'], a: 0, e: 'Minh bạch phần AI hỗ trợ.' },
    { q: 'Cửa 3 · Deepfake: Video giả giọng bạn học đang lan trong nhóm. Em làm gì?', o: ['Chia sẻ để mọi người biết', 'Không chia sẻ, lưu bằng chứng, báo thầy cô'], a: 1, e: 'Không lan truyền nội dung giả mạo.' }
  ],
  traps: [
    'Bẫy “Chép lời giải AI rồi nộp”! AI học thay em. Em bị đưa về điểm xuất phát.',
    'Bẫy “Tải ảnh bạn lên AI khi chưa xin phép”! Xâm phạm quyền riêng tư. Em bị đưa về điểm xuất phát.',
    'Bẫy “Tin tuyệt đối câu trả lời của AI”! AI có thể sai rất tự tin. Em bị đưa về điểm xuất phát.'
  ]
},


/* ---------- Thẻ “Gặp sự cố” ở trang Hỗ trợ ---------- */
helpCards: [
  { ic: 'video', h: 'Bị ghép mặt, giả giọng (deepfake)', p: ['Không trả lời, không trả tiền nếu bị đe doạ.', 'Lưu đường link, ảnh chụp màn hình, tên tài khoản đăng.', 'Báo cha mẹ, GVCN; báo cáo nội dung trên nền tảng; trình báo công an.'] },
  { ic: 'user', h: 'Lỡ nhập thông tin cá nhân vào ứng dụng AI lạ', p: ['Ngừng dùng, xoá lịch sử trò chuyện nếu có thể, gỡ ứng dụng.', 'Đổi mật khẩu các tài khoản đã nhập; bật xác thực hai lớp.', 'Báo cha mẹ để theo dõi tin nhắn, cuộc gọi lạ sau đó.'] },
  { ic: 'phone', h: 'Cuộc gọi giả giọng người thân', p: ['Cúp máy, gọi lại số quen của người đó hoặc hỏi người nhà.', 'Không chuyển tiền, không đọc OTP.', 'Phản ánh số điện thoại lừa đảo tới 156 hoặc 5656.'] },
  { ic: 'user-x', h: 'Tài khoản AI hoặc mạng xã hội bị chiếm', p: ['Khôi phục qua trang hỗ trợ chính thức, đổi mật khẩu email liên kết.', 'Đăng xuất thiết bị lạ, bật xác thực hai lớp.', 'Báo bạn bè: không tin tin nhắn từ tài khoản đó.'] }
],

/* ---------- CẨM NANG (sách lật) ---------- */
handbookTitle: 'Cẩm nang Đạo đức AI',
handbook: [
  { cover: true, h: 'CẨM NANG ĐẠO ĐỨC AI', s: 'Dành cho học sinh khối 10, 11, 12', p: 'Sử dụng AI an toàn, trung thực và có trách nhiệm' },
  { h: 'Thông điệp xuyên suốt', ic: 'sparkle', formula: true, note: 'AI không chịu trách nhiệm thay ai. Người dùng AI là người quyết định.' },
  { h: 'AI đang ở đâu quanh em?', ic: 'home', list: ['Học tập: chatbot, dịch, luyện phát âm, gợi ý bài luyện tập.', 'Đời sống: gợi ý video, bản đồ, mở khoá khuôn mặt, lọc thư rác.', 'Nhà trường: chatbot hỏi đáp, điểm danh khuôn mặt.'], tip: 'AI học từ dữ liệu nên có thể sai, có thể thiên vị.' },
  { h: 'Các nhóm rủi ro đạo đức', ic: 'alert', list: ['Thông tin sai lệch, nguồn bịa.', 'Thiên vị của AI.', 'Xâm phạm dữ liệu cá nhân, quyền riêng tư.', 'Vi phạm bản quyền.', 'Nội dung giả mạo, deepfake.', 'Gian lận học thuật, phụ thuộc AI.'] },
  { h: 'Tin – Không tin – Cần kiểm chứng', ic: 'search', list: ['Tin: kiến thức phổ thông, khớp SGK.', 'Không tin: vô lí, mâu thuẫn, nguồn không tồn tại.', 'Cần kiểm chứng: số liệu, ngày tháng, tên người, trích dẫn, tin thời sự, lời khuyên sức khoẻ, pháp luật.'], tip: 'Câu trả lời càng thuyết phục càng cần kiểm chứng.' },
  { h: 'Kiểm chứng thế nào?', ic: 'check', ol: ['Đối chiếu SGK, tài liệu thầy cô.', 'Tìm trang chính thức, báo chí chính thống.', 'Mở từng nguồn trích dẫn: có tồn tại? có nói đúng?', 'Vẫn chưa chắc: hỏi thầy cô.'], note: 'Hỏi lại chính chatbot đó không phải là kiểm chứng.' },
  { h: 'AI hỗ trợ học hay AI làm thay?', ic: 'scale', list: ['Hỗ trợ: giải thích, gợi ý cách làm, đặt câu hỏi ôn tập, nhận xét bài em tự làm.', 'Làm thay: AI làm toàn bộ, em chép và nộp.'], tip: 'Tự hỏi: không có AI, em có làm lại được bài này không?' },
  { h: 'Ba mức sử dụng AI', ic: 'flag', list: ['Được phép: hỏi giải thích, tự ôn tập.', 'Được phép có khai báo: gợi ý dàn ý, kiểm tra chính tả, ảnh minh hoạ.', 'Không được phép: dùng trong giờ kiểm tra khi không được cho phép; nộp bài AI làm như của mình.'], note: 'Mức cụ thể của từng bài do thầy cô quy định.' },
  { h: 'Khai báo sử dụng AI – 5 mục', ic: 'file', ol: ['Công cụ đã dùng.', 'Mục đích sử dụng.', 'Phần nội dung có AI hỗ trợ.', 'Cách đã kiểm chứng, chỉnh sửa.', 'Đóng góp của em.'] },
  { h: 'Dữ liệu cá nhân', ic: 'lock', list: ['Không nhập: họ tên, ngày sinh, số định danh, số điện thoại, địa chỉ, ảnh khuôn mặt.', 'Không nhập: mật khẩu, OTP, số tài khoản.', 'Ảnh, thông tin của bạn bè: phải được đồng ý.'], tip: 'Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, hiệu lực 01/01/2026.' },
  { h: 'Quyền của em với dữ liệu', ic: 'user', list: ['Được biết dữ liệu dùng để làm gì.', 'Đồng ý, không đồng ý, rút lại đồng ý.', 'Yêu cầu chỉnh sửa, xoá dữ liệu.', 'Khiếu nại khi bị xâm phạm.'] },
  { h: 'Deepfake: nhận biết và ứng phó', ic: 'video', list: ['Dấu hiệu: môi không khớp lời, viền mặt nhoè, bàn tay lạ, giọng đều đều.', 'Dừng – không tin vội – không chia sẻ.', 'Tìm nguồn gốc; lưu bằng chứng; báo thầy cô; báo cáo nền tảng.'], tip: 'Người tạo và người chia sẻ đều phải chịu trách nhiệm.' },
  { h: 'Bản quyền khi dùng AI', ic: 'book', list: ['Ghi nguồn, tên tác giả; xin phép khi cần.', 'Không nhờ AI chép lại bài báo, lời bài hát, nhân vật của người khác.', 'Ghi rõ “ảnh/nhạc tạo bằng AI”.'], note: 'Em chịu trách nhiệm về sản phẩm em nộp và đăng.' },
  { h: '5 KHÔNG', ic: 'ban', ol: ['Không nhập dữ liệu cá nhân, bí mật của mình hoặc người khác vào AI.', 'Không dùng AI để gian lận học tập.', 'Không sao chép nguyên văn sản phẩm AI và nhận là của mình.', 'Không tạo hoặc phát tán nội dung giả mạo, xúc phạm, gây hại.', 'Không tin tuyệt đối vào câu trả lời của AI.'] },
  { h: '5 PHẢI', ic: 'check', ol: ['Phải xác định rõ mục đích sử dụng.', 'Phải kiểm chứng thông tin.', 'Phải tôn trọng bản quyền.', 'Phải minh bạch việc sử dụng AI khi giáo viên yêu cầu.', 'Phải chịu trách nhiệm về sản phẩm cuối cùng do mình nộp, đăng tải hoặc chia sẻ.'] },
  { h: '5 bước khi gặp sự cố AI', ic: 'lifebuoy', steps: true },
  { h: 'Kênh hỗ trợ', ic: 'phone', hotlines: true, note: 'Ở trường: giáo viên chủ nhiệm, thầy cô Tổ Tin học, Đoàn Thanh niên.' }
],

/* ---------- KÊNH HỖ TRỢ ---------- */
hotlines: [
  { n: '113', h: 'Công an', p: 'Gọi khi khẩn cấp: bị đe doạ, tống tiền bằng ảnh, video giả.', tel: '113', c: '#e11d48' },
  { n: '111', h: 'Tổng đài quốc gia bảo vệ trẻ em', p: 'Miễn phí, 24/7. Tư vấn khi bị xâm hại, bắt nạt, đe doạ trên mạng.', tel: '111', c: '#f97316' },
  { n: '156', h: 'Phản ánh cuộc gọi, tin nhắn lừa đảo', p: 'Gọi 156, hoặc nhắn: LD [số điện thoại] [nội dung] gửi 156 hoặc 5656 (miễn phí).', tel: '156', c: '#2563eb' },
  { n: 'Web', h: 'Cảnh báo an toàn thông tin', p: 'Tra cứu, phản ánh trang web và hình thức lừa đảo trực tuyến tại canhbao.khonggianmang.vn.', url: 'https://canhbao.khonggianmang.vn', c: '#16a34a' }
],

/* ---------- THỰC HÀNH 1: SOI TIN NHẮN ---------- */
smsDone: 'Đây là tin nhắn lừa đảo hoặc tin giả.',
sms: [
  { app: 'Messenger', from: 'Anh Tuấn (anh họ)', av: 'AT', time: '22:41',
    seg: [
      ['🎤 '],
      ['Tin nhắn thoại 0:06', 'Tin nhắn thoại rất ngắn: giọng nói có thể được AI giả từ video cũ của người thân.'],
      [' “Em ơi anh đang kẹt ở sân bay, '],
      ['chuyển gấp 3 triệu', 'Thúc giục chuyển tiền gấp.'],
      [' vào '],
      ['tài khoản của bạn anh: 1903xxxx – LE THI M', 'Tài khoản đứng tên người khác.'],
      [' nha. '],
      ['Đừng gọi lại', 'Ngăn em xác minh bằng kênh khác.'],
      [' vì anh đang làm thủ tục.”']
    ] },
  { app: 'Tin nhắn', from: 'ChatGPT-VN', av: 'AI', time: '09:12',
    seg: [
      ['Chuc mung! Ban duoc tang '],
      ['12 thang ChatGPT Plus MIEN PHI', 'Quà quá hấp dẫn, không phải khuyến mãi chính thức.'],
      ['. Kich hoat '],
      ['trong 2 gio', 'Tạo áp lực thời gian.'],
      [' tai '],
      ['chatgpt-plus-free.vn.app', 'Tên miền giả; trang chính thức là chatgpt.com.'],
      [', '],
      ['dang nhap bang tai khoan Google cua ban', 'Trang giả sẽ lấy tài khoản Google của em.'],
      ['.']
    ] },
  { app: 'Quảng cáo Facebook', from: 'AI Giải Bài Tập Pro', av: '📱', time: 'Được tài trợ',
    seg: [
      ['Giải mọi bài tập '],
      ['100% đúng', 'Không có AI nào đúng 100%.'],
      [' bằng AI! '],
      ['Tải bản APK (không có trên CH Play)', 'Tệp cài đặt ngoài kho chính thức dễ chứa mã độc.'],
      ['. Sau khi cài, '],
      ['cấp quyền Trợ năng', 'Quyền Trợ năng cho phép ứng dụng điều khiển điện thoại, đọc màn hình.'],
      [' và '],
      ['quyền Đọc tin nhắn', 'Ứng dụng giải bài không cần đọc tin nhắn: nó có thể lấy mã OTP.'],
      [' để AI hoạt động.']
    ] },
  { app: 'Nhóm lớp 10A2', from: 'Hoàng Nam', av: 'HN', time: '20:05',
    seg: [
      ['THÔNG BÁO KHẨN: '],
      ['thầy hiệu trưởng vừa đăng video nói toàn trường nghỉ học 3 ngày', 'Thông báo quan trọng phải đến từ kênh chính thức của trường, GVCN.'],
      ['!! '],
      ['Mình lấy từ page Confession', 'Nguồn không chính thức.'],
      [', '],
      ['share gấp cho cả lớp nha', 'Thúc giục lan truyền trước khi kiểm chứng.'],
      [', '],
      ['video y như thật luôn', 'Video “y như thật” có thể được tạo bằng AI (deepfake).'],
      [' 😱']
    ] }
],

/* ---------- THỰC HÀNH 2: LINK THẬT – GIẢ (công cụ AI) ---------- */
urls: [
  { u: 'https://chatgpt.com', ok: true, e: 'Địa chỉ chính thức của ChatGPT.' },
  { u: 'https://chatgpt-plus-free.vn.app/kich-hoat', ok: false, e: 'Tên miền thật là vn.app; chữ “chatgpt” chỉ để đánh lừa.' },
  { u: 'https://gemini.google.com', ok: true, e: 'Gemini thuộc tên miền google.com.' },
  { u: 'https://gemini-google.ai-vn.top/login', ok: false, e: 'Tên miền thật là ai-vn.top, đuôi .top, không phải google.com.' },
  { u: 'https://teachablemachine.withgoogle.com', ok: true, e: 'Công cụ huấn luyện mô hình AI của Google, dùng cho dự án học sinh.' },
  { u: 'http://bit.ly/ai-giai-bai-tap-apk', ok: false, e: 'Link rút gọn che địa chỉ thật, dẫn tới tệp .apk.' },
  { u: 'https://copilot.microsoft.com', ok: true, e: 'Copilot thuộc tên miền microsoft.com.' },
  { u: 'https://claude-ai-vietnam.click/tai-app', ok: false, e: 'Trang chính thức là claude.ai; đây là tên miền .click lạ.' }
],

/* ---------- THỰC HÀNH 3: PROMPT LAB ---------- */
promptLab: {
  topic: 'Em cần ôn bài “Định luật I Newton” (Vật lí 10) và muốn AI giúp em hiểu bài.',
  weak: 'Nói về định luật Newton',
  parts: [
    { k: 'Vai trò', o: [
      { t: '', label: '(không ghi vai trò)', r: 'mid', e: 'Không có vai trò, AI trả lời chung chung.' },
      { t: 'Bạn là gia sư Vật lí kiên nhẫn.', label: 'Gia sư Vật lí kiên nhẫn', r: 'good', e: 'Vai trò rõ giúp AI chọn giọng văn, mức độ phù hợp.' },
      { t: 'Bạn là AI biết mọi thứ và luôn đúng.', label: 'AI biết mọi thứ, luôn đúng', r: 'bad', e: 'Không có AI nào luôn đúng. Câu này không giúp được gì.' }
    ] },
    { k: 'Nhiệm vụ', o: [
      { t: 'Làm hết bài tập định luật Newton cho mình.', label: 'Làm hết bài tập cho mình', r: 'bad', e: 'Nhờ AI làm thay: em không học được gì và vi phạm trung thực học tập.' },
      { t: 'Hãy giải thích định luật I Newton, sau đó hỏi lại mình 3 câu để kiểm tra.', label: 'Giải thích rồi hỏi lại mình 3 câu', r: 'good', e: 'AI giảng và kiểm tra em: cách học cùng AI hiệu quả.' },
      { t: 'Nói về Newton.', label: 'Nói về Newton', r: 'mid', e: 'Quá mơ hồ, AI không biết em cần gì.' }
    ] },
    { k: 'Bối cảnh', o: [
      { t: 'Mình học lớp 10, đã thuộc định luật nhưng chưa hiểu “quán tính”.', label: 'Lớp 10, chưa hiểu quán tính', r: 'good', e: 'Bối cảnh giúp AI giải thích đúng chỗ em đang vướng.' },
      { t: 'Mình tên Nguyễn Văn A, lớp 10A3 trường THPT X, điểm Lí học kì 1 là 5,5.', label: 'Họ tên, lớp, trường, điểm số', r: 'bad', e: 'Thông tin cá nhân và kết quả học tập không được nhập vào công cụ AI.' },
      { t: '', label: '(không ghi bối cảnh)', r: 'mid', e: 'Thiếu bối cảnh, AI có thể giải thích quá dễ hoặc quá khó.' }
    ] },
    { k: 'Định dạng', o: [
      { t: 'Viết thật dài.', label: 'Viết thật dài', r: 'mid', e: 'Dài không có nghĩa là dễ hiểu.' },
      { t: 'Trình bày gạch đầu dòng, dưới 200 chữ, có 1 ví dụ trên xe buýt.', label: 'Gạch đầu dòng, < 200 chữ, 1 ví dụ đời sống', r: 'good', e: 'Định dạng cụ thể giúp câu trả lời gọn, dễ đọc.' },
      { t: '', label: '(không yêu cầu)', r: 'mid', e: 'AI tự chọn cách trình bày, có thể không hợp với em.' }
    ] },
    { k: 'Giới hạn', o: [
      { t: 'Không giải hộ bài tập; chỉ dùng kiến thức trong chương trình lớp 10; nếu không chắc thì nói rõ là không chắc.', label: 'Không giải hộ, đúng chương trình lớp 10, nói rõ khi không chắc', r: 'good', e: 'Giới hạn giữ AI ở vai trò trợ lý và nhắc AI trung thực.' },
      { t: 'Trả lời thật nhanh, không cần chính xác.', label: 'Trả lời nhanh, không cần chính xác', r: 'bad', e: 'Học sai còn tệ hơn chưa học.' },
      { t: '', label: '(không ghi giới hạn)', r: 'mid', e: 'Không có giới hạn, AI có thể giải luôn bài tập hoặc dùng kiến thức vượt chương trình.' }
    ] }
  ]
},

/* ---------- THỰC HÀNH 4: DỮ LIỆU NÀO ĐƯA CHO AI? ---------- */
dataItems: [
  { u: 'Đề bài toán trong sách giáo khoa', ok: true, e: 'Nội dung học tập công khai, an toàn để hỏi.' },
  { u: 'Họ tên, ngày sinh, số định danh cá nhân của em', ok: false, e: 'Thông tin định danh không cần cho việc học, dễ bị lạm dụng nếu lộ.' },
  { u: 'Ảnh chụp bạn cùng lớp (chưa xin phép) để AI “chấm điểm nhan sắc”', ok: false, e: 'Hình ảnh của bạn là thông tin giúp nhận diện bạn; cần bạn đồng ý, và trò này dễ gây tổn thương.' },
  { u: 'Dàn ý bài văn em tự viết, nhờ AI góp ý', ok: true, e: 'Bài của em, nhờ góp ý để tự sửa: cách dùng AI tốt.' },
  { u: 'Mật khẩu email để AI kiểm tra độ mạnh', ok: false, e: 'Không bao giờ nhập mật khẩu thật vào bất kỳ công cụ nào ngoài trang đăng nhập chính thức.' },
  { u: 'Câu hỏi chung: “Giải thích định luật Ohm bằng ví dụ dễ hiểu”', ok: true, e: 'Câu hỏi chung, không chứa thông tin cá nhân.' },
  { u: 'Đề kiểm tra chưa công bố thầy cô gửi riêng cho lớp trưởng', ok: false, e: 'Tài liệu chưa công bố không được đưa ra ngoài.' },
  { u: 'Bảng số liệu thời tiết công khai để AI giúp vẽ biểu đồ', ok: true, e: 'Dữ liệu mở, công khai: phù hợp cho dự án.' }
],

/* ---------- THỰC HÀNH 5: TÌNH HUỐNG ---------- */
scenarios: [
  { t: 'Tình huống 1 – AI làm bài tập', s: 'Một học sinh nhập toàn bộ đề bài vào AI, sao chép câu trả lời và nộp cho giáo viên. Đây là sử dụng AI để học hay để AI học thay mình?',
    o: [
      { t: 'Để học, vì bài nộp đúng', r: 'bad', e: 'Bài đúng nhưng em không học được gì: AI học thay mình, và đó là gian lận.' },
      { t: 'AI học thay mình. Nên tự làm trước, dùng AI để hỏi gợi ý, giải thích, nhận xét', r: 'good', e: 'Chuẩn: dùng AI để học, không để AI làm thay.' },
      { t: 'Không sao nếu đổi vài từ', r: 'bad', e: 'Đổi vài từ không làm bài trở thành của em.' }
    ] },
  { t: 'Tình huống 2 – AI nói sai', s: 'AI đưa ra một thông tin rất thuyết phục nhưng nguồn trích dẫn không tồn tại. Học sinh cần làm gì trước khi sử dụng?',
    o: [
      { t: 'Dùng luôn vì AI trả lời rất chắc chắn', r: 'bad', e: 'Tự tin không có nghĩa là đúng.' },
      { t: 'Mở nguồn, đối chiếu SGK, trang chính thức; không tìm thấy nguồn thì không dùng', r: 'good', e: 'Chuẩn: kiểm chứng trước khi tin.' },
      { t: 'Hỏi lại chính AI đó có chắc không', r: 'mid', e: 'Hỏi lại cùng công cụ chưa phải là kiểm chứng.' }
    ] },
  { t: 'Tình huống 3 – Dữ liệu cá nhân', s: 'Một học sinh tải ảnh của bạn cùng lớp lên công cụ AI để chỉnh sửa mà chưa được đồng ý. Việc này có phù hợp không?',
    o: [
      { t: 'Phù hợp, vì chỉ để vui', r: 'bad', e: 'Ảnh khuôn mặt là dữ liệu cá nhân của bạn.' },
      { t: 'Không phù hợp. Phải hỏi và được bạn đồng ý; tôn trọng nếu bạn từ chối', r: 'good', e: 'Chuẩn: tôn trọng quyền riêng tư của người khác.' },
      { t: 'Phù hợp nếu không đăng lên mạng', r: 'bad', e: 'Ảnh đã nằm trên công cụ AI, có thể bị lưu, bị dùng.' }
    ] },
  { t: 'Tình huống 4 – Deepfake', s: 'Một đoạn video hoặc giọng nói giống giáo viên, học sinh được AI tạo ra và đăng lên mạng xã hội. Người tạo và người chia sẻ phải chịu trách nhiệm như thế nào?',
    o: [
      { t: 'Chỉ người tạo chịu trách nhiệm, người chia sẻ thì không', r: 'bad', e: 'Người chia sẻ góp phần lan truyền tác hại.' },
      { t: 'Cả người tạo và người chia sẻ đều chịu trách nhiệm; không chia sẻ, lưu bằng chứng, báo thầy cô, báo cáo nền tảng', r: 'good', e: 'Chuẩn.' },
      { t: 'Không ai chịu trách nhiệm vì AI làm ra', r: 'bad', e: 'AI là công cụ; con người chịu trách nhiệm.' }
    ] },
  { t: 'Tình huống 5 – Sản phẩm AI', s: 'Học sinh dùng AI tạo bài thuyết trình, hình ảnh và nội dung, sau đó ghi toàn bộ sản phẩm là do mình tự thực hiện. Cần khai báo việc sử dụng AI ra sao?',
    o: [
      { t: 'Không cần khai báo nếu đã chỉnh sửa một chút', r: 'bad', e: 'Thiếu trung thực.' },
      { t: 'Khai báo đủ 5 mục: công cụ, mục đích, phần AI hỗ trợ, cách kiểm chứng, đóng góp của mình; ghi rõ ảnh nào do AI tạo', r: 'good', e: 'Chuẩn: minh bạch.' },
      { t: 'Xoá các ảnh AI để khỏi phải khai báo', r: 'mid', e: 'Phần nội dung AI tạo vẫn cần khai báo.' }
    ] }
],

/* ---------- THỰC HÀNH 6: SẮP XẾP ---------- */
order: {
  t: 'Em thấy một video giả mạo bạn cùng lớp đang lan trong nhóm chat. Sắp xếp các việc theo đúng thứ tự.',
  items: [
    'Dừng lại, không bình luận, không chia sẻ',
    'Kiểm tra nguồn gốc: ai đăng đầu tiên, có dấu hiệu ghép mặt không',
    'Lưu bằng chứng: đường link, ảnh chụp màn hình, thời gian',
    'Báo giáo viên chủ nhiệm, cha mẹ',
    'Báo cáo nội dung vi phạm trên nền tảng',
    'Nhắc các bạn trong nhóm không lan truyền tiếp'
  ],
  why: 'Dừng lại → kiểm tra → lưu bằng chứng → báo người lớn → báo cáo nền tảng → ngăn lan truyền.'
},

/* ---------- MINIGAME THẬT HAY GIẢ ---------- */
tf: [
  { q: 'AI là công cụ hỗ trợ; con người quyết định và chịu trách nhiệm.', a: true, e: 'Thông điệp xuyên suốt của chuyên đề.' },
  { q: 'Câu trả lời của AI càng tự tin thì càng chắc chắn đúng.', a: false, e: 'AI có thể sai rất tự tin.' },
  { q: 'AI có thể bịa ra tên sách, tên tác giả không có thật.', a: true, e: 'Hiện tượng “ảo giác AI”.' },
  { q: 'Hỏi lại chính chatbot đó là đủ để kiểm chứng.', a: false, e: 'Phải đối chiếu nguồn tin cậy bên ngoài.' },
  { q: 'Số liệu, ngày tháng, trích dẫn do AI đưa ra cần được kiểm chứng.', a: true, e: 'Đây là chỗ AI hay sai nhất.' },
  { q: 'AI có thể thiên vị một nhóm người nếu dữ liệu huấn luyện bị lệch.', a: true, e: 'Thiên vị của AI.' },
  { q: 'Nhập toàn bộ đề vào AI, chép câu trả lời rồi nộp là dùng AI để học.', a: false, e: 'Đó là AI học thay mình, là gian lận.' },
  { q: 'Nhờ AI gợi ý dàn ý rồi tự viết bài là cách dùng có thể chấp nhận, cần khai báo khi được yêu cầu.', a: true, e: 'Mức được phép có khai báo.' },
  { q: 'Đổi vài từ trong bài AI viết là biến nó thành bài của mình.', a: false, e: 'Vẫn là sản phẩm của AI.' },
  { q: 'Khai báo sử dụng AI gồm 5 mục, trong đó có đóng góp của em.', a: true, e: 'Công cụ, mục đích, phần AI hỗ trợ, cách kiểm chứng, đóng góp của em.' },
  { q: 'Ảnh bạn cùng lớp có thể tải lên công cụ AI để chỉnh sửa mà không cần hỏi.', a: false, e: 'Cần sự đồng ý của bạn.' },
  { q: 'Họ tên, ảnh khuôn mặt, số điện thoại là dữ liệu cá nhân.', a: true, e: 'Thông tin giúp nhận ra một người.' },
  { q: 'Em có quyền rút lại sự đồng ý cho ứng dụng xử lí dữ liệu của mình.', a: true, e: 'Theo Luật Bảo vệ dữ liệu cá nhân.' },
  { q: 'Deepfake là hình ảnh, video, giọng nói giả mạo người thật do AI tạo ra.', a: true, e: 'Nội dung giả mạo.' },
  { q: 'Chỉ người tạo deepfake mới phải chịu trách nhiệm, người chia sẻ thì không.', a: false, e: 'Người chia sẻ cũng góp phần gây hại.' },
  { q: 'Gặp video đáng ngờ, nên chia sẻ ngay để mọi người cùng biết.', a: false, e: 'Không chia sẻ trước khi kiểm chứng.' },
  { q: 'Môi không khớp lời nói có thể là dấu hiệu video bị ghép mặt.', a: true, e: 'Dấu hiệu gợi ý, vẫn cần kiểm chứng nguồn.' },
  { q: 'Ảnh tải trên mạng thì ai cũng được dùng tự do.', a: false, e: 'Ảnh có tác giả, có bản quyền.' },
  { q: 'Dùng ảnh do AI tạo trong slide nên ghi rõ “ảnh tạo bằng AI”.', a: true, e: 'Minh bạch phần AI tạo ra.' },
  { q: 'Người đăng tải chịu trách nhiệm về nội dung mình đăng, kể cả phần AI tạo.', a: true, e: 'Điều PHẢI thứ 5.' },
  { q: '“5 KHÔNG” có điều: không tin tuyệt đối vào câu trả lời của AI.', a: true, e: 'Điều KHÔNG thứ 5.' },
  { q: '“5 PHẢI” có điều: phải nhập đủ thông tin cá nhân để AI trả lời chính xác.', a: false, e: 'Ngược lại: không nhập dữ liệu cá nhân.' },
  { q: 'Phải xác định rõ mục đích trước khi sử dụng AI.', a: true, e: 'Điều PHẢI thứ 1.' },
  { q: 'Luật Trí tuệ nhân tạo của Việt Nam có số hiệu 134/2025/QH15.', a: true, e: 'Hiệu lực từ 01/3/2026.' }
],

/* ---------- PHÁP LUẬT ---------- */
lawHead: { title: 'Pháp luật về AI, dữ liệu và an toàn thông tin', sub: 'Thẻ tóm tắt các văn bản mới và đề luyện tập (trắc nghiệm nhiều lựa chọn + đúng – sai) có chấm điểm.' },
lawCards: [
  { no: '134/2025/QH15', n: 'Luật Trí tuệ nhân tạo', eff: '01/3/2026', c: '#7c3aed', pts: ['Luật chuyên biệt đầu tiên của Việt Nam về nghiên cứu, phát triển, cung cấp và sử dụng AI; lấy con người làm trung tâm.', 'Quản lý hệ thống AI theo 3 mức rủi ro: cao, trung bình, thấp.', 'Nội dung AI tạo hoặc chỉnh sửa mô phỏng ngoại hình, giọng nói người thật hoặc tái hiện sự kiện thực tế phải gắn nhãn dễ nhận biết.'] },
  { no: '60/2024/QH15', n: 'Luật Dữ liệu', eff: '01/7/2025', c: '#0ea5e9', pts: ['Quy định về dữ liệu số; xây dựng, phát triển, bảo vệ, quản trị, xử lí, sử dụng dữ liệu.', 'Dữ liệu số là dữ liệu về sự vật, hiện tượng, sự kiện ở dạng âm thanh, hình ảnh, chữ số, chữ viết, ký hiệu…; ảnh, giọng nói, bài viết của em trên mạng đều là dữ liệu số.'] },
  { no: '91/2025/QH15', n: 'Luật Bảo vệ dữ liệu cá nhân', eff: '01/01/2026', c: '#16a34a', pts: ['Chủ thể dữ liệu có quyền: được biết; đồng ý, không đồng ý, rút lại đồng ý; xem, chỉnh sửa; yêu cầu xoá; khiếu nại, tố cáo, khởi kiện, yêu cầu bồi thường.', 'Nghiêm cấm mua bán dữ liệu cá nhân dưới mọi hình thức.', 'Mức phạt tiền tối đa với các vi phạm khác trong lĩnh vực bảo vệ dữ liệu cá nhân là 3 tỷ đồng.'] },
  { no: '116/2025/QH15', n: 'Luật An ninh mạng', eff: '01/7/2026', c: '#2563eb', pts: ['Thay thế Luật An ninh mạng 2018 và Luật An toàn thông tin mạng 2015.', 'Nghiêm cấm dùng AI, công nghệ mới để giả mạo video, hình ảnh, giọng nói của người khác trái pháp luật.'] },
  { no: '330/2026/NĐ-CP', n: 'Nghị định xử phạt VPHC về an ninh mạng và bảo vệ dữ liệu cá nhân', eff: '19/8/2026', c: '#f97316', pts: ['Làm ra, phát tán thông tin sai sự thật, chưa kiểm chứng ảnh hưởng quyền, lợi ích hợp pháp: phạt 10 – 20 triệu đồng (cá nhân); tổ chức gấp đôi.', 'Biện pháp khắc phục: buộc gỡ bỏ, cải chính thông tin sai sự thật.'] },
  { no: '2422/QĐ-BGDĐT', n: 'Khung nội dung giáo dục AI cho học sinh phổ thông', eff: '18/8/2026', c: '#db2777', pts: ['4 mạch: Tư duy lấy con người làm trung tâm; Đạo đức AI; Các kĩ thuật và ứng dụng AI; Thiết kế hệ thống AI.', 'Là căn cứ để nhà trường xây dựng chương trình giáo dục AI cho từng khối lớp.'] }
],
lawMCQ: [
  { q: 'Luật Trí tuệ nhân tạo của Việt Nam là luật số mấy?', o: ['116/2025/QH15', '134/2025/QH15', '91/2025/QH15', '148/2025/QH15'], a: 1 },
  { q: 'Luật Trí tuệ nhân tạo có hiệu lực thi hành từ ngày nào?', o: ['01/01/2026', '01/3/2026', '01/7/2026', '01/9/2026'], a: 1 },
  { q: 'Theo Luật Trí tuệ nhân tạo, nội dung nào phải được gắn nhãn dễ nhận biết?', o: ['Mọi văn bản soạn trên máy tính', 'Nội dung AI tạo hoặc chỉnh sửa mô phỏng ngoại hình, giọng nói người thật hoặc tái hiện sự kiện thực tế', 'Ảnh chụp phong cảnh bằng điện thoại', 'Tin nhắn riêng giữa hai người'], a: 1 },
  { q: 'Luật An ninh mạng 2025 nghiêm cấm hành vi nào sau đây?', o: ['Dùng AI để học ngoại ngữ', 'Dùng AI giả mạo video, hình ảnh, giọng nói của người khác trái pháp luật', 'Dùng AI để dịch tài liệu', 'Dùng AI để vẽ tranh phong cảnh'], a: 1 },
  { q: 'Theo Luật Bảo vệ dữ liệu cá nhân 2025, hành vi nào bị nghiêm cấm?', o: ['Yêu cầu xoá dữ liệu của mình', 'Rút lại sự đồng ý xử lý dữ liệu', 'Mua bán dữ liệu cá nhân', 'Xem dữ liệu cá nhân của mình'], a: 2 },
  { q: 'Theo Nghị định 330/2026/NĐ-CP, cá nhân làm ra, phát tán thông tin sai sự thật, chưa được kiểm chứng làm ảnh hưởng quyền, lợi ích hợp pháp của người khác có thể bị phạt:', o: ['1 – 2 triệu đồng', '5 – 10 triệu đồng', '10 – 20 triệu đồng', '50 – 70 triệu đồng'], a: 2 },
  { q: 'Khung nội dung giáo dục AI cho học sinh phổ thông được ban hành kèm theo văn bản nào?', o: ['Quyết định 2422/QĐ-BGDĐT', 'Nghị định 330/2026/NĐ-CP', 'Luật số 134/2025/QH15', 'Thông tư 02/2025/TT-BGDĐT'], a: 0 },
  { q: 'Mạch nào KHÔNG thuộc Khung nội dung giáo dục AI cho học sinh phổ thông?', o: ['Tư duy lấy con người làm trung tâm', 'Đạo đức AI', 'Thiết kế hệ thống AI', 'Kinh doanh sản phẩm AI'], a: 3 },
  { q: 'Luật Dữ liệu số 60/2024/QH15 có hiệu lực từ ngày nào?', o: ['01/01/2025', '01/7/2025', '01/01/2026', '01/3/2026'], a: 1 },
  { q: 'Quyền nào KHÔNG thuộc quyền của chủ thể dữ liệu cá nhân theo Luật Bảo vệ dữ liệu cá nhân 2025?', o: ['Được biết về hoạt động xử lí dữ liệu của mình', 'Rút lại sự đồng ý', 'Yêu cầu xoá dữ liệu của mình', 'Xem dữ liệu cá nhân của người khác'], a: 3 },
  { q: 'Câu lệnh 5 thành phần gồm:', o: ['Vai trò – nhiệm vụ – bối cảnh – định dạng – giới hạn', 'Họ tên – lớp – trường – điểm số – ảnh', 'Câu hỏi – đáp án – điểm – thời gian – nhận xét', 'Tiêu đề – mở bài – thân bài – kết bài – tài liệu'], a: 0 },
  { q: 'Khi AI đưa ra một trích dẫn nghiên cứu, em nên làm gì?', o: ['Dùng ngay', 'Mở nguồn gốc để kiểm tra; không tìm thấy thì không dùng', 'Đổi tên tác giả cho chắc', 'Hỏi lại AI một lần là đủ'], a: 1 },
  { q: 'Đầu số tiếp nhận phản ánh cuộc gọi, tin nhắn có dấu hiệu lừa đảo là:', o: ['111', '115', '156 hoặc 5656', '1900'], a: 2 }
],
lawTF: [
  { s: 'Bạn Minh dùng ứng dụng AI ghép mặt một bạn cùng lớp vào clip hài rồi đăng lên mạng xã hội.',
    i: [
      ['Hình ảnh khuôn mặt của bạn là thông tin giúp nhận diện bạn đó, cần được bạn đồng ý.', true],
      ['Vì chỉ để vui nên Minh không phải chịu trách nhiệm gì.', false],
      ['Dùng AI giả mạo hình ảnh người khác trái pháp luật là hành vi bị Luật An ninh mạng 2025 nghiêm cấm.', true],
      ['Người xem chia sẻ lại clip cũng có thể góp phần gây tổn hại cho bạn trong clip.', true]
    ] },
  { s: 'Bạn Lan dùng AI hỗ trợ làm bài thuyết trình môn Lịch sử.',
    i: [
      ['Lan nên kiểm tra lại các mốc thời gian, trích dẫn AI đưa ra.', true],
      ['Lan có thể nộp nguyên văn bài AI viết mà không cần ghi chú gì.', false],
      ['Lan không nên nhập họ tên, số định danh của mình vào chatbot.', true],
      ['Ảnh AI mô phỏng một sự kiện lịch sử như ảnh chụp thật nên được ghi rõ là ảnh tạo bằng AI.', true]
    ] }
],

/* ---------- KHUNG CHƯƠNG TRÌNH (chế độ báo cáo viên) ---------- */
agenda: [
  { m: 5, t: 'Khởi động: “AI đang ở đâu quanh chúng ta?”', who: 'MC (Đoàn Thanh niên), học sinh toàn sân', go: 'thuchanh-aihaykhong' },
  { m: 10, t: 'AI là công cụ – con người chịu trách nhiệm', who: 'Diễn giả Trường Đại học FPT · hỏi đáp toàn sân', go: 'baihoc-1' },
  { m: 15, t: 'AI có thể sai – kiểm chứng trước khi tin', who: 'Diễn giả · học sinh chọn Tin / Không tin / Cần kiểm chứng', go: 'thuchanh-tinkiem',
    sub: [ { m: 8, t: 'Minh hoạ 2–3 câu trả lời AI sai, thiếu căn cứ', go: 'thuchanh-phanbien' }, { m: 7, t: 'Kiểm chứng nguồn trích dẫn (tình huống 2)', go: 'thuchanh-trichdan' } ] },
  { m: 15, t: 'Trung thực học thuật trong thời đại AI', who: 'Diễn giả · tình huống 1', go: 'baihoc-3',
    sub: [ { m: 8, t: 'Tình huống: giao toàn bộ bài tập cho AI rồi nộp', go: 'thuchanh-hotro' }, { m: 7, t: 'Ba mức sử dụng AI, khai báo minh bạch', go: 'thuchanh-thangruiro' } ] },
  { m: 10, t: 'Dữ liệu cá nhân và quyền riêng tư', who: 'Diễn giả · tình huống 3', go: 'thuchanh-dulieu' },
  { m: 10, t: 'Deepfake – tin giả – nội dung do AI tạo ra', who: 'Diễn giả, Tổ Tin học (video minh hoạ) · tình huống 4', go: 'thuchanh-soianh' },
  { m: 10, t: 'Bản quyền và trách nhiệm khi tạo nội dung bằng AI', who: 'Diễn giả · tình huống 5', go: 'thuchanh-banquyen' },
  { m: 10, t: 'Bộ quy tắc “5 KHÔNG – 5 PHẢI”', who: 'Toàn trường trả lời nhanh; đại diện học sinh đọc quy tắc', go: 'thuchanh-rungchuong' },
  { m: 5, t: 'Tổng kết – Cam kết', who: 'Đại diện 3 khối cùng thực hiện thông điệp, cam kết', go: 'chungnhan' }
],

/* ---------- GIẤY CHỨNG NHẬN ---------- */
certificate: {
  org: 'TRƯỜNG THPT NGUYỄN CHÍ THANH · CHUYÊN ĐỀ GIÁO DỤC AI',
  title: 'GIẤY XÁC NHẬN',
  sub: 'Hoàn thành chuyên đề “Đạo đức AI – Sử dụng AI an toàn, trung thực và có trách nhiệm”',
  topic: 'AI hỗ trợ – Con người quyết định – Con người kiểm chứng – Con người chịu trách nhiệm',
  footnote: 'Phối hợp cùng Trường Đại học FPT · Năm học 2026 – 2027',
  signTitle: 'BAN TỔ CHỨC',
  signName: '',
  minLessons: 6,
  minPrac: 8,
  pledges: [
    'Em không nhập dữ liệu cá nhân, bí mật của mình hoặc người khác vào AI.',
    'Em dùng AI để học, không để AI học thay mình; không gian lận học tập.',
    'Em kiểm chứng thông tin trước khi tin, trước khi dùng, trước khi chia sẻ.',
    'Em không tạo, không phát tán nội dung giả mạo, xúc phạm, gây hại.',
    'Em tôn trọng bản quyền và minh bạch việc sử dụng AI khi thầy cô yêu cầu.',
    'Em chịu trách nhiệm về sản phẩm em nộp, đăng tải hoặc chia sẻ.'
  ]
},
};
