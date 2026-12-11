// Lớp giao diện của trang chạy thử: chữ trên trang, bài mẫu và câu báo lỗi cho 13 tiếng.
// Mỗi tiếng ra thuần tiếng đó: từ khóa lấy từ gói, tên hàm, tên biến, chú thích và chữ trên trang
// lấy từ các bảng dưới đây. Không tiếng nào là bản gốc; bảng nào cũng đủ khóa như nhau
// (chay-tat-ca.js kiểm). Người bản xứ thấy chữ nào chưa tự nhiên thì sửa thẳng trong bảng.
const { từCủa } = require("./ghep.js");

// [mã, tên tự gọi, hướng chữ]
const TIẾNG = [["en", "English", "ltr"], ["vi", "Tiếng Việt", "ltr"], ["zh", "中文", "ltr"], ["ar", "العربية", "rtl"],
  ["hi", "हिन्दी", "ltr"], ["ru", "Русский", "ltr"], ["ja", "日本語", "ltr"], ["ko", "한국어", "ltr"],
  ["id", "Bahasa Indonesia", "ltr"], ["pt", "Português (Brasil)", "ltr"], ["fr", "Français", "ltr"],
  ["de", "Deutsch", "ltr"], ["es", "Español", "ltr"]];

// Từ khóa trong bài mẫu gọi theo nghĩa [loại, mã]; chữ thật lấy từ gói của tiếng đang chọn.
// Tên trong ⟨ ⟩ ở đây chỉ là nhãn để tra, không phải bản gốc.
const KHÓA = { hàm: [0, 1], biến: [0, 2], nếu: [1, [4, 127]], không_thì: [1, 5], trả_về: [1, 15], khi: [2, 1],
  lấy: [1, 32], lớn_hơn: [1, 74], hết: [1, 11] };

// Bài mẫu: ⟨khóa⟩ là từ khóa, ⟨tên⟩ là tên hàm hay biến (bảng TÊN), ⟨comment⟩ là chú thích (bảng GIAO)
const MẪU = [
  { tên: "s1", chạy: ["fib", [10]], mã:
`⟨hàm⟩ ⟨fac⟩(⟨num⟩) {
  ⟨biến⟩ ⟨result⟩ = 1
  ⟨khi⟩ (⟨num⟩ > 1) {
    ⟨result⟩ = ⟨result⟩ * ⟨num⟩
    ⟨num⟩ = ⟨num⟩ - 1
  }
  ⟨trả_về⟩ ⟨result⟩
}

⟨hàm⟩ ⟨fib⟩(⟨num⟩) {
  ⟨biến⟩ ⟨prev⟩ = 0
  ⟨biến⟩ ⟨cur⟩ = 1
  ⟨biến⟩ ⟨step⟩ = 0
  ⟨khi⟩ (⟨step⟩ < ⟨num⟩) {
    ⟨biến⟩ ⟨sum⟩ = ⟨prev⟩ + ⟨cur⟩
    ⟨prev⟩ = ⟨cur⟩
    ⟨cur⟩ = ⟨sum⟩
    ⟨step⟩ = ⟨step⟩ + 1
  }
  ⟨trả_về⟩ ⟨prev⟩
}` },
  { tên: "s2", chạy: ["classify", [-7]], mã:
`⟨hàm⟩ ⟨classify⟩(⟨val⟩) {
  ⟨nếu⟩ (⟨val⟩ < 0) { ⟨trả_về⟩ -1 }
  ⟨không_thì⟩ ⟨nếu⟩ (⟨val⟩ == 0) { ⟨trả_về⟩ 0 }
  ⟨không_thì⟩ { ⟨trả_về⟩ 1 }
}

⟨hàm⟩ ⟨max⟩(⟨first⟩, ⟨second⟩) {
  ⟨trả_về⟩ ⟨nếu⟩ (⟨first⟩ > ⟨second⟩) { ⟨first⟩ } ⟨không_thì⟩ { ⟨second⟩ }
}` },
  { tên: "s3", chạy: ["gcd", [84, 36]], mã:
`⟨hàm⟩ ⟨gcd⟩(⟨first⟩, ⟨second⟩) {
  ⟨khi⟩ (⟨second⟩ != 0) {
    ⟨biến⟩ ⟨rem⟩ = ⟨first⟩ % ⟨second⟩
    ⟨first⟩ = ⟨second⟩
    ⟨second⟩ = ⟨rem⟩
  }
  ⟨trả_về⟩ ⟨first⟩
}` },
  { tên: "s4", chạy: ["fibRec", [20]], mã:
`⟨hàm⟩ ⟨fibRec⟩(⟨num⟩) {
  ⟨nếu⟩ (⟨num⟩ < 2) { ⟨trả_về⟩ ⟨num⟩ }
  ⟨trả_về⟩ ⟨fibRec⟩(⟨num⟩ - 1) + ⟨fibRec⟩(⟨num⟩ - 2)
}` },
  { tên: "s5", chạy: ["max", [7, 3]], mã:
`# ⟨comment⟩
⟨hàm⟩ ⟨max⟩ 2
⟨lấy⟩ 0
⟨lấy⟩ 1
⟨lớn_hơn⟩
⟨nếu⟩
  ⟨lấy⟩ 0
⟨không_thì⟩
  ⟨lấy⟩ 1
⟨hết⟩
⟨hết⟩` },
];

// Tên hàm và tên biến của bài mẫu, mỗi tiếng một bộ. Tên không trùng từ nào trong gói cùng tiếng.
const KHÓA_TÊN = ["fac", "num", "result", "fib", "prev", "cur", "step", "sum", "classify", "val", "max", "first", "second", "gcd", "rem", "fibRec"];
const TÊN = {
  en: ["factorial", "number", "result", "fibonacci", "previous", "current", "count", "sum", "classify", "value", "maximum", "first", "second", "gcd", "remainder", "fibonacciRecursive"],
  vi: ["giaiThừa", "số", "kếtQuả", "fibonacci", "trước", "sau", "đếm", "tổng", "phânLoại", "giáTrị", "lớnNhất", "thứNhất", "thứHai", "ướcChung", "phầnDư", "fibonacciĐệQuy"],
  zh: ["阶乘", "数", "结果", "斐波那契", "前项", "本项", "计数", "和", "分类", "值", "最大值", "第一", "第二", "最大公约数", "余数", "递归斐波那契"],
  ar: ["مضروب", "عدد", "ناتج", "فيبوناتشي", "سابق", "حالي", "عداد", "مجموع", "تصنيف", "قيمة", "الأعظم", "أول", "ثان", "القاسم_المشترك", "متبقي", "فيبوناتشي_عودي"],
  hi: ["क्रमगुणित", "संख्या", "परिणाम", "फिबोनाची", "पिछला", "वर्तमान", "गिनती", "योग", "वर्गीकरण", "मान", "अधिकतम", "पहला", "दूसरा", "महत्तम_समापवर्तक", "बचा", "पुनरावर्ती_फिबोनाची"],
  ru: ["факториал", "величина", "результат", "фибоначчи", "предыдущее", "текущее", "счётчик", "сумма", "классификация", "значение", "максимум", "первое", "второе", "нод", "остаток_деления", "фибоначчи_рекурсивно"],
  ja: ["階乗", "入力", "結果", "フィボナッチ", "前", "今", "回数", "和", "分類", "値", "最大", "一つ目", "二つ目", "最大公約数", "剰余", "再帰フィボナッチ"],
  ko: ["팩토리얼", "수", "결과", "피보나치", "이전", "현재", "횟수", "합", "분류", "값", "최댓값", "첫째", "둘째", "최대공약수", "남은값", "재귀피보나치"],
  id: ["faktorial", "bilangan", "hasil", "fibonacci", "sebelum", "sekarang", "hitungan", "jumlah", "klasifikasi", "nilai", "terbesar", "pertama", "kedua", "fpb", "sisaBagi", "fibonacciRekursif"],
  pt: ["fatorial", "número", "resultado", "fibonacci", "anterior", "atual", "contador", "soma", "classificar", "valor", "máximo", "primeiro", "segundo", "mdc", "restoDivisão", "fibonacciRecursivo"],
  fr: ["factorielle", "entier", "résultat", "fibonacci", "précédent", "courant", "compteur", "somme", "classer", "valeur", "maximum", "premier", "second", "pgcd", "resteDivision", "fibonacciRécursif"],
  de: ["fakultät", "eingabe", "ergebnis", "fibonacci", "vorher", "aktuell", "zähler", "summe", "einordnen", "wert", "maximum", "erste", "zweite", "ggt", "divisionsrest", "fibonacciRekursiv"],
  es: ["factorial", "entero", "resultado", "fibonacci", "anterior", "actual", "contador", "suma", "clasificar", "valor", "máximo", "primero", "segundo", "mcd", "restoDivisión", "fibonacciRecursivo"],
};

