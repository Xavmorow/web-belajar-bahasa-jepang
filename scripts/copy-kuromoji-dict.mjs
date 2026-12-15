import fs from "fs";
import path from "path";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const kuromojiDir = path.dirname(require.resolve("kuromoji/package.json"));
const srcDict = path.join(kuromojiDir, "dict");
const destDict = path.resolve("api/_dict");

fs.rmSync(destDict, { recursive: true, force: true });
fs.cpSync(srcDict, destDict, { recursive: true, dereference: true });
console.log("Copied kuromoji dict to api/_dict");
