import assert from "node:assert/strict";
import test from "node:test";
import { compareCardPlay, pukeyKissRequirement } from "./card-practice.ts";
import type { Round } from "./roulette.ts";

const round:Round={player:14,playerLimit:25,femme:26,femmeLimit:30,glasses:[1,5,9],double:false};

test("Bell success is an Overkill and both failure branches are ordinary victories",()=>{
  const outcomes=compareCardPlay(round,"bell",0);
  assert.deepEqual(outcomes.map(line=>line.outcome),["overkill","victory","victory"]);
  assert.equal(outcomes[0].femme,40);
});

test("a Double-Fist pair equal to remaining headroom reaches the cap",()=>{
  const [line]=compareCardPlay({...round,player:19},"double-fist",2);
  assert.equal(line.player,25);
  assert.equal(line.outcome,"draw");
});

test("Blessing boosts only Femme's selected glass",()=>{
  const [blessed,base]=compareCardPlay(round,"blessing-double",2);
  assert.equal(blessed.player,base.player);
  assert.equal(blessed.femme,44);
  assert.equal(base.femme,35);
});

test("Cool Off recomputes the current total and the lower limit",()=>{
  const result=compareCardPlay({...round,player:19,playerLimit:24},"cool-off",2);
  assert.equal(result[0].outcome,"defeat");
  assert.equal(result[2].player,20);
  assert.equal(result[2].outcome,"continue");
});

test("Pukey Kiss keeps the player's starting meter and adds both positive shots to Femme",()=>{
  const scenario={...round,player:21,femme:35,femmeLimit:39};
  const [femmeTakesOne,femmeTakesFive,baseline]=compareCardPlay(scenario,"pukey-kiss",2);
  assert.deepEqual([femmeTakesOne.player,femmeTakesOne.femme,femmeTakesOne.outcome],[21,45,"victory"]);
  assert.deepEqual([femmeTakesFive.player,femmeTakesFive.femme,femmeTakesFive.outcome],[21,49,"overkill"]);
  assert.equal(baseline.player,30);
});

test("Pukey Kiss matches the recording where Femme drinks Water",()=>{
  const scenario:Round={player:37,playerLimit:39,femme:29,femmeLimit:78,glasses:[-3,99,-3],double:false};
  const results=compareCardPlay(scenario,"pukey-kiss",1);
  for (const { player, femme, outcome } of results.slice(0,2)) {
    assert.deepEqual({player,femme,outcome},{player:37,femme:125,outcome:"overkill"});
  }
});

test("Pukey Kiss leaves player Water and Femme Water below the zero floor unresolved",()=>{
  const scenario:Round={...round,femme:2,glasses:[-3,5,9]};
  const playerWater=compareCardPlay(scenario,"pukey-kiss",0).slice(0,2);
  assert.ok(playerWater.every(line=>line.outcome==="unverified"&&line.player===null&&line.femme===null));
  const [femmeWater,ordinary]=compareCardPlay(scenario,"pukey-kiss",2);
  assert.equal(femmeWater.outcome,"unverified");
  assert.equal(ordinary.femme,16);
});

test("Pukey Kiss activation moves from four below the cap to one below",()=>{
  assert.equal(pukeyKissRequirement(25,1),21);
  assert.equal(pukeyKissRequirement(25,2),22);
  assert.equal(pukeyKissRequirement(25,3),23);
  assert.equal(pukeyKissRequirement(25,4),24);
});