// Chữ trên trang. {x} là chỗ điền số hay tên.
const GIAO = {
en: { title: "Neutral Language", intro: "The core is WebAssembly machine code; every language is only a display layer, and all are equal. Write in any language and you get the same bytes. Pick a language, edit the program, press Run.", pick: "Choose a language", program: "Program", sample: "Sample", codeLabel: "Program code",
  note: "With braces { } it is a sentence (layer 1); without them, word instructions (layer 3), one per line. Samples switch fully with the language; in code you write yourself, only the keywords change and your names stay.",
  run: "Run", fn: "Function", runBtn: "Run", result: "result", layer3: "Layer 3 instructions", readIn: "Read in", onlyOps: "Opcode numbers only (@)",
  machine: "Machine code", machineN: "Machine code (bytes: {n})", copy: "Copy", copied: "Copied", copyFail: "Could not copy",
  lg1: "header", lg2: "types", lg3: "function list", lg4: "exported names", lg5: "function bodies",
  pasteSum: "Paste machine code to read it back", or: "or", pasteBtn: "Read back into the program box",
  valid: "Valid. Bytes: {b}, functions: {f}.", error: "Error", runErr: "Runtime error", timeout: "Over 2 seconds", timeoutNote: "the loop may never stop", arg: "argument {n}", readOk: "Read {n} bytes.",
  notWasm: "This is not a valid WebAssembly module", badBytes: "The generated bytes are not valid", colon: ": ",
  footer: "A draft for learning, not a replacement for any language. It stands on the shoulders of WebAssembly, Unicode and the people who brought programming to their mother tongues: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Some words may not sound natural yet; every suggestion is welcome. MIT license.",
  s1: "Factorial and Fibonacci", s3: "Greatest common divisor", s4: "A function that calls itself", s5: "Layer 3 written by hand", comment: "one instruction per line, # starts a comment", line: "Line {n}" },
vi: { title: "Ngôn ngữ trung lập", intro: "Lõi là mã máy WebAssembly; mỗi tiếng chỉ là lớp hiển thị, ngang hàng nhau. Viết bằng tiếng nào cũng ra cùng một dãy byte. Chọn tiếng, sửa chương trình, bấm Chạy.", pick: "Chọn tiếng", program: "Chương trình", sample: "Bài mẫu", codeLabel: "Mã chương trình",
  note: "Có ngoặc { } là câu (tầng 1); không có là lệnh chữ (tầng 3), mỗi dòng một lệnh. Bài mẫu đổi trọn theo tiếng; mã bạn tự viết thì chỉ từ khóa đổi, tên bạn đặt giữ nguyên.",
  run: "Chạy", fn: "Hàm", runBtn: "Chạy", result: "kết quả", layer3: "Lệnh tầng 3", readIn: "Đọc bằng", onlyOps: "Chỉ số lệnh (@)",
  machine: "Mã máy", machineN: "Mã máy: {n} byte", copy: "Chép", copied: "Đã chép", copyFail: "Không chép được",
  lg1: "mở đầu", lg2: "kiểu", lg3: "danh sách hàm", lg4: "tên xuất ra", lg5: "thân hàm",
  pasteSum: "Dán mã máy để đọc ngược", or: "hoặc", pasteBtn: "Đọc ngược vào ô chương trình",
  valid: "Hợp lệ: {b} byte, {f} hàm.", error: "Lỗi", runErr: "Lỗi khi chạy", timeout: "Quá 2 giây", timeoutNote: "có thể vòng lặp không bao giờ dừng", arg: "đối {n}", readOk: "Đọc được {n} byte.",
  notWasm: "Đây không phải mô-đun WebAssembly hợp lệ", badBytes: "Dãy byte sinh ra không hợp lệ", colon: ": ",
  footer: "Bản nháp để học, không thay thế ngôn ngữ nào. Đứng trên vai WebAssembly, Unicode và những người đã đưa lập trình về tiếng mẹ đẻ: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Từ ngữ các tiếng còn có thể chưa tự nhiên; mọi góp ý đều quý. Giấy phép MIT.",
  s1: "Giai thừa và Fibonacci", s3: "Ước chung lớn nhất", s4: "Hàm gọi lại chính nó", s5: "Tầng 3 viết tay", comment: "mỗi dòng một lệnh, # là chú thích", line: "Dòng {n}" },
zh: { title: "中立语言", intro: "核心是 WebAssembly 机器码；每种语言都只是显示层，彼此平等。无论用哪种语言写，得到的都是同一串字节。选择语言，修改程序，然后按“运行”。", pick: "选择语言", program: "程序", sample: "示例", codeLabel: "程序代码",
  note: "带花括号 { } 的是语句（第 1 层）；不带的是文字指令（第 3 层），每行一条。示例会随语言整体切换；你自己写的代码只换关键字，你起的名字保持不变。",
  run: "运行", fn: "函数", runBtn: "运行", result: "结果", layer3: "第 3 层指令", readIn: "显示语言", onlyOps: "仅指令编号 (@)",
  machine: "机器码", machineN: "机器码：{n} 字节", copy: "复制", copied: "已复制", copyFail: "无法复制",
  lg1: "文件头", lg2: "类型", lg3: "函数列表", lg4: "导出名", lg5: "函数体",
  pasteSum: "粘贴机器码以反向读取", or: "或", pasteBtn: "反向读入程序框",
  valid: "有效：{b} 字节，{f} 个函数。", error: "错误", runErr: "运行错误", timeout: "超过 2 秒", timeoutNote: "循环可能永远不会停止", arg: "参数 {n}", readOk: "已读取 {n} 字节。",
  notWasm: "这不是有效的 WebAssembly 模块", badBytes: "生成的字节无效", colon: "：",
  footer: "学习用的草稿，不取代任何语言。它站在 WebAssembly、Unicode 以及让编程回到母语的前人肩上：Hedy、Scratch、易语言、文言、قلب、எழில்、Portugol、PSeInt……部分用词可能还不自然，欢迎指正。MIT 许可。",
  s1: "阶乘与斐波那契", s3: "最大公约数", s4: "调用自身的函数", s5: "手写第 3 层", comment: "每行一条指令，# 开头是注释", line: "第 {n} 行" },
ar: { title: "لغة محايدة", intro: "النواة هي شيفرة آلة WebAssembly؛ وكل لغة مجرد طبقة عرض، واللغات كلها متساوية. اكتب بأي لغة تحصل على البايتات نفسها. اختر لغة، وعدّل البرنامج، واضغط «شغّل».", pick: "اختر اللغة", program: "البرنامج", sample: "مثال", codeLabel: "شيفرة البرنامج",
  note: "ما كان بين الأقواس { } فهو جمل (الطبقة 1)؛ وما سواه تعليمات كلامية (الطبقة 3)، تعليمة في كل سطر. تتبدل الأمثلة كاملة مع اللغة؛ أما الشيفرة التي تكتبها بنفسك فتتبدل كلماتها المفتاحية فقط وتبقى الأسماء التي اخترتها.",
  run: "التشغيل", fn: "الدالة", runBtn: "شغّل", result: "النتيجة", layer3: "تعليمات الطبقة 3", readIn: "اقرأ بلغة", onlyOps: "أرقام التعليمات فقط (@)",
  machine: "شيفرة الآلة", machineN: "شيفرة الآلة (عدد البايتات: {n})", copy: "انسخ", copied: "نُسخ", copyFail: "تعذّر النسخ",
  lg1: "الترويسة", lg2: "الأنواع", lg3: "قائمة الدوال", lg4: "الأسماء المُصدَّرة", lg5: "أجسام الدوال",
  pasteSum: "الصق شيفرة آلة لقراءتها عكسيًا", or: "أو", pasteBtn: "اقرأها عكسيًا في خانة البرنامج",
  valid: "صالح. البايتات: {b}، الدوال: {f}.", error: "خطأ", runErr: "خطأ أثناء التشغيل", timeout: "تجاوز ثانيتين", timeoutNote: "ربما لا تتوقف الحلقة أبدًا", arg: "الوسيط {n}", readOk: "قُرئ {n} بايت.",
  notWasm: "هذه ليست وحدة WebAssembly صالحة", badBytes: "البايتات الناتجة غير صالحة", colon: ": ",
  footer: "مسودة للتعلّم، لا تحل محل أي لغة. تقف على أكتاف WebAssembly وUnicode ومن أعادوا البرمجة إلى اللغات الأم: Hedy وScratch و易语言 و文言 وقلب وஎழில் وPortugol وPSeInt... قد لا تبدو بعض الكلمات طبيعية بعد، وكل اقتراح مرحَّب به. رخصة MIT.",
  s1: "المضروب وفيبوناتشي", s3: "القاسم المشترك الأكبر", s4: "دالة تستدعي نفسها", s5: "الطبقة 3 مكتوبة يدويًا", comment: "تعليمة في كل سطر، و# تبدأ تعليقًا", line: "السطر {n}" },
hi: { title: "तटस्थ भाषा", intro: "मूल में WebAssembly मशीन कोड है; हर भाषा केवल दिखाने की परत है, और सभी बराबर हैं। किसी भी भाषा में लिखें, बाइट वही बनते हैं। भाषा चुनें, प्रोग्राम बदलें, \"चलाओ\" दबाएँ।", pick: "भाषा चुनें", program: "प्रोग्राम", sample: "उदाहरण", codeLabel: "प्रोग्राम कोड",
  note: "कोष्ठक { } वाला भाग वाक्य है (परत 1); बिना कोष्ठक के शब्द-निर्देश हैं (परत 3), हर पंक्ति में एक। उदाहरण भाषा के साथ पूरा बदल जाता है; आपके अपने लिखे कोड में केवल मुख्य शब्द बदलते हैं, आपके रखे नाम वही रहते हैं।",
  run: "चलाना", fn: "फलन", runBtn: "चलाओ", result: "परिणाम", layer3: "परत 3 के निर्देश", readIn: "इस भाषा में पढ़ें", onlyOps: "केवल निर्देश संख्या (@)",
  machine: "मशीन कोड", machineN: "मशीन कोड: {n} बाइट", copy: "कॉपी करें", copied: "कॉपी हो गया", copyFail: "कॉपी नहीं हो सका",
  lg1: "शीर्ष", lg2: "प्रकार", lg3: "फलन सूची", lg4: "निर्यात नाम", lg5: "फलन का भीतरी भाग",
  pasteSum: "उल्टा पढ़ने के लिए मशीन कोड चिपकाएँ", or: "या", pasteBtn: "प्रोग्राम वाले खाने में उल्टा पढ़ें",
  valid: "मान्य: {b} बाइट, {f} फलन।", error: "त्रुटि", runErr: "चलाते समय त्रुटि", timeout: "2 सेकंड से अधिक", timeoutNote: "शायद लूप कभी नहीं रुकता", arg: "तर्क {n}", readOk: "{n} बाइट पढ़े गए।",
  notWasm: "यह मान्य WebAssembly मॉड्यूल नहीं है", badBytes: "बने हुए बाइट मान्य नहीं हैं", colon: ": ",
  footer: "सीखने के लिए एक मसौदा, किसी भाषा का विकल्प नहीं। यह WebAssembly, Unicode और उन लोगों के कंधों पर खड़ा है जिन्होंने प्रोग्रामिंग को मातृभाषा तक पहुँचाया: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... कुछ शब्द अभी स्वाभाविक न लगें; हर सुझाव का स्वागत है। MIT लाइसेंस।",
  s1: "क्रमगुणित और फिबोनाची", s3: "महत्तम समापवर्तक", s4: "स्वयं को बुलाने वाला फलन", s5: "हाथ से लिखी परत 3", comment: "हर पंक्ति में एक निर्देश, # से टिप्पणी शुरू होती है", line: "पंक्ति {n}" },
ru: { title: "Нейтральный язык", intro: "Ядро: машинный код WebAssembly; каждый язык лишь слой отображения, и все языки равны. На каком языке ни пиши, получаются одни и те же байты. Выберите язык, измените программу, нажмите «Запустить».", pick: "Выберите язык", program: "Программа", sample: "Пример", codeLabel: "Код программы",
  note: "С фигурными скобками { } это предложения (уровень 1); без них словесные команды (уровень 3), по одной в строке. Примеры меняются целиком вместе с языком; в вашем собственном коде меняются только ключевые слова, ваши имена остаются.",
  run: "Запуск", fn: "Функция", runBtn: "Запустить", result: "результат", layer3: "Команды уровня 3", readIn: "Читать на", onlyOps: "Только номера команд (@)",
  machine: "Машинный код", machineN: "Машинный код (байт: {n})", copy: "Копировать", copied: "Скопировано", copyFail: "Не удалось скопировать",
  lg1: "заголовок", lg2: "типы", lg3: "список функций", lg4: "экспортируемые имена", lg5: "тела функций",
  pasteSum: "Вставьте машинный код, чтобы прочитать его обратно", or: "или", pasteBtn: "Прочитать обратно в поле программы",
  valid: "Верно. Байт: {b}, функций: {f}.", error: "Ошибка", runErr: "Ошибка при запуске", timeout: "Больше 2 секунд", timeoutNote: "возможно, цикл никогда не остановится", arg: "аргумент {n}", readOk: "Прочитано байт: {n}.",
  notWasm: "Это не корректный модуль WebAssembly", badBytes: "Полученные байты некорректны", colon: ": ",
  footer: "Черновик для учёбы, а не замена какому-либо языку. Он стоит на плечах WebAssembly, Unicode и тех, кто привёл программирование в родные языки: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Некоторые слова могут пока звучать неестественно; любые предложения приветствуются. Лицензия MIT.",
  s1: "Факториал и Фибоначчи", s3: "Наибольший общий делитель", s4: "Функция, вызывающая себя", s5: "Уровень 3 вручную", comment: "по одной команде в строке, # начинает комментарий", line: "Строка {n}" },
ja: { title: "中立言語", intro: "核は WebAssembly の機械語です。どの言語も表示の層にすぎず、すべて対等です。どの言語で書いても同じバイト列になります。言語を選び、プログラムを直して「実行」を押してください。", pick: "言語を選ぶ", program: "プログラム", sample: "サンプル", codeLabel: "プログラムのコード",
  note: "波かっこ { } があれば文（第 1 層）、なければ語の命令（第 3 層）で、1 行に 1 命令です。サンプルは言語ごと丸ごと切り替わります。自分で書いたコードはキーワードだけが変わり、付けた名前はそのままです。",
  run: "実行", fn: "関数", runBtn: "実行", result: "結果", layer3: "第 3 層の命令", readIn: "表示する言語", onlyOps: "命令番号のみ (@)",
  machine: "機械語", machineN: "機械語: {n} バイト", copy: "コピー", copied: "コピーしました", copyFail: "コピーできません",
  lg1: "ヘッダー", lg2: "型", lg3: "関数一覧", lg4: "公開名", lg5: "関数本体",
  pasteSum: "機械語を貼り付けて逆に読む", or: "または", pasteBtn: "プログラム欄に逆に読み込む",
  valid: "有効: {b} バイト、関数 {f} 個。", error: "エラー", runErr: "実行時エラー", timeout: "2 秒を超えました", timeoutNote: "ループが止まらないのかもしれません", arg: "引数 {n}", readOk: "{n} バイト読み込みました。",
  notWasm: "有効な WebAssembly モジュールではありません", badBytes: "生成されたバイト列が無効です", colon: ": ",
  footer: "学習用の下書きで、どの言語の代わりでもありません。WebAssembly、Unicode、そしてプログラミングを母語に近づけた先人たちの肩の上に立っています: Hedy、Scratch、易语言、文言、قلب、எழில்、Portugol、PSeInt…… 言葉がまだ不自然なところもあるかもしれません。ご意見を歓迎します。MIT ライセンス。",
  s1: "階乗とフィボナッチ", s3: "最大公約数", s4: "自分を呼ぶ関数", s5: "手書きの第 3 層", comment: "1 行に 1 命令、# からはコメント", line: "{n} 行目" },
ko: { title: "중립 언어", intro: "핵심은 WebAssembly 기계어입니다. 모든 언어는 보여 주는 층일 뿐이며 서로 동등합니다. 어떤 언어로 써도 같은 바이트가 나옵니다. 언어를 고르고, 프로그램을 고친 뒤 \"실행\"을 누르세요.", pick: "언어 선택", program: "프로그램", sample: "예제", codeLabel: "프로그램 코드",
  note: "중괄호 { }가 있으면 문장(1층), 없으면 낱말 명령(3층)이며 한 줄에 하나씩입니다. 예제는 언어와 함께 통째로 바뀝니다. 직접 쓴 코드는 키워드만 바뀌고, 붙인 이름은 그대로입니다.",
  run: "실행", fn: "함수", runBtn: "실행", result: "결과", layer3: "3층 명령", readIn: "표시 언어", onlyOps: "명령 번호만 (@)",
  machine: "기계어", machineN: "기계어: {n}바이트", copy: "복사", copied: "복사됨", copyFail: "복사할 수 없음",
  lg1: "머리말", lg2: "타입", lg3: "함수 목록", lg4: "내보낸 이름", lg5: "함수 본문",
  pasteSum: "기계어를 붙여 넣어 거꾸로 읽기", or: "또는", pasteBtn: "프로그램 칸으로 거꾸로 읽기",
  valid: "올바름: {b}바이트, 함수 {f}개.", error: "오류", runErr: "실행 중 오류", timeout: "2초 초과", timeoutNote: "반복이 끝나지 않는 것 같습니다", arg: "인자 {n}", readOk: "{n}바이트를 읽었습니다.",
  notWasm: "올바른 WebAssembly 모듈이 아닙니다", badBytes: "만들어진 바이트가 올바르지 않습니다", colon: ": ",
  footer: "배움을 위한 초안이며 어떤 언어도 대신하지 않습니다. WebAssembly, Unicode, 그리고 프로그래밍을 모국어로 가져온 분들의 어깨 위에 서 있습니다: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... 아직 어색한 낱말이 있을 수 있습니다. 모든 제안을 환영합니다. MIT 라이선스.",
  s1: "팩토리얼과 피보나치", s3: "최대공약수", s4: "자기 자신을 부르는 함수", s5: "손으로 쓴 3층", comment: "한 줄에 명령 하나, #부터는 주석", line: "{n}번째 줄" },
id: { title: "Bahasa Netral", intro: "Intinya adalah kode mesin WebAssembly; setiap bahasa hanya lapisan tampilan, dan semuanya setara. Ditulis dalam bahasa apa pun, hasilnya deretan byte yang sama. Pilih bahasa, ubah program, lalu tekan Jalankan.", pick: "Pilih bahasa", program: "Program", sample: "Contoh", codeLabel: "Kode program",
  note: "Dengan kurung kurawal { } berarti kalimat (lapis 1); tanpa itu berarti perintah kata (lapis 3), satu per baris. Contoh berganti sepenuhnya mengikuti bahasa; pada kode yang Anda tulis sendiri, hanya kata kunci yang berganti dan nama buatan Anda tetap.",
  run: "Jalankan", fn: "Fungsi", runBtn: "Jalankan", result: "hasil", layer3: "Perintah lapis 3", readIn: "Baca dalam", onlyOps: "Hanya nomor perintah (@)",
  machine: "Kode mesin", machineN: "Kode mesin: {n} byte", copy: "Salin", copied: "Tersalin", copyFail: "Gagal menyalin",
  lg1: "kepala", lg2: "tipe", lg3: "daftar fungsi", lg4: "nama ekspor", lg5: "isi fungsi",
  pasteSum: "Tempel kode mesin untuk dibaca balik", or: "atau", pasteBtn: "Baca balik ke kotak program",
  valid: "Sah: {b} byte, {f} fungsi.", error: "Galat", runErr: "Galat saat berjalan", timeout: "Lebih dari 2 detik", timeoutNote: "mungkin perulangannya tidak pernah berhenti", arg: "argumen {n}", readOk: "Terbaca {n} byte.",
  notWasm: "Ini bukan modul WebAssembly yang sah", badBytes: "Byte yang dihasilkan tidak sah", colon: ": ",
  footer: "Draf untuk belajar, bukan pengganti bahasa mana pun. Proyek ini berdiri di atas bahu WebAssembly, Unicode, dan mereka yang membawa pemrograman ke bahasa ibu: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Beberapa kata mungkin belum terasa alami; setiap masukan sangat dihargai. Lisensi MIT.",
  s1: "Faktorial dan Fibonacci", s3: "Faktor persekutuan terbesar", s4: "Fungsi yang memanggil dirinya", s5: "Lapis 3 tulisan tangan", comment: "satu perintah per baris, # memulai komentar", line: "Baris {n}" },
pt: { title: "Linguagem Neutra", intro: "O núcleo é o código de máquina WebAssembly; cada idioma é só uma camada de exibição, e todos são iguais. Escreva em qualquer idioma e os bytes saem os mesmos. Escolha um idioma, edite o programa e toque em Executar.", pick: "Escolha o idioma", program: "Programa", sample: "Exemplo", codeLabel: "Código do programa",
  note: "Com chaves { } são frases (camada 1); sem chaves são instruções em palavras (camada 3), uma por linha. Os exemplos mudam por inteiro com o idioma; no código que você mesmo escreve, só as palavras-chave mudam e os nomes que você deu ficam.",
  run: "Execução", fn: "Função", runBtn: "Executar", result: "resultado", layer3: "Instruções da camada 3", readIn: "Ler em", onlyOps: "Só números de instrução (@)",
  machine: "Código de máquina", machineN: "Código de máquina (bytes: {n})", copy: "Copiar", copied: "Copiado", copyFail: "Não foi possível copiar",
  lg1: "cabeçalho", lg2: "tipos", lg3: "lista de funções", lg4: "nomes exportados", lg5: "corpos das funções",
  pasteSum: "Cole código de máquina para ler de volta", or: "ou", pasteBtn: "Ler de volta no campo do programa",
  valid: "Válido. Bytes: {b}, funções: {f}.", error: "Erro", runErr: "Erro ao executar", timeout: "Mais de 2 segundos", timeoutNote: "talvez o laço nunca termine", arg: "argumento {n}", readOk: "{n} bytes lidos.",
  notWasm: "Isto não é um módulo WebAssembly válido", badBytes: "Os bytes gerados não são válidos", colon: ": ",
  footer: "Um rascunho para aprender, que não substitui nenhuma linguagem. Ele se apoia nos ombros do WebAssembly, do Unicode e de quem levou a programação às línguas maternas: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Algumas palavras talvez ainda não soem naturais; toda sugestão é bem-vinda. Licença MIT.",
  s1: "Fatorial e Fibonacci", s3: "Máximo divisor comum", s4: "Função que chama a si mesma", s5: "Camada 3 escrita à mão", comment: "uma instrução por linha, # inicia um comentário", line: "Linha {n}" },
fr: { title: "Langage neutre", intro: "Le cœur est le code machine WebAssembly ; chaque langue n'est qu'une couche d'affichage, et toutes sont égales. Quelle que soit la langue, on obtient les mêmes octets. Choisissez une langue, modifiez le programme, appuyez sur Exécuter.", pick: "Choisir la langue", program: "Programme", sample: "Exemple", codeLabel: "Code du programme",
  note: "Avec des accolades { }, ce sont des phrases (niveau 1) ; sans, des instructions en mots (niveau 3), une par ligne. Les exemples changent entièrement avec la langue ; dans le code que vous écrivez vous-même, seuls les mots-clés changent et vos noms restent.",
  run: "Exécution", fn: "Fonction", runBtn: "Exécuter", result: "résultat", layer3: "Instructions du niveau 3", readIn: "Lire en", onlyOps: "Numéros d'instruction seuls (@)",
  machine: "Code machine", machineN: "Code machine (octets : {n})", copy: "Copier", copied: "Copié", copyFail: "Copie impossible",
  lg1: "en-tête", lg2: "types", lg3: "liste des fonctions", lg4: "noms exportés", lg5: "corps des fonctions",
  pasteSum: "Coller du code machine pour le relire", or: "ou", pasteBtn: "Relire dans la zone du programme",
  valid: "Valide. Octets : {b}, fonctions : {f}.", error: "Erreur", runErr: "Erreur à l'exécution", timeout: "Plus de 2 secondes", timeoutNote: "la boucle ne s'arrête peut-être jamais", arg: "argument {n}", readOk: "{n} octets lus.",
  notWasm: "Ce n'est pas un module WebAssembly valide", badBytes: "Les octets produits ne sont pas valides", colon: " : ",
  footer: "Un brouillon pour apprendre, qui ne remplace aucun langage. Il se tient sur les épaules de WebAssembly, d'Unicode et de celles et ceux qui ont amené la programmation dans les langues maternelles : Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Certains mots ne sonnent peut-être pas encore naturels ; toute suggestion est bienvenue. Licence MIT.",
  s1: "Factorielle et Fibonacci", s3: "Plus grand commun diviseur", s4: "Fonction qui s'appelle elle-même", s5: "Niveau 3 écrit à la main", comment: "une instruction par ligne, # commence un commentaire", line: "Ligne {n}" },
de: { title: "Neutrale Sprache", intro: "Der Kern ist WebAssembly-Maschinencode; jede Sprache ist nur eine Anzeigeschicht, und alle sind gleichrangig. In jeder Sprache entstehen dieselben Bytes. Sprache wählen, Programm ändern, auf Ausführen tippen.", pick: "Sprache wählen", program: "Programm", sample: "Beispiel", codeLabel: "Programmcode",
  note: "Mit geschweiften Klammern { } sind es Sätze (Ebene 1); ohne sie Wortbefehle (Ebene 3), einer pro Zeile. Beispiele wechseln vollständig mit der Sprache; in selbst geschriebenem Code ändern sich nur die Schlüsselwörter, Ihre Namen bleiben.",
  run: "Ausführung", fn: "Funktion", runBtn: "Ausführen", result: "Ergebnis", layer3: "Befehle der Ebene 3", readIn: "Lesen auf", onlyOps: "Nur Befehlsnummern (@)",
  machine: "Maschinencode", machineN: "Maschinencode (Bytes: {n})", copy: "Kopieren", copied: "Kopiert", copyFail: "Kopieren nicht möglich",
  lg1: "Kopf", lg2: "Typen", lg3: "Funktionsliste", lg4: "exportierte Namen", lg5: "Funktionsrümpfe",
  pasteSum: "Maschinencode einfügen und zurücklesen", or: "oder", pasteBtn: "In das Programmfeld zurücklesen",
  valid: "Gültig. Bytes: {b}, Funktionen: {f}.", error: "Fehler", runErr: "Fehler beim Ausführen", timeout: "Über 2 Sekunden", timeoutNote: "vielleicht endet die Schleife nie", arg: "Argument {n}", readOk: "{n} Bytes gelesen.",
  notWasm: "Das ist kein gültiges WebAssembly-Modul", badBytes: "Die erzeugten Bytes sind ungültig", colon: ": ",
  footer: "Ein Entwurf zum Lernen, kein Ersatz für irgendeine Sprache. Er steht auf den Schultern von WebAssembly, Unicode und allen, die das Programmieren in die Muttersprachen gebracht haben: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Manche Wörter klingen vielleicht noch nicht natürlich; jeder Vorschlag ist willkommen. MIT-Lizenz.",
  s1: "Fakultät und Fibonacci", s3: "Größter gemeinsamer Teiler", s4: "Funktion, die sich selbst aufruft", s5: "Ebene 3 von Hand", comment: "ein Befehl pro Zeile, # beginnt einen Kommentar", line: "Zeile {n}" },
es: { title: "Lenguaje neutral", intro: "El núcleo es el código máquina de WebAssembly; cada idioma es solo una capa de presentación, y todos son iguales. Escribas en el idioma que escribas, salen los mismos bytes. Elige un idioma, edita el programa y pulsa Ejecutar.", pick: "Elegir idioma", program: "Programa", sample: "Ejemplo", codeLabel: "Código del programa",
  note: "Con llaves { } son frases (capa 1); sin ellas, instrucciones en palabras (capa 3), una por línea. Los ejemplos cambian por completo con el idioma; en el código que escribas tú, solo cambian las palabras clave y tus nombres se mantienen.",
  run: "Ejecución", fn: "Función", runBtn: "Ejecutar", result: "resultado", layer3: "Instrucciones de la capa 3", readIn: "Leer en", onlyOps: "Solo números de instrucción (@)",
  machine: "Código máquina", machineN: "Código máquina (bytes: {n})", copy: "Copiar", copied: "Copiado", copyFail: "No se pudo copiar",
  lg1: "cabecera", lg2: "tipos", lg3: "lista de funciones", lg4: "nombres exportados", lg5: "cuerpos de funciones",
  pasteSum: "Pega código máquina para leerlo al revés", or: "o", pasteBtn: "Leer al revés en el cuadro del programa",
  valid: "Válido. Bytes: {b}, funciones: {f}.", error: "Error", runErr: "Error al ejecutar", timeout: "Más de 2 segundos", timeoutNote: "quizá el bucle nunca termine", arg: "argumento {n}", readOk: "{n} bytes leídos.",
  notWasm: "Esto no es un módulo WebAssembly válido", badBytes: "Los bytes generados no son válidos", colon: ": ",
  footer: "Un borrador para aprender, que no sustituye a ningún lenguaje. Se apoya en los hombros de WebAssembly, Unicode y quienes llevaron la programación a las lenguas maternas: Hedy, Scratch, 易语言, 文言, قلب, எழில், Portugol, PSeInt... Puede que algunas palabras aún no suenen naturales; toda sugerencia es bienvenida. Licencia MIT.",
  s1: "Factorial y Fibonacci", s3: "Máximo común divisor", s4: "Función que se llama a sí misma", s5: "Capa 3 escrita a mano", comment: "una instrucción por línea, # inicia un comentario", line: "Línea {n}" },
};

