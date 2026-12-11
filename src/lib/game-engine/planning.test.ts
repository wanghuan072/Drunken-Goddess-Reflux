import assert from "node:assert/strict";
import test from "node:test";
import { routeAdvice } from "./ending-route.ts";
import { femmeLimit } from "./story-limits.ts";
import { showdownLimit, showdownOptions } from "./showdowns.ts";

test("story route picks the missing key, fragment, and final glass",()=>{
  const keys=new Set(["items:silver-key","items:golden-key"]);
  assert.equal(routeAdvice("goddess-regained",0,new Set())?.href,"/wiki/progression#silver-key");
  assert.equal(routeAdvice("goddess-regained",3,keys)?.href,"/guides/goddess-fragment");
  assert.match(routeAdvice("goddess-regained",5,keys)?.message??"",/Close Hell/);
});
test("full cursed soul set prevents the Riveder door branch",()=>{
  const items=new Set(["items:silver-key","items:golden-key","souls:cursed-soul-i","souls:cursed-soul-ii","souls:cursed-soul-iii"]);
  assert.equal(routeAdvice("riveder-le-stelle",3,items)?.href,"/endings#cocytus");
});
test("postgame requires Paradise Lost or an active 99 Showdowns run",()=>{
  assert.equal(routeAdvice("a-toast-to-hell",3,new Set())?.href,"/endings#paradise-lost");
  assert.equal(routeAdvice("a-toast-to-hell",6,new Set())?.href,"/wiki/progression#showdowns");
});
test("Femme presets apply the Strong multiplier to story caps",()=>{
  assert.equal(femmeLimit(3,2,false),72);
  assert.equal(femmeLimit(3,2,true),108);
  assert.equal(femmeLimit(4,3,true),252);
  assert.equal(femmeLimit(5,1,false),undefined);
});
test("99 Showdowns look up exact limits across difficulty jumps and reject invalid rounds",()=>{
  assert.equal(showdownLimit(1),6);
  assert.equal(showdownLimit(8),13);
  assert.equal(showdownLimit(9),23);
  assert.equal(showdownLimit(99),258);
  for (const round of [0,1.5,100,NaN]) assert.equal(showdownLimit(round),undefined);
});
test("skip budget retains the final win and separates money from round limits",()=>{
  const options=showdownOptions(94,800);
  assert.equal(options?.find(option=>option.rounds===5)?.winsLeft,1);
  assert.equal(options?.find(option=>option.rounds===10)?.landsPastFinal,true);
  assert.equal(showdownOptions(1,300)?.find(option=>option.rounds===5)?.missing,100);
  assert.equal(showdownOptions(100,300),null);
});
