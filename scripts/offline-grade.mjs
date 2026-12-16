import fs from "node:fs";
import ts from "typescript";

// Standalone offline page shares the regular grading rules without loading Next.js.
const source = fs.readFileSync("content/grade.ts", "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
fs.writeFileSync("public/offline-grade.js", outputText);

const dir="node_modules/ts-fsrs/";
const license=fs.readFileSync(dir+"LICENSE","utf8");
fs.writeFileSync("public/offline-fsrs.js","/*"+license+"*/\n"+fs.readFileSync(dir+"dist/index.umd.js","utf8"));

fs.writeFileSync("public/offline-tutor-data.js","export default "+JSON.stringify(JSON.parse(fs.readFileSync("mobile/android/app/src/main/assets/tutor.json","utf8"))))

for (const [file,target] of [["esm/index.js","runtime.js"],["esm/single-thread/wllama.wasm","runtime.wasm"],["LICENCE","license.txt"]]) {
  fs.copyFileSync("node_modules/@wllama/wllama/"+file,"public/lab/"+target)
}