// Câu báo lỗi. Bộ ghép và bộ đọc câu báo bằng tiếng Việt (bài thử dựa vào đó); trang đọc câu đó
// ra khóa và tham số rồi viết lại bằng tiếng đang chọn. {at} là "Dòng N" đã dịch.
const LỖI = {
en: { char: '{at}: unexpected character "{c}"', notKw: '{at}: "{w}" is not a sentence keyword', need: '{at}: expected "{v}"', needName: "{at}: expected a name", found: ', found "{g}"',
  end: "{at}: the program ends too early", ifValue: '{at}: "{if}" used as a value needs an "{else}" branch', needExpr: '{at}: expected a number, a name or "(", found "{g}"', brace: '{at}: missing "}"',
  stmt: '{at}: cannot read a statement starting with "{g}"', needFn: '{at}: must start with "{fn}", found "{g}"', empty: 'No function yet (start with "{fn}")', dupParam: 'Function "{h}": parameter "{p}" is repeated',
  noVar: '{at}: function "{h}" has no variable "{v}"', big: "Number {n} is outside the 32-bit range", noFn: '{at}: there is no function "{h}"', argc: 'Function "{h}": arguments expected: {k}, given: {m}',
  redecl: '{at}: variable "{v}" already exists in this block', int: '{at}: "{w}" is not a valid integer ({a}..{b})', unknown: '{at}: unknown word "{w}" in this language',
  fnArgs: '{at}: "{w}" needs a function name and a parameter count', fnFirst: '{at}: declare a function before "{w}"', locals: '{at}: "{w}" needs 1 number (how many local variables)',
  sentOnly: '{at}: "{w}" is only used in sentences (layer 1)', operands: '{at}: numbers missing after "{w}" (needed: {k})', dupFn: 'Function "{h}" is declared twice',
  imports: "This module imports functions from outside; this version cannot read that yet", bits: "Bits: {n}, not a multiple of 8", hexChars: "Machine code may contain only hex digits (0-9, A-F) or bits (0, 1)",
  hexOdd: "Odd number of hex digits ({n}); it must be even (2 per byte)", argBad: 'Argument {k} of "{h}" is "{c}"; it must be an integer from -2147483648 to 2147483647',
  div0: "division by 0", ovf: "overflow: -2147483648 / -1 does not fit in 32 bits", stack: "calls nested too deep (recursion that never stops?)", unreach: "reached code that should never run" },
zh: { char: "{at}：意外的字符“{c}”", notKw: "{at}：“{w}”不是语句关键字", need: "{at}：应为“{v}”", needName: "{at}：应为一个名字", found: "，却是“{g}”",
  end: "{at}：程序意外结束", ifValue: "{at}：“{if}”作为值使用时需要“{else}”分支", needExpr: "{at}：应为数字、名字或“(”，却是“{g}”", brace: "{at}：缺少“}”",
  stmt: "{at}：无法理解以“{g}”开头的语句", needFn: "{at}：必须以“{fn}”开头，却是“{g}”", empty: "还没有函数（请以“{fn}”开头）", dupParam: "函数“{h}”：参数“{p}”重复",
  noVar: "{at}：函数“{h}”没有变量“{v}”", big: "数字 {n} 超出 32 位范围", noFn: "{at}：没有函数“{h}”", argc: "函数“{h}”需要 {k} 个参数，给了 {m} 个",
  redecl: "{at}：变量“{v}”在此块中已存在", int: "{at}：“{w}”不是有效整数（{a}..{b}）", unknown: "{at}：此语言中没有“{w}”这个词",
  fnArgs: "{at}：“{w}”需要函数名和参数个数", fnFirst: "{at}：在“{w}”之前必须先声明函数", locals: "{at}：“{w}”需要 1 个数字（局部变量个数）",
  sentOnly: "{at}：“{w}”只用于语句（第 1 层）", operands: "{at}：“{w}”后面需要 {k} 个数字", dupFn: "函数“{h}”声明了两次",
  imports: "此模块从外部导入函数；此版本暂时不能读取", bits: "{n} 位，不是 8 的倍数", hexChars: "机器码只能包含十六进制数字（0-9、A-F）或位（0、1）",
  hexOdd: "{n} 个十六进制数字，必须是偶数（每字节 2 个）", argBad: "“{h}”的第 {k} 个参数是“{c}”，必须是 -2147483648 到 2147483647 之间的整数",
  div0: "除以 0", ovf: "溢出：-2147483648 除以 -1 超出 32 位", stack: "函数调用嵌套太深（递归停不下来？）", unreach: "执行到了不应执行的代码" },
ar: { char: "{at}: حرف غير متوقع «{c}»", notKw: "{at}: «{w}» ليست كلمة مفتاحية للجمل", need: "{at}: المتوقع «{v}»", needName: "{at}: المتوقع اسم", found: "، لكن وُجد «{g}»",
  end: "{at}: انتهى البرنامج قبل أوانه", ifValue: "{at}: «{if}» المستخدمة كقيمة تحتاج إلى فرع «{else}»", needExpr: "{at}: المتوقع رقم أو اسم أو «(»، لكن وُجد «{g}»", brace: "{at}: ينقص «}»",
  stmt: "{at}: لا يمكن فهم جملة تبدأ بـ«{g}»", needFn: "{at}: يجب أن يبدأ بـ«{fn}»، لكن وُجد «{g}»", empty: "لا توجد دالة بعد (ابدأ بـ«{fn}»)", dupParam: "الدالة «{h}»: الوسيط «{p}» مكرر",
  noVar: "{at}: الدالة «{h}» ليس فيها متغير «{v}»", big: "الرقم {n} خارج نطاق 32 بت", noFn: "{at}: لا توجد دالة «{h}»", argc: "الدالة «{h}»: عدد الوسائط المطلوب {k}، والمُعطى {m}",
  redecl: "{at}: المتغير «{v}» موجود في هذه الكتلة", int: "{at}: «{w}» ليس عددًا صحيحًا صالحًا ({a}..{b})", unknown: "{at}: الكلمة «{w}» غير معروفة في هذه اللغة",
  fnArgs: "{at}: «{w}» تحتاج اسم دالة وعدد الوسائط", fnFirst: "{at}: عرّف دالة قبل «{w}»", locals: "{at}: «{w}» تحتاج رقمًا واحدًا (عدد المتغيرات المحلية)",
  sentOnly: "{at}: «{w}» تُستخدم في الجمل فقط (الطبقة 1)", operands: "{at}: تنقص أرقام بعد «{w}» (المطلوب: {k})", dupFn: "الدالة «{h}» معرّفة مرتين",
  imports: "هذه الوحدة تستورد دوال من الخارج؛ هذا الإصدار لا يقرأ ذلك بعد", bits: "عدد البتات {n}، وليس من مضاعفات 8", hexChars: "شيفرة الآلة تقبل الأرقام الست عشرية فقط (0-9، A-F) أو البتات (0، 1)",
  hexOdd: "عدد الأرقام الست عشرية فردي ({n})، ويجب أن يكون زوجيًا (رقمان لكل بايت)", argBad: "الوسيط {k} للدالة «{h}» هو «{c}»، ويجب أن يكون عددًا صحيحًا من -2147483648 إلى 2147483647",
  div0: "قسمة على 0", ovf: "فيض: ناتج -2147483648 ÷ -1 لا يتسع في 32 بت", stack: "استدعاءات متداخلة أكثر من اللازم (عودية لا تتوقف؟)", unreach: "وصل التنفيذ إلى شيفرة لا ينبغي تشغيلها" },
hi: { char: '{at}: अनपेक्षित अक्षर "{c}"', notKw: '{at}: "{w}" वाक्य का मुख्य शब्द नहीं है', need: '{at}: "{v}" चाहिए', needName: "{at}: एक नाम चाहिए", found: ', मिला "{g}"',
  end: "{at}: प्रोग्राम बीच में ही खत्म हो गया", ifValue: '{at}: मान के रूप में "{if}" के साथ "{else}" शाखा भी चाहिए', needExpr: '{at}: संख्या, नाम या "(" चाहिए, मिला "{g}"', brace: '{at}: "}" नहीं है',
  stmt: '{at}: "{g}" से शुरू होने वाला कथन समझ नहीं आया', needFn: '{at}: "{fn}" से शुरू होना चाहिए, मिला "{g}"', empty: 'अभी कोई फलन नहीं है ("{fn}" से शुरू करें)', dupParam: 'फलन "{h}": तर्क "{p}" दोहराया गया है',
  noVar: '{at}: फलन "{h}" में चर "{v}" नहीं है', big: "संख्या {n} 32 बिट की सीमा से बाहर है", noFn: '{at}: "{h}" नाम का कोई फलन नहीं है', argc: 'फलन "{h}" को {k} तर्क चाहिए, दिए गए {m}',
  redecl: '{at}: चर "{v}" इस खंड में पहले से है', int: '{at}: "{w}" मान्य पूर्णांक नहीं है ({a}..{b})', unknown: '{at}: इस भाषा में "{w}" शब्द नहीं है',
  fnArgs: '{at}: "{w}" के साथ फलन का नाम और तर्कों की संख्या चाहिए', fnFirst: '{at}: "{w}" से पहले फलन घोषित करें', locals: '{at}: "{w}" के साथ 1 संख्या चाहिए (स्थानीय चरों की गिनती)',
  sentOnly: '{at}: "{w}" केवल वाक्यों (परत 1) में चलता है', operands: '{at}: "{w}" के बाद {k} संख्याएँ चाहिए', dupFn: 'फलन "{h}" दो बार घोषित है',
  imports: "यह मॉड्यूल बाहर से फलन लेता है; यह संस्करण अभी उसे नहीं पढ़ता", bits: "{n} बिट, 8 से विभाज्य नहीं", hexChars: "मशीन कोड में केवल हेक्स अंक (0-9, A-F) या बिट (0, 1) हो सकते हैं",
  hexOdd: "{n} हेक्स अंक; गिनती सम होनी चाहिए (हर बाइट के 2)", argBad: '"{h}" का तर्क {k} "{c}" है; -2147483648 से 2147483647 तक का पूर्णांक चाहिए',
  div0: "0 से भाग", ovf: "अतिप्रवाह: -2147483648 ÷ -1 का फल 32 बिट में नहीं आता", stack: "फलन बहुत गहराई तक एक-दूसरे को बुला रहे हैं (न रुकने वाला पुनरावर्तन?)", unreach: "ऐसा कोड चल गया जिसे नहीं चलना था" },
ru: { char: "{at}: неожиданный символ «{c}»", notKw: "{at}: «{w}» не ключевое слово предложений", need: "{at}: ожидалось «{v}»", needName: "{at}: ожидалось имя", found: ", а встретилось «{g}»",
  end: "{at}: программа обрывается", ifValue: "{at}: «{if}» как значение требует ветки «{else}»", needExpr: "{at}: ожидалось число, имя или «(», а встретилось «{g}»", brace: "{at}: не хватает «}»",
  stmt: "{at}: непонятная команда, начинающаяся с «{g}»", needFn: "{at}: программа должна начинаться с «{fn}», а встретилось «{g}»", empty: "Пока нет ни одной функции (начните с «{fn}»)", dupParam: "Функция «{h}»: параметр «{p}» повторяется",
  noVar: "{at}: в функции «{h}» нет переменной «{v}»", big: "Число {n} выходит за пределы 32 бит", noFn: "{at}: нет функции «{h}»", argc: "Функции «{h}» нужно аргументов: {k}, передано: {m}",
  redecl: "{at}: переменная «{v}» уже есть в этом блоке", int: "{at}: «{w}» не допустимое целое число ({a}..{b})", unknown: "{at}: в этом языке нет слова «{w}»",
  fnArgs: "{at}: после «{w}» нужны имя функции и число параметров", fnFirst: "{at}: объявите функцию до «{w}»", locals: "{at}: после «{w}» нужно 1 число (сколько локальных переменных)",
  sentOnly: "{at}: «{w}» используется только в предложениях (уровень 1)", operands: "{at}: после «{w}» нужно чисел: {k}", dupFn: "Функция «{h}» объявлена дважды",
  imports: "Этот модуль импортирует функции извне; эта версия пока не умеет это читать", bits: "Бит: {n}, не кратно 8", hexChars: "Машинный код может содержать только шестнадцатеричные цифры (0-9, A-F) или биты (0, 1)",
  hexOdd: "Шестнадцатеричных цифр: {n}; нужно чётное число (по 2 на байт)", argBad: "Аргумент {k} функции «{h}» равен «{c}»; нужно целое число от -2147483648 до 2147483647",
  div0: "деление на 0", ovf: "переполнение: -2147483648 / -1 не помещается в 32 бита", stack: "слишком глубокая вложенность вызовов (бесконечная рекурсия?)", unreach: "выполнение дошло до кода, который не должен выполняться" },
ja: { char: "{at}: 想定外の文字「{c}」", notKw: "{at}: 「{w}」は文のキーワードではありません", need: "{at}: 「{v}」が必要です", needName: "{at}: 名前が必要です", found: "（「{g}」がありました）",
  end: "{at}: プログラムが途中で終わっています", ifValue: "{at}: 値として使う「{if}」には「{else}」の枝が必要です", needExpr: "{at}: 数、名前、または「(」が必要です（「{g}」がありました）", brace: "{at}: 「}」がありません",
  stmt: "{at}: 「{g}」で始まる文が読めません", needFn: "{at}: 「{fn}」で始める必要があります（「{g}」がありました）", empty: "まだ関数がありません（「{fn}」で始めてください）", dupParam: "関数「{h}」: 引数「{p}」が重複しています",
  noVar: "{at}: 関数「{h}」に変数「{v}」はありません", big: "数 {n} は 32 ビットの範囲を超えています", noFn: "{at}: 関数「{h}」はありません", argc: "関数「{h}」には引数が {k} 個必要ですが、{m} 個です",
  redecl: "{at}: 変数「{v}」はこのブロックにすでにあります", int: "{at}: 「{w}」は有効な整数ではありません（{a}..{b}）", unknown: "{at}: この言語に「{w}」という語はありません",
  fnArgs: "{at}: 「{w}」には関数名と引数の数が必要です", fnFirst: "{at}: 「{w}」の前に関数を宣言してください", locals: "{at}: 「{w}」には数が 1 つ必要です（ローカル変数の数）",
  sentOnly: "{at}: 「{w}」は文（第 1 層）でのみ使います", operands: "{at}: 「{w}」の後に数が {k} 個必要です", dupFn: "関数「{h}」が二度宣言されています",
  imports: "このモジュールは外部から関数を取り込んでいます。この版ではまだ読めません", bits: "{n} ビットで、8 の倍数ではありません", hexChars: "機械語に使えるのは 16 進数字（0-9、A-F）かビット（0、1）だけです",
  hexOdd: "16 進数字が {n} 個です。偶数個にしてください（1 バイトに 2 個）", argBad: "「{h}」の引数 {k} は「{c}」です。-2147483648 から 2147483647 の整数にしてください",
  div0: "0 で割りました", ovf: "あふれ: -2147483648 ÷ -1 は 32 ビットに収まりません", stack: "関数の呼び出しが深すぎます（止まらない再帰？）", unreach: "実行されないはずのコードに到達しました" },
ko: { char: '{at}: 예상하지 못한 문자 "{c}"', notKw: '{at}: "{w}"는 문장 키워드가 아닙니다', need: '{at}: "{v}"가 필요합니다', needName: "{at}: 이름이 필요합니다", found: ' ("{g}"가 있음)',
  end: "{at}: 프로그램이 중간에 끝났습니다", ifValue: '{at}: 값으로 쓰는 "{if}"에는 "{else}" 갈래가 필요합니다', needExpr: '{at}: 수, 이름 또는 "("가 필요합니다 ("{g}"가 있음)', brace: '{at}: "}"가 없습니다',
  stmt: '{at}: "{g}"(으)로 시작하는 문장을 읽을 수 없습니다', needFn: '{at}: "{fn}"(으)로 시작해야 합니다 ("{g}"가 있음)', empty: '아직 함수가 없습니다 ("{fn}"(으)로 시작하세요)', dupParam: '함수 "{h}": 매개변수 "{p}"가 중복됩니다',
  noVar: '{at}: 함수 "{h}"에 변수 "{v}"가 없습니다', big: "수 {n}이(가) 32비트 범위를 벗어납니다", noFn: '{at}: 함수 "{h}"가 없습니다', argc: '함수 "{h}"에는 인자 {k}개가 필요한데 {m}개입니다',
  redecl: '{at}: 변수 "{v}"가 이 블록에 이미 있습니다', int: '{at}: "{w}"는 올바른 정수가 아닙니다 ({a}..{b})', unknown: '{at}: 이 언어에 "{w}"라는 낱말이 없습니다',
  fnArgs: '{at}: "{w}"에는 함수 이름과 매개변수 수가 필요합니다', fnFirst: '{at}: "{w}" 앞에 함수를 먼저 선언하세요', locals: '{at}: "{w}"에는 수 1개가 필요합니다 (지역 변수 수)',
  sentOnly: '{at}: "{w}"는 문장(1층)에서만 씁니다', operands: '{at}: "{w}" 뒤에 수 {k}개가 필요합니다', dupFn: '함수 "{h}"가 두 번 선언되었습니다',
  imports: "이 모듈은 바깥에서 함수를 가져옵니다. 이 판은 아직 읽지 못합니다", bits: "{n}비트로, 8의 배수가 아닙니다", hexChars: "기계어에는 16진 숫자(0-9, A-F)나 비트(0, 1)만 쓸 수 있습니다",
  hexOdd: "16진 숫자가 {n}개입니다. 짝수여야 합니다 (바이트마다 2개)", argBad: '"{h}"의 인자 {k}는 "{c}"입니다. -2147483648부터 2147483647까지의 정수여야 합니다',
  div0: "0으로 나눔", ovf: "넘침: -2147483648 ÷ -1은 32비트에 들어가지 않습니다", stack: "함수 호출이 너무 깊습니다 (끝나지 않는 재귀?)", unreach: "실행되지 말아야 할 코드에 도달했습니다" },
id: { char: '{at}: karakter tak terduga "{c}"', notKw: '{at}: "{w}" bukan kata kunci kalimat', need: '{at}: seharusnya "{v}"', needName: "{at}: seharusnya sebuah nama", found: ', yang ada "{g}"',
  end: "{at}: program berakhir terlalu cepat", ifValue: '{at}: "{if}" sebagai nilai memerlukan cabang "{else}"', needExpr: '{at}: seharusnya angka, nama, atau "(", yang ada "{g}"', brace: '{at}: kurang "}"',
  stmt: '{at}: tidak memahami perintah yang diawali "{g}"', needFn: '{at}: harus diawali "{fn}", yang ada "{g}"', empty: 'Belum ada fungsi (awali dengan "{fn}")', dupParam: 'Fungsi "{h}": parameter "{p}" berulang',
  noVar: '{at}: fungsi "{h}" tidak punya variabel "{v}"', big: "Angka {n} di luar jangkauan 32 bit", noFn: '{at}: tidak ada fungsi "{h}"', argc: 'Fungsi "{h}" memerlukan {k} argumen, diberi {m}',
  redecl: '{at}: variabel "{v}" sudah ada di blok ini', int: '{at}: "{w}" bukan bilangan bulat yang sah ({a}..{b})', unknown: '{at}: kata "{w}" tidak dikenal dalam bahasa ini',
  fnArgs: '{at}: "{w}" memerlukan nama fungsi dan jumlah parameter', fnFirst: '{at}: deklarasikan fungsi sebelum "{w}"', locals: '{at}: "{w}" memerlukan 1 angka (jumlah variabel lokal)',
  sentOnly: '{at}: "{w}" hanya dipakai dalam kalimat (lapis 1)', operands: '{at}: "{w}" memerlukan {k} angka sesudahnya', dupFn: 'Fungsi "{h}" dideklarasikan dua kali',
  imports: "Modul ini mengimpor fungsi dari luar; versi ini belum bisa membacanya", bits: "{n} bit, bukan kelipatan 8", hexChars: "Kode mesin hanya boleh berisi digit heksadesimal (0-9, A-F) atau bit (0, 1)",
  hexOdd: "{n} digit heksadesimal; jumlahnya harus genap (2 per byte)", argBad: 'Argumen {k} dari "{h}" adalah "{c}"; harus bilangan bulat dari -2147483648 sampai 2147483647',
  div0: "pembagian dengan 0", ovf: "luapan: -2147483648 / -1 tidak muat dalam 32 bit", stack: "pemanggilan fungsi bersarang terlalu dalam (rekursi tanpa henti?)", unreach: "eksekusi sampai ke kode yang seharusnya tidak dijalankan" },
pt: { char: '{at}: caractere inesperado "{c}"', notKw: '{at}: "{w}" não é palavra-chave de frase', need: '{at}: esperava "{v}"', needName: "{at}: esperava um nome", found: ', encontrou "{g}"',
  end: "{at}: o programa termina antes da hora", ifValue: '{at}: "{if}" usado como valor precisa do ramo "{else}"', needExpr: '{at}: esperava número, nome ou "(", encontrou "{g}"', brace: '{at}: falta "}"',
  stmt: '{at}: não entendi a instrução que começa com "{g}"', needFn: '{at}: deve começar com "{fn}", encontrou "{g}"', empty: 'Ainda não há função (comece com "{fn}")', dupParam: 'Função "{h}": parâmetro "{p}" repetido',
  noVar: '{at}: a função "{h}" não tem a variável "{v}"', big: "O número {n} passa do limite de 32 bits", noFn: '{at}: não existe a função "{h}"', argc: 'Função "{h}": argumentos esperados: {k}, recebidos: {m}',
  redecl: '{at}: a variável "{v}" já existe neste bloco', int: '{at}: "{w}" não é um inteiro válido ({a}..{b})', unknown: '{at}: palavra "{w}" desconhecida neste idioma',
  fnArgs: '{at}: "{w}" precisa do nome da função e do número de parâmetros', fnFirst: '{at}: declare uma função antes de "{w}"', locals: '{at}: "{w}" precisa de 1 número (quantidade de variáveis locais)',
  sentOnly: '{at}: "{w}" só é usado em frases (camada 1)', operands: '{at}: faltam números depois de "{w}" (esperados: {k})', dupFn: 'A função "{h}" foi declarada duas vezes',
  imports: "Este módulo importa funções de fora; esta versão ainda não lê isso", bits: "Bits: {n}, não é múltiplo de 8", hexChars: "O código de máquina só pode ter dígitos hexadecimais (0-9, A-F) ou bits (0, 1)",
  hexOdd: "Quantidade ímpar de dígitos hexadecimais ({n}); precisa ser par (2 por byte)", argBad: 'O argumento {k} de "{h}" é "{c}"; precisa ser um inteiro de -2147483648 a 2147483647',
  div0: "divisão por 0", ovf: "estouro: -2147483648 / -1 não cabe em 32 bits", stack: "chamadas aninhadas demais (recursão sem fim?)", unreach: "a execução chegou a um código que não deveria rodar" },
fr: { char: "{at} : caractère inattendu « {c} »", notKw: "{at} : « {w} » n'est pas un mot-clé de phrase", need: "{at} : « {v} » attendu", needName: "{at} : un nom est attendu", found: ", trouvé « {g} »",
  end: "{at} : le programme s'arrête trop tôt", ifValue: "{at} : « {if} » utilisé comme valeur demande une branche « {else} »", needExpr: "{at} : un nombre, un nom ou « ( » attendu, trouvé « {g} »", brace: "{at} : « } » manquant",
  stmt: "{at} : instruction commençant par « {g} » incomprise", needFn: "{at} : doit commencer par « {fn} », trouvé « {g} »", empty: "Aucune fonction pour l'instant (commencez par « {fn} »)", dupParam: "Fonction « {h} » : paramètre « {p} » répété",
  noVar: "{at} : la fonction « {h} » n'a pas de variable « {v} »", big: "Le nombre {n} dépasse les 32 bits", noFn: "{at} : pas de fonction « {h} »", argc: "Fonction « {h} » : arguments attendus : {k}, reçus : {m}",
  redecl: "{at} : la variable « {v} » existe déjà dans ce bloc", int: "{at} : « {w} » n'est pas un entier valide ({a}..{b})", unknown: "{at} : mot « {w} » inconnu dans cette langue",
  fnArgs: "{at} : « {w} » demande un nom de fonction et un nombre de paramètres", fnFirst: "{at} : déclarez une fonction avant « {w} »", locals: "{at} : « {w} » demande 1 nombre (combien de variables locales)",
  sentOnly: "{at} : « {w} » ne sert que dans les phrases (niveau 1)", operands: "{at} : il manque des nombres après « {w} » (attendus : {k})", dupFn: "La fonction « {h} » est déclarée deux fois",
  imports: "Ce module importe des fonctions de l'extérieur ; cette version ne sait pas encore le lire", bits: "Bits : {n}, pas un multiple de 8", hexChars: "Le code machine ne peut contenir que des chiffres hexadécimaux (0-9, A-F) ou des bits (0, 1)",
  hexOdd: "Nombre impair de chiffres hexadécimaux ({n}) ; il en faut un nombre pair (2 par octet)", argBad: "L'argument {k} de « {h} » vaut « {c} » ; il faut un entier de -2147483648 à 2147483647",
  div0: "division par 0", ovf: "dépassement : -2147483648 / -1 ne tient pas sur 32 bits", stack: "appels imbriqués trop profonds (récursion sans fin ?)", unreach: "l'exécution a atteint un code qui ne devait jamais s'exécuter" },
de: { char: "{at}: unerwartetes Zeichen „{c}“", notKw: "{at}: „{w}“ ist kein Satz-Schlüsselwort", need: "{at}: „{v}“ erwartet", needName: "{at}: Name erwartet", found: ", gefunden „{g}“",
  end: "{at}: das Programm endet zu früh", ifValue: "{at}: „{if}“ als Wert braucht einen „{else}“-Zweig", needExpr: "{at}: Zahl, Name oder „(“ erwartet, gefunden „{g}“", brace: "{at}: „}“ fehlt",
  stmt: "{at}: Anweisung, die mit „{g}“ beginnt, ist unverständlich", needFn: "{at}: muss mit „{fn}“ beginnen, gefunden „{g}“", empty: "Noch keine Funktion (mit „{fn}“ beginnen)", dupParam: "Funktion „{h}“: Parameter „{p}“ doppelt",
  noVar: "{at}: Funktion „{h}“ hat keine Variable „{v}“", big: "Die Zahl {n} liegt außerhalb von 32 Bit", noFn: "{at}: keine Funktion „{h}“", argc: "Funktion „{h}“: erwartete Argumente: {k}, erhalten: {m}",
  redecl: "{at}: Variable „{v}“ gibt es in diesem Block schon", int: "{at}: „{w}“ ist keine gültige ganze Zahl ({a}..{b})", unknown: "{at}: Wort „{w}“ ist in dieser Sprache unbekannt",
  fnArgs: "{at}: „{w}“ braucht einen Funktionsnamen und die Parameterzahl", fnFirst: "{at}: vor „{w}“ zuerst eine Funktion deklarieren", locals: "{at}: „{w}“ braucht 1 Zahl (Anzahl lokaler Variablen)",
  sentOnly: "{at}: „{w}“ gibt es nur in Sätzen (Ebene 1)", operands: "{at}: nach „{w}“ fehlen Zahlen (nötig: {k})", dupFn: "Funktion „{h}“ ist zweimal deklariert",
  imports: "Dieses Modul importiert Funktionen von außen; diese Version kann das noch nicht lesen", bits: "Bits: {n}, kein Vielfaches von 8", hexChars: "Maschinencode darf nur Hex-Ziffern (0-9, A-F) oder Bits (0, 1) enthalten",
  hexOdd: "Ungerade Anzahl Hex-Ziffern ({n}); sie muss gerade sein (2 pro Byte)", argBad: "Argument {k} von „{h}“ ist „{c}“; nötig ist eine ganze Zahl von -2147483648 bis 2147483647",
  div0: "Division durch 0", ovf: "Überlauf: -2147483648 / -1 passt nicht in 32 Bit", stack: "Aufrufe zu tief verschachtelt (Rekursion ohne Ende?)", unreach: "Code erreicht, der nie laufen sollte" },
es: { char: '{at}: carácter inesperado "{c}"', notKw: '{at}: "{w}" no es palabra clave de frase', need: '{at}: se esperaba "{v}"', needName: "{at}: se esperaba un nombre", found: ', se encontró "{g}"',
  end: "{at}: el programa termina antes de tiempo", ifValue: '{at}: "{if}" usado como valor necesita la rama "{else}"', needExpr: '{at}: se esperaba número, nombre o "(", se encontró "{g}"', brace: '{at}: falta "}"',
  stmt: '{at}: no se entiende la instrucción que empieza por "{g}"', needFn: '{at}: debe empezar por "{fn}", se encontró "{g}"', empty: 'Aún no hay ninguna función (empieza por "{fn}")', dupParam: 'Función "{h}": el parámetro "{p}" se repite',
  noVar: '{at}: la función "{h}" no tiene la variable "{v}"', big: "El número {n} se sale del rango de 32 bits", noFn: '{at}: no existe la función "{h}"', argc: 'Función "{h}": argumentos esperados: {k}, recibidos: {m}',
  redecl: '{at}: la variable "{v}" ya existe en este bloque', int: '{at}: "{w}" no es un entero válido ({a}..{b})', unknown: '{at}: palabra "{w}" desconocida en este idioma',
  fnArgs: '{at}: "{w}" necesita el nombre de la función y el número de parámetros', fnFirst: '{at}: declara una función antes de "{w}"', locals: '{at}: "{w}" necesita 1 número (cantidad de variables locales)',
  sentOnly: '{at}: "{w}" solo se usa en frases (capa 1)', operands: '{at}: faltan números después de "{w}" (se esperan: {k})', dupFn: 'La función "{h}" está declarada dos veces',
  imports: "Este módulo importa funciones de fuera; esta versión aún no sabe leerlo", bits: "Bits: {n}, no es múltiplo de 8", hexChars: "El código máquina solo puede tener dígitos hexadecimales (0-9, A-F) o bits (0, 1)",
  hexOdd: "Cantidad impar de dígitos hexadecimales ({n}); debe ser par (2 por byte)", argBad: 'El argumento {k} de "{h}" es "{c}"; debe ser un entero de -2147483648 a 2147483647',
  div0: "división entre 0", ovf: "desbordamiento: -2147483648 / -1 no cabe en 32 bits", stack: "llamadas anidadas demasiado profundas (¿recursión sin fin?)", unreach: "la ejecución llegó a código que no debía ejecutarse" },
};

