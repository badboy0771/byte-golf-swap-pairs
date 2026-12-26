const fs = require("node:fs");
const file = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + file, "utf8");
fs.writeFileSync("/output/" + file.replace(".in", ".out"), data.replace(/([^\n])([^\n])/gu, "$2$1"));
