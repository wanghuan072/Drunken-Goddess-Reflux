import assert from "node:assert/strict";
import test from "node:test";
import { enumerate, example, settlePair, validRound } from "./roulette.ts";

test("enumerates six distinct pairs even if ABVs are identical",()=>{
  const pairs=enumerate({...example,glasses:[20,20,20]});
  assert.equal(pairs.length,6);
  assert.equal(new Set(pairs.map(row=>row.p+":"+row.f)).size,6);
});
test("uses known choices and excludes impossible pairs",()=>{
  assert.equal(enumerate(example,0).length,2);
  assert.equal(enumerate(example,0,1).length,1);
  assert.equal(enumerate(example,0,0).length,0);
});
test("classifies exact thresholds and treats simultaneous caps as a draw",()=>{
  const round={...example,player:0,playerLimit:30,femme:0,femmeLimit:20,glasses:[0,20,30] as const};
  const input={...round,glasses:[...round.glasses] as [number,number,number]};
  assert.equal(settlePair(input,0,1).outcome,"victory");
  assert.equal(settlePair(input,0,2).outcome,"overkill");
  assert.equal(settlePair(input,2,0).outcome,"defeat");
  assert.equal(settlePair(input,2,1).outcome,"draw");
  assert.equal(settlePair(input,1,0).outcome,"continue");
});
test("doubles only the glass values and rejects invalid input",()=>{
  assert.deepEqual(settlePair({...example,double:true},0,1),{player:31,femme:65,outcome:"overkill"});
  assert.deepEqual(settlePair(example,null,2),{player:21,femme:61,outcome:"overkill"});
  assert.equal(validRound({...example,player:example.playerLimit}),false);
  assert.equal(validRound({...example,glasses:[0,NaN,5]}),false);
  assert.equal(validRound(example),true);
});
test("handles negative Water ABV and the Triple modifier",()=>{
  const round={...example,player:1,femme:0,glasses:[-3,9,5] as [number,number,number],triple:true};
  assert.equal(validRound(round),true);
  assert.deepEqual(settlePair(round,0,1),{player:0,femme:27,outcome:"continue"});
});