// Câu tiếng Việt của bộ ghép và bộ đọc câu -> [khóa, tên tham số]. "at" là "Dòng N" ở đầu câu.
const DÒNG = "Dòng (\\S+): ";
const MẪU_LỖI = [
  [new RegExp(`^${DÒNG}ký tự lạ "(.*)"$`, "s"), "char", ["at", "c"]],
  [new RegExp(`^${DÒNG}"(.*?)" không phải từ khóa câu`), "notKw", ["at", "w"]],
  [new RegExp(`^${DÒNG}cần một tên(?:, gặp "(.*)")?$`), "needName", ["at", "g"]],
  [new RegExp(`^${DÒNG}cần số, tên hoặc "\\(", gặp "(.*)"$`), "needExpr", ["at", "g"]],
  [new RegExp(`^${DÒNG}cần "(.*?)"(?:, gặp "(.*)")?$`), "need", ["at", "v", "g"]],
  [new RegExp(`^${DÒNG}câu kết thúc giữa chừng$`), "end", ["at"]],
  [new RegExp(`^${DÒNG}"nếu" dùng như giá trị`), "ifValue", ["at"]],
  [new RegExp(`^${DÒNG}thiếu "}"$`), "brace", ["at"]],
  [new RegExp(`^${DÒNG}không hiểu lệnh bắt đầu bằng "(.*)"$`), "stmt", ["at", "g"]],
  [new RegExp(`^${DÒNG}phải bắt đầu bằng từ khai báo hàm, gặp "(.*)"$`), "needFn", ["at", "g"]],
  [/^(?:Câu rỗng: chưa có hàm nào|Chưa có hàm nào \(thiếu từ khai báo hàm\))$/, "empty", []],
  [/^Hàm "(.*)": tham số "(.*)" bị lặp$/, "dupParam", ["h", "p"]],
  [new RegExp(`^${DÒNG}hàm "(.*)" chưa có biến "(.*)"$`), "noVar", ["at", "h", "v"]],
  [/^Số (-?\d+) vượt quá i32$/, "big", ["n"]],
  [new RegExp(`^${DÒNG}không có hàm "(.*?)"(?: để gọi)?$`), "noFn", ["at", "h"]],
  [new RegExp(`^${DÒNG}hàm "(.*)" cần (\\d+) đối, đưa (\\d+)$`), "argc", ["at", "h", "k", "m"]],
  [/^Hàm "(.*)" cần (\d+) đối, đưa (\d+)$/, "argc", ["h", "k", "m"]],
  [new RegExp(`^${DÒNG}biến "(.*)" đã có trong khối này rồi$`), "redecl", ["at", "v"]],
  [new RegExp(`^${DÒNG}"(.*)" không phải số nguyên hợp lệ \\((-?\\d+)\\.\\.(-?\\d+)\\)$`), "int", ["at", "w", "a", "b"]],
  [new RegExp(`^${DÒNG}không biết từ "(.*)" trong gói này$`), "unknown", ["at", "w"]],
  [new RegExp(`^${DÒNG}"(.*)" cần tên hàm và số tham số$`), "fnArgs", ["at", "w"]],
  [new RegExp(`^${DÒNG}phải khai báo hàm trước "(.*)"$`), "fnFirst", ["at", "w"]],
  [new RegExp(`^${DÒNG}"(.*)" cần 1 số \\(số biến cục bộ\\)$`), "locals", ["at", "w"]],
  [new RegExp(`^${DÒNG}"(.*)" chỉ dùng trong câu`), "sentOnly", ["at", "w"]],
  [new RegExp(`^${DÒNG}"(.*)" cần (\\d+) số đi kèm$`), "operands", ["at", "w", "k"]],
  [/^Hàm "(.*)" khai báo hai lần$/, "dupFn", ["h"]],
  [/^Mô-đun này nhập hàm từ ngoài/, "imports", []],
  [/^(\d+) bit, không chia hết cho 8/, "bits", ["n"]],
  [/^Mã máy chỉ được có chữ số hex/, "hexChars", []],
  [/^(\d+) chữ số hex, phải là số chẵn/, "hexOdd", ["n"]],
  [/^Đối (\d+) của "(.*)" là "(.*)", cần số nguyên/s, "argBad", ["k", "h", "c"]],
  [/^chia cho 0$/, "div0", []],
  [/^tràn số/, "ovf", []],
  [/^gọi hàm lồng nhau quá sâu/, "stack", []],
  [/^chạy tới chỗ không được tới$/, "unreach", []],
];

