// Tạo trang chạy thử choi-thu.html từ trang-mau.html, nhúng nguyên ghep.js, cau.js, giao-dien.js và các gói.
// Trang dùng đúng mã của bộ ghép, không chép tay. Sửa ghep.js / cau.js / giao-dien.js / goi/ xong thì chạy lại:  node tao-trang.js
const fs = require("fs"), path = require("path");
const đọc = f => fs.readFileSync(path.join(__dirname, f), "utf8");
const gói = Object.fromEntries(fs.readdirSync(path.join(__dirname, "goi")).filter(f => f.endsWith(".json"))
  .map(f => [f.slice(0, -5), JSON.parse(đọc("goi/" + f))]));
const bọc = (tên, nguồn) => `(function (require, module, __dirname) {\n${nguồn}\n})(yêuCầu, mod[${JSON.stringify(tên)}] = { exports: {} }, ".");\nmod[${JSON.stringify(tên)}] = mod[${JSON.stringify(tên)}].exports;`;
const môĐun = `// Nhúng từ ghep.js, cau.js, giao-dien.js và goi/*.json bởi tao-trang.js
const GÓI = ${JSON.stringify(gói)};
const mod = { fs: {
  readFileSync: p => JSON.stringify(GÓI[p.split("/").pop().replace(/\\.json$/, "")]),
  readdirSync: () => Object.keys(GÓI).map(k => k + ".json"),
} };
const yêuCầu = tên => { if (!(tên in mod)) throw new Error("không có " + tên); return mod[tên]; };
${bọc("./ghep.js", đọc("ghep.js"))}
${bọc("./cau.js", đọc("cau.js"))}
${bọc("./giao-dien.js", đọc("giao-dien.js"))}`;
if (môĐun.includes("</script")) throw new Error("mã nhúng có </script>");
const trang = đọc("trang-mau.html").replace("/*MÔ-ĐUN*/", () => môĐun);
fs.writeFileSync(path.join(__dirname, "choi-thu.html"), trang);
console.log(`Đã tạo choi-thu.html (${trang.length} ký tự). Mở bằng trình duyệt là chạy, không cần mạng (trừ phông chữ).`);
