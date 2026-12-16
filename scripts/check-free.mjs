import {readFileSync,readdirSync} from "node:fs";
import ts from "typescript";
import assert from "node:assert/strict";
import {join} from "node:path";

// Regression checks for the providers previously present in the web client/server.
for (const root of ["app","components","lib","public"]) {
  for (const name of readdirSync(root,{recursive:true})) {
    if (!/\.(tsx?|jsx?|css)$/.test(name)) continue;
    const file=join(root,name);
    const code=readFileSync(file,"utf8");
    assert.doesNotMatch(code,/process\.env\.XAI_API_KEY|@ai-sdk\/xai|api\.x\.ai|next\/font\/google|fonts\.googleapis\.com/i,file);
  }
}
const source=readFileSync("lib/ai.ts","utf8").replace('import "server-only";','');
const policy=await import("data:text/javascript,"+encodeURIComponent(ts.transpile(source,{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext})));
assert.equal(policy.hasAiKey(),false);
assert.throws(()=>policy.grok(),/disabled/);
console.log("Free mode checks passed");
