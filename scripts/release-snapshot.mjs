import Database from "better-sqlite3"
import {homedir} from "node:os"
import {join} from "node:path"
import {mkdirSync,copyFileSync,unlinkSync} from "node:fs"
import assert from "node:assert/strict"

// Keep snapshots outside the project and never overwrite the active database.
const dir=join(homedir(),".wiuedu","backups",new Date().toISOString().replaceAll(":","-"))
mkdirSync(dir,{recursive:true,mode:0o700})
const file=join(dir,"app.db")
const live=new Database("data/app.db",{readonly:true,fileMustExist:true})
try {await live.backup(file)} finally {live.close()}
const saved=new Database(file,{readonly:true})

try {
  const check=join(dir,"restore-test.db")
  copyFileSync(file,check)
  const restored=new Database(check)
  try {
    assert.equal(restored.pragma("integrity_check",{simple:true}),"ok")
    assert.deepEqual(restored.pragma("foreign_key_check"),[])
    for(const {name} of saved.prepare("SELECT name FROM sqlite_master WHERE type='table'").all()){
      const sql='SELECT COUNT(*) AS n FROM "'+name.replaceAll('"','""')+'"'
      assert.equal(saved.prepare(sql).get().n,restored.prepare(sql).get().n)
    }
  } finally {restored.close();unlinkSync(check)}
} finally {saved.close()}
copyFileSync("public/wiuedu.apk",join(dir,"wiuedu.apk"))
console.log("Verified database restore and saved APK",dir)
