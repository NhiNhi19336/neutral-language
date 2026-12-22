// Biên dịch cùng một chương trình (vi-du/giai-thua-fib.<tiếng>.cau) bằng mọi gói tiếng,
// rồi so phần lệnh với bản vi. Lỗi nếu có tiếng nào ra byte khác, hoặc không đủ 13 tiếng.
const fs = require("fs"), path = require("path");
const gốc = path.join(__dirname, "..", "..");
const { nạpGói, góiCóSẵn, tháo } = require(path.join(gốc, "ghep.js"));
const { biênDịch } = require(path.join(gốc, "cau.js"));

const gói = góiCóSẵn();
const lệnh = g => tháo(biênDịch(fs.readFileSync(path.join(gốc, `vi-du/giai-thua-fib.${g}.cau`), "utf8"), nạpGói(g)).byte).map(h => Buffer.from(h.lệnh).toString("hex"));
const mẫu = JSON.stringify(lệnh("vi"));
let hỏng = 0;
for (const g of gói) {
  const khớp = JSON.stringify(lệnh(g)) === mẫu;
  console.log(`${khớp ? "đạt " : "HỎNG"}  ${g}`);
  if (!khớp) hỏng++;
}
if (gói.length < 13) { console.log(`HỎNG  chỉ có ${gói.length} gói, cần 13`); hỏng++; }
console.log(`${gói.length} tiếng, ${hỏng} hỏng`);
process.exit(hỏng ? 1 : 0);
