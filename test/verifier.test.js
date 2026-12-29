import test from "node:test";
import assert from "node:assert/strict";
import { verifyReport } from "../verifier.js";
const log=[{id:"revenue-q3",value:1250000},{id:"cash",value:840000}];
test("accepts grounded claims and flags invented numbers",()=>{
 const out=verifyReport([{text:"Revenue was $1.25m",sourceId:"revenue-q3",value:1250000},{text:"Cash was $9m",sourceId:"cash",value:9000000}],log);
 assert.equal(out[0].ok,true); assert.equal(out[1].ok,false); assert.equal(out[1].expected,840000);
});
