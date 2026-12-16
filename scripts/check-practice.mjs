import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { SCHEMA_SQL } from "../lib/sql.ts";
import { readPractice, savePractice } from "../lib/practice-state.ts";

const db = new Database(":memory:");
db.exec(SCHEMA_SQL);
db.exec(SCHEMA_SQL);
for (const id of ["a","b"]) {
  db.prepare("INSERT INTO user (id,name,email,createdAt,updatedAt) VALUES (?,?,?,1,1)").run(id,id,id+"@example.org");
}
const ids = ["q1","q2","q3"];
const save = (...args) => savePractice(db,"a","unit",ids,...args);
const read = () => readPractice(db,"a","unit",ids);
const first = save(0,{q1:"one"},0);
assert.equal(first.state.revision,1);
assert.equal(save(0,{q1:"one"},0).state.revision,1);
assert.deepEqual(save(0,{q1:"different"},0).conflicts,["q1"]);
assert.equal(read().answers.q1,"one");
assert.equal(save(0,{q1:"resolved"},1).state.answers.q1,"resolved");
assert.equal(save(1,{q2:"two"},0).state.index,1);
assert.equal(save(0,{q1:"resolved"},0).state.index,1);
assert.equal(save(2,{q2:"graded"},-1,true).state.index,2);
assert.equal(save(1,{q2:"old"},0).state.answers.q2,"graded");
assert.deepEqual(readPractice(db,"b","unit",ids).answers,{});
assert.deepEqual(readPractice(db,"a","unit",["other"]).answers,{});
save(3,{q3:"done"},-1,true);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM practice_cursor").get().n,0);
assert.deepEqual(save(1,{q2:"late"},0).conflicts,["completed"]);
assert.deepEqual(save(0,{q1:"again"},read().revision).state.answers,{q1:"again"});
db.close();
console.log("Practice sync checks passed");
