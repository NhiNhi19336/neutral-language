// Lỗi nếu package.json khai báo bất kỳ gói phụ thuộc nào.
const goi = require("../../package.json");
const loai = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies", "bundledDependencies"];
const co = loai.flatMap(k => Object.keys(goi[k] || {}).map(t => `${k}: ${t}`));
console.log(co.length ? co.join("\n") : "0 phụ thuộc");
process.exit(co.length ? 1 : 0);
