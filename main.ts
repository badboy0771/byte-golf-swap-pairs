import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + file.replace(".in", ".out"), swapped);