const điền = (s, p) => s.replace(/\{(\w+)\}/g, (m, k) => (k in p ? p[k] : m));

// Chữ trên trang theo tiếng: chữ("en", "valid", { b: 57, f: 1 })
const chữ = (tiếng, khóa, p = {}) => điền((GIAO[tiếng] ?? GIAO.en)[khóa] ?? GIAO.en[khóa], p);

// Viết lại một câu báo lỗi (tiếng Việt, từ bộ ghép hay bộ đọc câu) bằng tiếng đang chọn.
// Câu không khớp mẫu nào thì giữ nguyên (thường là lỗi của chính trình duyệt).
function dịchLỗi(câu, tiếng, gói) {
  if (tiếng === "vi" || !LỖI[tiếng]) return câu;
  const B = LỖI[tiếng];
  for (const [re, khóa, tênTS] of MẪU_LỖI) {
    const m = re.exec(câu); if (!m) continue;
    const p = {};
    tênTS.forEach((t, i) => { if (m[i + 1] !== undefined) p[t] = m[i + 1]; });
    if (p.at !== undefined) p.at = chữ(tiếng, "line", { n: p.at });
    p.if = từCủa(gói, 1, [4, 127]); p.else = từCủa(gói, 1, 5); p.fn = từCủa(gói, 0, 1);
    let ra = điền(B[khóa], p);
    if ((khóa === "need" || khóa === "needName") && p.g !== undefined) ra += điền(B.found, p);
    if (khóa === "argc" && p.at !== undefined) ra = p.at + chữ(tiếng, "colon") + ra;
    return ra;
  }
  return câu;
}

// Bài mẫu số i viết bằng tiếng đã chọn: { tên, mã, chạy: [tên hàm, đối] }
function bàiMẫu(i, tiếng, gói) {
  const m = MẪU[i], tên = Object.fromEntries(KHÓA_TÊN.map((k, j) => [k, TÊN[tiếng][j]]));
  const thay = s => s.replace(/⟨([^⟩]+)⟩/g, (_, k) => {
    if (k in KHÓA) return từCủa(gói, ...KHÓA[k]);
    if (k === "comment") return chữ(tiếng, "comment");
    if (k in tên) return tên[k];
    throw new Error("bài mẫu thiếu tên " + k);
  });
  const tênBài = m.tên === "s2" ? `${từCủa(gói, 1, [4, 127])} / ${từCủa(gói, 1, 5)}` : chữ(tiếng, m.tên);
  return { tên: tênBài, mã: thay(m.mã), chạy: [tên[m.chạy[0]], m.chạy[1]] };
}

module.exports = { TIẾNG, GIAO, LỖI, TÊN, KHÓA_TÊN, MẪU, chữ, dịchLỗi, bàiMẫu };
