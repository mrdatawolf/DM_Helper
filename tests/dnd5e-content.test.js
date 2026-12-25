const { test } = require('node:test');
const assert = require('node:assert/strict');
const { assemblePack, validatePack } = require('../src/systems/dnd5e/content');
test('SRD slice integrity and compatibility', () => {
 const p = assemblePack();
 assert.equal(p.species.length, 9); assert.equal(p.backgrounds.length, 4); assert.equal(p.feats.length, 17);
 assert.equal(p.classes.length, 12); assert.equal(p.subclasses.length, 12); assert.equal(p.spells.length, 339);
 const human = p.species.find(x => x.name === 'Human');
 assert.deepEqual(human.sizeOptions, ['Medium','Small']);
 assert.ok(human.choices.some(x => x.label === 'Skillful'));
 assert.ok(human.choices.some(x => x.label === 'Versatile'));
 const sage = p.backgrounds.find(x => x.name === 'Sage');
 assert.deepEqual(sage.abilities, ['CON','INT','WIS']);
 for (const target of ['srd:skill:arcana','srd:skill:history','srd:tool:calligrapher-s-supplies']) assert.ok(sage.grants.some(g => g.targetId === target));
 assert.equal(sage.grants.find(g => g.kind === 'feat').value.spellListId, 'srd:spell-list:wizard');
 const asi = p.feats.find(x => x.name === 'Ability Score Improvement');
 assert.equal(asi.repeatable,true); assert.equal(asi.abilityIncrease.maximum,20); assert.equal(asi.prerequisites[0].minimum,4);
 assert.equal(p.feats.find(x => x.name === 'Magic Initiate').repeatability.distinctBy,'spellList');
});
for (const [name,mutate,pattern] of [
 ['duplicate IDs',p=>p.species.push(p.species[0]),/Duplicate ID/],
 ['references',p=>p.backgrounds[0].originFeatId='missing',/Unresolved/],
 ['choice count',p=>p.species.find(x=>x.name==='Human').choices[0].count=99,/Unsatisfiable/],
 ['grant kind',p=>p.species[0].grants[0].kind='unknown',/Unknown grant/],
 ['predicate kind',p=>p.feats[0].prerequisites=[{kind:'unknown'}],/Unknown predicate/]
]) test(`reject ${name}`,()=>{const p=assemblePack();mutate(p);assert.throws(()=>validatePack(p),pattern);});
test('universe contributions cannot override and are isolated',()=>{
 const p=assemblePack(); assert.throws(()=>assemblePack({species:[p.species[0]]}),/Duplicate/);
 p.species.pop(); assert.equal(assemblePack().species.length,9);
});
test('descriptions are clean and bounded to their entries', () => {
 const p = assemblePack();
 for (const e of [...p.species, ...p.backgrounds, ...p.feats]) {
  assert.ok(e.description.length > 40, e.name);
  assert.doesNotMatch(e.description, /System Reference Document|^\s*\d+\s*$|-\s*\n/m, e.name);
  assert.deepEqual(Object.keys(e.source).sort(), ['kind','label','reference']);
 }
 assert.doesNotMatch(p.species.find(e=>e.name==='Human').description, /Fiendish|Legacy/);
 assert.match(p.backgrounds.find(e=>e.name==='Sage').description, /Arcana and History/);
 assert.match(p.feats.find(e=>e.name==='Boon of Fate').description, /bonus or penalty/);
});
test('species mechanics, languages and house rule are structured', () => {
 const p=assemblePack();
 assert.equal(p.rules.duplicateProficiency.kind,'houseRule');
 assert.equal(p.rules.duplicateProficiency.policy,'chooseReplacementSameKind');
 assert.equal(p.options.filter(e=>e.rarity==='standard').length,10);
 assert.equal(p.options.filter(e=>e.rarity==='rare').length,9);
 const dwarf=p.species.find(e=>e.name==='Dwarf');
 assert.ok(dwarf.grants.some(g=>g.value?.feature==='darkvision' && g.value.range===120));
 assert.ok(dwarf.grants.some(g=>g.value?.damageType==='Poison'));
 const speciesOptionIds = new Set(p.species.flatMap(e => e.choices.flatMap(c => c.optionIds || [])));
 const spells=[...p.species,...p.options.filter(o => speciesOptionIds.has(o.id))].flatMap(e=>e.grants).filter(g=>g.kind==='spell');
 assert.equal(spells.length,23);
 for(const g of spells) { assert.equal(g.deferredUntil,undefined); assert.ok(g.value.name); }
 spells[0].targetId='srd:spell:missing';
 assert.throws(()=>validatePack(p),/Unresolved reference/);
});

test('Fighter and Barbarian retain legacy basics and have complete SRD progression', () => {
 const p = assemblePack();
 const { CLASSES_5E } = require('../src/systems/dnd5e/content/player-wizard-data');
 for (const c of p.classes.filter(c => ['Fighter', 'Barbarian'].includes(c.name))) {
  const old = CLASSES_5E.find(e => e.name === c.name);
  for (const key of ['hitDie','saves','primary','secondary','minStats','desc']) assert.deepEqual(c[key], old[key], `${c.name}.${key}`);
  assert.deepEqual(c.progression.map(r=>r.level), Array.from({length:20},(_,i)=>i+1));
  assert.deepEqual(c.progression.map(r=>r.proficiencyBonus), [2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6]);
  assert.equal(c.subclassLevel,3);
  assert.equal(c.choices.find(x=>x.kind==='skill').count,2);
  assert.deepEqual(c.grants.filter(g=>g.kind==='save').map(g=>g.value),['STR','CON']);
  assert.deepEqual(c.grants.filter(g=>g.kind==='weapon').map(g=>g.value),['Simple','Martial']);
  for (const r of c.progression) {
   const mastery = r.choices.find(x=>x.kind==='mastery');
   assert.equal(mastery.count,r.columns.weaponMastery);
   assert.equal(mastery.pendingOptions,undefined);
   assert.equal(mastery.selectionMode,'total');
   assert.ok(mastery.optionIds.length >= mastery.count);
   for (const choice of r.choices.filter(x=>x.kind==='feat')) {
    assert.deepEqual(choice.optionIds,p.feats.filter(f=>f.category===choice.category).map(f=>f.id));
   }
  }
  const boon = c.progression[18].choices.find(x=>x.kind==='feat');
  assert.equal(boon.category,'Epic Boon');
 }
 const [fighter,barbarian] = p.classes;
 const names = level => fighter.progression[level-1].features.map(f=>f.name);
 assert.deepEqual(names(1),['Fighting Style','Second Wind','Weapon Mastery']);
 assert.deepEqual(names(2),['Action Surge','Tactical Mind']);
 assert.deepEqual(names(3),['Fighter Subclass']);
 assert.deepEqual(names(4),['Ability Score Improvement']);
 assert.deepEqual(fighter.progression.map(r=>r.columns.weaponMastery),[3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6]);
 assert.deepEqual(fighter.progression.map(r=>r.columns.secondWind),[2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4]);
 assert.deepEqual(barbarian.progression.map(r=>r.columns.rages),[2,2,3,3,3,4,4,4,4,4,4,5,5,5,5,5,6,6,6,6]);
 assert.deepEqual(barbarian.progression.map(r=>r.columns.rageDamage),[2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,4,4,4,4,4]);
 assert.deepEqual(barbarian.progression.map(r=>r.columns.weaponMastery),[2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4]);
 assert.deepEqual(barbarian.choices[0].optionIds,['animal-handling','athletics','intimidation','nature','perception','survival'].map(s=>'srd:skill:'+s));
 assert.equal(barbarian.progression[2].choices.find(x=>x.label==='Primal Knowledge').count,1);
 for (const [c,levels] of [[fighter,[4,6,8,12,14,16]],[barbarian,[4,8,12,16]]]) {
  assert.deepEqual(c.progression.filter(r=>r.choices.some(x=>x.category==='General')).map(r=>r.level),levels);
 }
});

test('SRD subclasses and feature descriptions are bounded to their source sections', () => {
 const p=assemblePack();
 const champion=p.subclasses.find(s=>s.name==='Champion');
 const berserker=p.subclasses.find(s=>s.name==='Path of the Berserker');
 assert.deepEqual(champion.progression.map(r=>r.level),[3,7,10,15,18]);
 assert.deepEqual(berserker.progression.map(r=>r.level),[3,6,10,14]);
 assert.deepEqual(berserker.progression.flatMap(r=>r.features.map(f=>f.name)),['Frenzy','Mindless Rage','Retaliation','Intimidating Presence']);
 assert.equal(champion.progression[1].choices[0].category,'Fighting Style');
 for (const c of [...p.classes,...p.subclasses]) {
  assert.deepEqual(Object.keys(c.source).sort(),['kind','label','reference']);
  for (const e of [c,...c.progression.flatMap(r=>r.features)]) {
   assert.ok(e.description.length>30,e.name);
   assert.doesNotMatch(e.description,/System Reference Document|\.{4}|Core Monk|Core Bard|Level \d+:/,e.name);
  }
 }
 const fighter=p.classes.find(c=>c.name==='Fighter');
 assert.match(fighter.progression[0].features.find(f=>f.name==='Second Wind').description,/1d10 plus your Fighter level/);
 assert.doesNotMatch(fighter.progression[0].features.find(f=>f.name==='Second Wind').description,/Improvement feat/);
 assert.match(p.classes.find(c=>c.name==='Barbarian').progression[0].features[0].description,/10 minutes/);
 assert.match(berserker.progression[3].features[0].description,/30-foot Emanation/);
});

for (const [name,mutate,pattern] of [
 ['missing class level',p=>p.classes[0].progression.pop(),/Invalid progression/],
 ['duplicate class level',p=>p.classes[0].progression[1].level=1,/Invalid progression level/],
 ['incorrect proficiency bonus',p=>p.classes[0].progression[4].proficiencyBonus=2,/Invalid class progression/],
 ['wrong subclass owner',p=>p.subclasses[0].classId=p.classes[1].id,/Invalid subclass ownership/],
 ['pending marker',p=>p.classes[0].progression[0].choices[0].pendingOptions='weapons',/Unresolved pending choice/],
 ['zero mastery count',p=>p.classes[0].progression[0].choices[0].count=0,/Invalid mastery choice/],
 ['empty mastery pool',p=>p.classes[0].progression[0].choices[0].optionIds=[],/Unsatisfiable choice count/],
 ['missing option pool',p=>delete p.classes[0].progression[0].choices[0].optionIds,/Missing choice options/]
]) test(`class schema rejects ${name}`,()=>{
 const p=assemblePack();mutate(p);assert.throws(()=>validatePack(p),pattern);
});

test('Monk and Rogue preserve legacy traits and complete levels 1–20', () => {
 const p=assemblePack();
 const { CLASSES_5E }=require('../src/systems/dnd5e/content/player-wizard-data');
 for(const name of ['Monk','Rogue']) {
  const c=p.classes.find(c=>c.name===name), old=CLASSES_5E.find(c=>c.name===name);
  for(const key of ['hitDie','saves','primary','secondary','minStats','desc']) assert.deepEqual(c[key],old[key],`${name}.${key}`);
  assert.deepEqual(c.progression.map(r=>r.level),Array.from({length:20},(_,i)=>i+1));
  assert.deepEqual(c.progression.map(r=>r.proficiencyBonus),[2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6]);
  assert.equal(c.subclassLevel,3);
  assert.deepEqual(c.progression[2].choices.find(c=>c.kind==='subclass').optionIds,c.subclassIds);
  assert.deepEqual(c.progression.filter(r=>r.choices.some(c=>c.category==='General')).map(r=>r.level),name==='Monk'?[4,8,12,16]:[4,8,10,12,16]);
  assert.equal(c.progression[18].choices.find(c=>c.kind==='feat').category,'Epic Boon');
  for(const choice of c.progression.flatMap(r=>r.choices).filter(c=>c.kind==='feat')) assert.deepEqual(choice.optionIds,p.feats.filter(f=>f.category===choice.category).map(f=>f.id));
 }
});

test('Monk and Rogue full table columns at levels 1, 4, 10, 20 match SRD pp. 50, 62', () => {
 const p=assemblePack();
 const monk=p.classes.find(c=>c.name==='Monk'),rogue=p.classes.find(c=>c.name==='Rogue');
 for(const [level,columns,features] of [
  [1,{martialArts:'1d6',focusPoints:0,unarmoredMovement:0},['Martial Arts','Unarmored Defense']],
  [4,{martialArts:'1d6',focusPoints:4,unarmoredMovement:10},['Ability Score Improvement','Slow Fall']],
  [10,{martialArts:'1d8',focusPoints:10,unarmoredMovement:20},['Heightened Focus','Self-Restoration']],
  [20,{martialArts:'1d12',focusPoints:20,unarmoredMovement:30},['Body and Mind']]
 ]) {assert.deepEqual(monk.progression[level-1].columns,columns);assert.deepEqual(monk.progression[level-1].features.map(f=>f.name),features);}
 for(const [level,die,features] of [
  [1,'1d6',['Expertise','Sneak Attack','Thieves’ Cant','Weapon Mastery']],
  [4,'2d6',['Ability Score Improvement']], [10,'5d6',['Ability Score Improvement']], [20,'10d6',['Stroke of Luck']]
 ]) {assert.deepEqual(rogue.progression[level-1].columns,{sneakAttack:die});assert.deepEqual(rogue.progression[level-1].features.map(f=>f.name),features);}
 assert.deepEqual(monk.progression.map(r=>r.columns.martialArts),['1d6','1d6','1d6','1d6','1d8','1d8','1d8','1d8','1d8','1d8','1d10','1d10','1d10','1d10','1d10','1d10','1d12','1d12','1d12','1d12']);
 assert.deepEqual(monk.progression.map(r=>r.columns.focusPoints),[0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]);
 assert.deepEqual(monk.progression.map(r=>r.columns.unarmoredMovement),[0,10,10,10,10,15,15,15,15,20,20,20,20,25,25,25,25,30,30,30]);
 assert.deepEqual(rogue.progression.map(r=>r.columns.sneakAttack),['1d6','1d6','2d6','2d6','3d6','3d6','4d6','4d6','5d6','5d6','6d6','6d6','7d6','7d6','8d6','8d6','9d6','9d6','10d6','10d6']);
});

test('Monk and Rogue choices and subclasses retain SRD restrictions', () => {
 const p=assemblePack(),monk=p.classes.find(c=>c.name==='Monk'),rogue=p.classes.find(c=>c.name==='Rogue');
 assert.equal(monk.choices.find(c=>c.kind==='skill').count,2);
 const tools=monk.choices.find(c=>c.kind==='tool'); assert.equal(tools.count,1); assert.equal(tools.optionIds.length,27);
 assert.ok(tools.optionIds.includes('srd:tool:bagpipes')); assert.ok(tools.optionIds.includes('srd:tool:woodcarver-s-tools'));
 assert.ok(!tools.optionIds.includes('srd:tool:thieves-tools'));
 assert.equal(rogue.choices.find(c=>c.kind==='skill').count,4);
 for(const level of [1,6]) {
  const e=rogue.progression[level-1].choices.find(c=>c.kind==='expertise');assert.equal(e.count,2);assert.equal(e.optionIds.length,18);assert.equal(e.duplicatePolicy,'exclude');
  for(const id of e.optionIds) {
   const option=p.options.find(o=>o.id===id); assert.equal(option.prerequisites[0].kind,'proficiency');
   assert.equal(option.prerequisites[0].targetId,option.grants[0].targetId);assert.equal(option.grants[0].kind,'expertise');assert.equal(option.grants[0].value,2);
  }
 }
 const language=rogue.progression[0].choices.find(c=>c.kind==='language'); assert.equal(language.count,1);assert.equal(language.optionIds.length,18);
 assert.ok(rogue.progression[0].grants.some(g=>g.kind==='language'&&p.options.find(o=>o.id===g.targetId).name==='Thieves’ Cant'));
 for(const row of rogue.progression) {const m=row.choices.find(c=>c.kind==='mastery');assert.equal(m.count,2);assert.equal(m.pendingOptions,undefined);assert.equal(m.requiresProficiency,true);}
 assert.deepEqual(p.subclasses.find(s=>s.name==='Warrior of the Open Hand').progression.map(r=>r.level),[3,6,11,17]);
 const thief=p.subclasses.find(s=>s.name==='Thief');assert.deepEqual(thief.progression.map(r=>r.level),[3,9,13,17]);
 assert.match(thief.progression[2].features[0].description,/Intelligence as your spellcasting ability/);
 assert.match(rogue.progression[0].features.find(f=>f.name==='Sneak Attack').description,/roll if you have Advantage/);
 assert.doesNotMatch(rogue.progression[3].features[0].description,/d20 roll of 9/);
});

test('Paladin and Ranger preserve legacy traits and complete SRD levels 1–20', () => {
 const pack = assemblePack();
 const { CLASSES_5E } = require('../src/systems/dnd5e/content/player-wizard-data');
 for (const name of ['Paladin', 'Ranger']) {
  const c = pack.classes.find(c => c.name === name);
  const legacy = CLASSES_5E.find(c => c.name === name);
  for (const key of ['hitDie','saves','primary','secondary','minStats','desc']) assert.deepEqual(c[key], legacy[key]);
  assert.deepEqual(c.progression.map(r => r.level), Array.from({length:20}, (_,i) => i+1));
  assert.equal(c.subclassLevel, 3);
  for (const r of c.progression) {
   assert.equal(r.proficiencyBonus, 2 + Math.floor((r.level-1)/4));
   assert.equal(r.choices.find(c=>c.kind==='mastery').count, 2);
   assert.ok(r.choices.find(c=>c.kind==='mastery').optionIds.length);
   assert.equal(r.choices.find(c=>c.kind==='spell').count, r.preparedSpells);
  }
  for (const level of [4,8,12,16,19]) assert.equal(c.progression[level-1].choices.find(c=>c.kind==='feat').category, level===19?'Epic Boon':'General');
 }
});

test('Paladin and Ranger full table columns and feature names match SRD pp. 53 and 58', () => {
 const pack = assemblePack();
 const slots = (a,b,c,d,e) => ({1:a,2:b,3:c,4:d,5:e});
 const fixtures = {
  Paladin: [
   [1,0,2,slots(2,0,0,0,0),['Lay On Hands','Spellcasting','Weapon Mastery']],
   [4,2,5,slots(3,0,0,0,0),['Ability Score Improvement']],
   [10,2,9,slots(4,3,2,0,0),['Aura of Courage']],
   [20,3,15,slots(4,3,3,3,2),['Subclass feature']]
  ],
  Ranger: [
   [1,2,2,slots(2,0,0,0,0),['Spellcasting','Favored Enemy','Weapon Mastery']],
   [4,2,5,slots(3,0,0,0,0),['Ability Score Improvement']],
   [10,4,9,slots(4,3,2,0,0),['Tireless']],
   [20,6,15,slots(4,3,3,3,2),['Foe Slayer']]
  ]
 };
 for (const [name, rows] of Object.entries(fixtures)) {
  const c = pack.classes.find(c=>c.name===name);
  for (const [level,uses,preparedSpells,spellSlots,features] of rows) {
   const r=c.progression[level-1];
   assert.deepEqual(r.columns,{[name==='Paladin'?'channelDivinity':'favoredEnemy']:uses,preparedSpells,spellSlots});
   assert.deepEqual(r.features.map(f=>f.name),features);
  }
  for (const [level,prepared,spellSlots] of [[1,2,slots(2,0,0,0,0)],[5,6,slots(4,2,0,0,0)],[11,10,slots(4,3,3,0,0)],[20,15,slots(4,3,3,3,2)]]) {
   const r=c.progression[level-1];assert.equal(r.cantrips,0);assert.equal(r.preparedSpells,prepared);assert.deepEqual(r.spellSlots,spellSlots);
  }
 }
});

test('caster choices and granted spells preserve sources, counts and uses', () => {
 const p=assemblePack(); const pal=p.classes.find(c=>c.name==='Paladin');const ranger=p.classes.find(c=>c.name==='Ranger');
 assert.equal(pal.spellcasting.ability,'CHA');assert.equal(ranger.spellcasting.ability,'WIS');
 assert.equal(pal.spellcasting.focus,'Holy Symbol');assert.equal(ranger.spellcasting.focus,'Druidic Focus');
 for(const c of [pal,ranger]) {
  assert.match(c.spellcasting.preparation,/Long Rest, replace one/);
  assert.equal(c.progression[1].choices.find(c=>c.label==='Fighting Style').count,1);
 }
 for(const name of ['blessed-warrior','druidic-warrior']) {
  const option=p.options.find(o=>o.id==='srd:option:'+name);
  assert.equal(option.choices[0].count,2);assert.equal(option.choices[0].spellLevelMaximum,0);
  assert.equal(option.grants[0].value.cantrips,2);
 }
 assert.equal(ranger.choices[0].count,3);assert.equal(pal.choices[0].count,2);
 assert.equal(ranger.progression[1].choices.find(c=>c.kind==='expertise').count,1);
 assert.equal(ranger.progression[8].choices.find(c=>c.kind==='expertise').count,2);
 assert.equal(ranger.progression[1].choices.find(c=>c.kind==='language').count,2);
 const mark=ranger.progression[0].grants[0];assert.equal(mark.targetId,'srd:spell:hunters-mark');
 assert.deepEqual(mark.value.freeUsesByLevel,{1:2,5:3,9:4,13:5,17:6});
 for(const level of [2,5]) assert.equal(pal.progression[level-1].grants[0].value.freeUses,1);
 const devotion=p.subclasses.find(c=>c.name==='Oath of Devotion');
 const grants=devotion.progression.flatMap(r=>r.grants||[]);
 assert.deepEqual(grants.map(g=>[g.value.availableAtLevel,g.value.name]),[
  [3,'Protection from Evil and Good'],[3,'Shield of Faith'],[5,'Aid'],[5,'Zone of Truth'],[9,'Beacon of Hope'],[9,'Dispel Magic'],[13,'Freedom of Movement'],[13,'Guardian of Faith'],[17,'Commune'],[17,'Flame Strike']
 ]);
 for(const g of grants) {assert.equal(g.deferredUntil,undefined);assert.equal(g.value.alwaysPrepared,true);assert.equal(g.value.countsAgainstPreparedSpells,false);}
 const hunter=p.subclasses.find(c=>c.name==='Hunter');
 assert.deepEqual(hunter.progression.map(r=>r.level),[3,7,11,15]);
 for(const row of hunter.progression.slice(0,2)) {assert.equal(row.choices[0].count,1);assert.equal(row.choices[0].optionIds.length,2);assert.equal(row.choices[0].replacement,'shortOrLongRest');}
});

for(const value of [-1,1.5,'2',null]) {
 for(const field of ['preparedSpells','cantrips','spellSlots']) test(`reject invalid caster ${field}: ${value}`,()=>{
  const p=assemblePack();const r=p.classes.find(c=>c.name==='Paladin').progression[0];
  if(field==='spellSlots') r.spellSlots[1]=value;else r[field]=value;
  assert.throws(()=>validatePack(p),/Invalid spell/);
 });
}
test('resolved spell choices require valid counts, levels, lists and options',()=>{
 for(const mutate of [c=>c.count=-1,c=>c.spellListId='srd:skill:athletics',c=>c.spellLevelMaximum=10,c=>c.optionIds=[],c=>c.optionIds=['srd:spell:wish']]) {
  const p=assemblePack();mutate(p.classes.find(c=>c.name==='Paladin').progression[0].choices.find(c=>c.kind==='spell'));
  assert.throws(()=>validatePack(p),/Invalid spell choice|Unsatisfiable choice count/);
 }
 const p=assemblePack();
 p.classes.find(c=>c.name==='Paladin').progression[0].choices.find(c=>c.kind==='spell').deferredUntil='slice3';
 assert.throws(()=>validatePack(p),/Unresolved deferred/);
});

// SRD layout pp. 36 and 41: resource uses, cantrips, prepared spells, slots 1–9.
const fullCasterTable = [
 [0,3,4,2,0,0,0,0,0,0,0,0], [2,3,5,3,0,0,0,0,0,0,0,0],
 [2,3,6,4,2,0,0,0,0,0,0,0], [2,4,7,4,3,0,0,0,0,0,0,0],
 [2,4,9,4,3,2,0,0,0,0,0,0], [3,4,10,4,3,3,0,0,0,0,0,0],
 [3,4,11,4,3,3,1,0,0,0,0,0], [3,4,12,4,3,3,2,0,0,0,0,0],
 [3,4,14,4,3,3,3,1,0,0,0,0], [3,5,15,4,3,3,3,2,0,0,0,0],
 [3,5,16,4,3,3,3,2,1,0,0,0], [3,5,16,4,3,3,3,2,1,0,0,0],
 [3,5,17,4,3,3,3,2,1,1,0,0], [3,5,17,4,3,3,3,2,1,1,0,0],
 [3,5,18,4,3,3,3,2,1,1,1,0], [3,5,18,4,3,3,3,2,1,1,1,0],
 [3,5,19,4,3,3,3,2,1,1,1,1], [4,5,20,4,3,3,3,3,1,1,1,1],
 [4,5,21,4,3,3,3,3,2,1,1,1], [4,5,22,4,3,3,3,3,2,2,1,1]
];
for (const name of ['Cleric', 'Druid']) test(`${name}: legacy traits, all 20 SRD columns and caster totals`, () => {
 const c = require(`../src/systems/dnd5e/content/srd/classes/${name.toLowerCase()}`);
 const legacy = require('../src/systems/dnd5e/content/player-wizard-data').CLASSES_5E.find(c => c.name === name);
 for (const key of ['hitDie','saves','primary','secondary','minStats','desc']) assert.deepEqual(c[key], legacy[key]);
 assert.equal(c.subclassLevel, 3);
 assert.deepEqual(c.progression.map(r => r.level), Array.from({length:20}, (_,i) => i+1));
 for (const row of c.progression) {
  const [uses, clericCantrips, preparedSpells, ...slotValues] = fullCasterTable[row.level-1];
  const cantrips = clericCantrips - (name === 'Druid' ? 1 : 0);
  const spellSlots = Object.fromEntries(slotValues.map((n,i) => [i+1,n]));
  const resource = name === 'Cleric' ? 'channelDivinity' : 'wildShape';
  const count = name === 'Druid' && row.level === 17 ? 4 : uses;
  assert.equal(row.proficiencyBonus, 2 + Math.floor((row.level-1)/4));
  assert.deepEqual(row.columns, {[resource]:count,cantrips,preparedSpells,spellSlots}, `level ${row.level}`);
  assert.deepEqual({cantrips:row.cantrips,preparedSpells:row.preparedSpells,spellSlots:row.spellSlots}, {cantrips,preparedSpells,spellSlots});
 }
 const expected = name === 'Cleric'
  ? [['Spellcasting','Divine Order'],['Ability Score Improvement'],['Divine Intervention'],['Greater Divine Intervention']]
  : [['Spellcasting','Druidic','Primal Order'],['Ability Score Improvement'],['Subclass feature'],['Archdruid']];
 for(const [i,level] of [1,4,10,20].entries()) assert.deepEqual(c.progression[level-1].features.map(f=>f.name),expected[i]);
 for(const level of [4,8,12,16,19]) assert.equal(c.progression[level-1].choices.find(x=>x.kind==='feat').category,level===19?'Epic Boon':'General');
 assert.deepEqual(c.progression.flatMap(r=>r.choices.filter(x=>x.spellLevelMaximum===0).map(x=>[r.level,x.count])),[[1,name==='Cleric'?3:2],[4,1],[10,1]]);
});

test('Cleric and Druid order and damage choices, subclass grants and references', () => {
 const p=assemblePack();
 const option=id=>p.options.find(x=>x.id===`srd:option:${id}`);
 for(const [name,order,options] of [['Cleric','Divine Order',['cleric-protector','cleric-thaumaturge']],['Druid','Primal Order',['druid-magician','druid-warden']]]) {
  const c=p.classes.find(x=>x.name===name);
  const ch=c.progression[0].choices.find(x=>x.label===order);
  assert.equal(ch.count,1);assert.deepEqual(ch.optionIds,options.map(x=>'srd:option:'+x));
  assert.equal(c.progression[6].choices.find(x=>x.kind==='feature').count,1);
  assert.equal(c.choices[0].count,2);
  for(const row of c.progression) for(const f of row.features) assert.doesNotMatch(f.description,/System Reference Document|——|Level \d+:|powerinfuses|powerfuldivine/);
 }
 for(const key of ['cleric-thaumaturge','druid-magician']) assert.equal(option(key).choices[0].count,1);
 assert.deepEqual(option('cleric-protector').grants.map(x=>x.value),['Martial','Heavy']);
 assert.deepEqual(option('druid-warden').grants.map(x=>x.value),['Martial','Medium']);
 const life=p.subclasses.find(x=>x.name==='Life Domain');
 const grants=life.progression.flatMap(x=>x.grants||[]);
 assert.equal(grants.length,10);
 assert.deepEqual(grants.map(g=>[g.value.name,g.value.availableAtLevel]),[['Aid',3],['Bless',3],['Cure Wounds',3],['Lesser Restoration',3],['Mass Healing Word',5],['Revivify',5],['Aura of Life',7],['Death Ward',7],['Greater Restoration',9],['Mass Cure Wounds',9]]);
 for(const g of grants) {assert.equal(g.deferredUntil,undefined);assert.equal(g.value.countsAgainstPreparedSpells,false);}
 const land=p.subclasses.find(x=>x.name==='Circle of the Land');
 assert.deepEqual(land.progression.map(x=>x.level),[3,6,10,14]);
 assert.equal(land.progression[0].choices[0].count,1);
 assert.equal(land.progression[0].choices[0].replacement,'longRest');
 for(const [name,damage] of [['arid','Fire'],['polar','Cold'],['temperate','Lightning'],['tropical','Poison']]) {
  const o=option('circle-of-the-land-'+name);
  assert.deepEqual(o.grants.filter(x=>x.kind==='spell').map(x=>x.value.availableAtLevel),[3,3,3,5,7,9]);
  assert.equal(o.grants.at(-1).value.damageType,damage);
 }
 const d=p.classes.find(x=>x.name==='Druid');
 assert.ok(d.grants.some(x=>x.targetId==='srd:tool:herbalism-kit'));
 assert.ok(d.grants.some(x=>x.targetId==='srd:language:druidic'));
 assert.equal(d.progression[0].grants[0].targetId,'srd:spell:speak-with-animals');
 assert.equal(d.progression[1].grants[0].targetId,'srd:spell:find-familiar');
 assert.equal(d.progression[1].grants[0].value.alwaysPrepared,false);
});

// Slice 2 (Bard, Sorcerer, Warlock, Wizard): values transcribed from the SRD 5.2.1 features tables.
test('Bard, Sorcerer, Warlock and Wizard match their SRD features tables', () => {
    const p = assemblePack();
    const cls = id => p.classes.find(c => c.id === `srd:class:${id}`);
    const row = (id, level) => cls(id).progression.find(r => r.level === level);
    const slots = r => Object.values(r.spellSlots).filter(Boolean);
    for (const id of ['bard', 'sorcerer', 'warlock', 'wizard']) {
        assert.deepEqual(cls(id).progression.map(r => r.level), Array.from({ length: 20 }, (_, i) => i + 1));
        assert.deepEqual(cls(id).progression.map(r => r.proficiencyBonus), [2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6]);
        assert.equal(cls(id).subclassLevel, 3);
    }
    // Bard: Bardic Die, Cantrips, Prepared Spells, slots.
    assert.deepEqual([1, 4, 10, 20].map(l => [row('bard', l).columns.bardicDie, row('bard', l).cantrips, row('bard', l).preparedSpells]),
        [['d6', 2, 4], ['d6', 3, 7], ['d10', 4, 15], ['d12', 4, 22]]);
    assert.deepEqual(slots(row('bard', 20)), [4, 3, 3, 3, 3, 2, 2, 1, 1]);
    assert.equal(cls('bard').choices.find(c => c.kind === 'skill').count, 3);
    // Sorcerer: Sorcery Points, Cantrips, Prepared Spells.
    assert.deepEqual([1, 4, 10, 20].map(l => [row('sorcerer', l).columns.sorceryPoints, row('sorcerer', l).cantrips, row('sorcerer', l).preparedSpells]),
        [[0, 4, 2], [4, 5, 7], [10, 6, 15], [20, 6, 22]]);
    assert.deepEqual([2, 10, 17].map(l => row('sorcerer', l).choices.find(c => c.label === 'Metamagic').count), [2, 2, 2]);
    // Warlock: Invocations, Cantrips, Prepared Spells, Pact slots and slot level.
    assert.equal(cls('warlock').spellcasting.type, 'pactMagic');
    assert.deepEqual([1, 4, 10, 20].map(l => [row('warlock', l).columns.eldritchInvocations, row('warlock', l).cantrips,
        row('warlock', l).preparedSpells, row('warlock', l).pactMagic.slots, row('warlock', l).pactMagic.slotLevel]),
        [[1, 2, 2, 1, 1], [3, 3, 5, 2, 2], [7, 4, 10, 2, 5], [10, 4, 15, 4, 5]]);
    assert.deepEqual([11, 13, 15, 17].map(l => row('warlock', l).choices.find(c => /Mystic Arcanum/.test(c.label)).spellLevelMinimum), [6, 7, 8, 9]);
    // Wizard: Cantrips, Prepared Spells, spellbook.
    assert.deepEqual([1, 4, 10, 20].map(l => [row('wizard', l).cantrips, row('wizard', l).preparedSpells]), [[3, 4], [4, 7], [5, 15], [5, 25]]);
    assert.deepEqual(slots(row('wizard', 1)), [2]);
    assert.deepEqual(cls('wizard').spellcasting.spellbook, { startingSpells: 6, startingSpellLevel: 1, spellsPerLevel: 2 });
    assert.equal(row('wizard', 1).choices.find(c => c.label === 'Spellbook Spells').count, 6);
    assert.equal(row('wizard', 2).choices.find(c => c.label === 'Spellbook Spells').count, 2);
    // Subclasses.
    assert.deepEqual(['bard', 'sorcerer', 'warlock', 'wizard'].map(id => cls(id).subclassIds[0]),
        ['srd:subclass:college-of-lore', 'srd:subclass:draconic-sorcery', 'srd:subclass:fiend-patron', 'srd:subclass:evoker']);
    const fiend = p.subclasses.find(s => s.id === 'srd:subclass:fiend-patron');
    assert.deepEqual(fiend.progression.find(r => r.level === 3).grants.map(g => g.value.name), ['Burning Hands', 'Command', 'Scorching Ray', 'Suggestion']);
    // Options: 10 Metamagic options and 28 Eldritch Invocations.
    assert.equal(p.options.filter(o => o.optionType === 'metamagic').length, 10);
    assert.equal(p.options.filter(o => o.optionType === 'eldritch-invocation').length, 28);
});

test('Pact Magic rows must carry a valid slot count and slot level', () => {
    const p = structuredClone(assemblePack());
    p.classes.find(c => c.id === 'srd:class:warlock').progression[0].pactMagic.slotLevel = 6;
    assert.throws(() => validatePack(p), /Invalid class spellcasting/);
});

// Spell Descriptions, SRD 5.2.1 pp. 107–175: 339 headings/casting-time blocks.
test('complete SRD spell inventory and reciprocal class lists', () => {
 const p=assemblePack();
 assert.deepEqual(p.incompleteSlices,[]);
 assert.equal(p.spells.length,339);
 assert.deepEqual(Array.from({length:10},(_,level)=>p.spells.filter(s=>s.level===level).length),[27,57,57,42,34,38,31,20,17,16]);
 assert.equal(new Set(p.spells.map(s=>s.id)).size,339);
 const lists=p.options.filter(o=>o.kind==='spell-list');
 assert.equal(lists.length,8);
 for(const list of lists) {
  assert.ok(p.classes.some(c=>c.id===list.classId));
  assert.deepEqual(list.spellIds,p.spells.filter(s=>s.classIds.includes(list.classId)).map(s=>s.id));
 }
 for(const s of p.spells) {
  assert.equal(s.id,'srd:spell:'+s.name.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-'));
  assert.ok(s.description.length>40,s.name);
  assert.doesNotMatch(s.description,/System Reference Document|Casting Time:|Components?:|\f|\b\d+(?:foot|mile)\b/,s.name);
  assert.equal(s.concentration,s.duration.startsWith('Concentration'),s.name);
  assert.equal(s.ritual,s.castingTime.includes('Ritual'),s.name);
  assert.deepEqual(s.spellListIds,s.classIds.map(id=>id.replace(':class:',':spell-list:')));
 }
});

test('all formerly deferred grants and choices resolve without exceptions', () => {
 const p=assemblePack(); let namedGrants=0,spellChoices=0;
 const byId=new Map(p.spells.map(s=>[s.id,s]));
 function walk(value) {
  if(!value||typeof value!=='object')return;
  assert.ok(!('deferredUntil' in value)); assert.ok(!('deferredSpellChoices' in value));
  if(value.kind==='spell'&&'targetId' in value) {
   namedGrants++; assert.equal(byId.get(value.targetId)?.name,value.value.name,value.id);
  }
  if(value.kind==='spell'&&'count' in value) {
   spellChoices++; const lists=value.spellListIds||[value.spellListId];
   const eligible=p.spells.filter(s=>s.level>=value.spellLevelMinimum&&s.level<=value.spellLevelMaximum&&(!value.school||s.school===value.school)&&(!value.castingTime||s.castingTime.split(' or Ritual')[0]===value.castingTime)&&(!value.ritualOnly||s.ritual)&&s.spellListIds.some(id=>lists.includes(id)));
   // Invocation cantrip choices are narrower than the list filter ("deals damage"), so they must be a subset.
   if(value.fromKnownSpells) assert.ok(value.optionIds.every(id=>eligible.some(s=>s.id===id)),value.id);
   else assert.deepEqual(value.optionIds,eligible.map(s=>s.id),value.id);
   assert.ok(value.count<=eligible.length,value.id);
  }
  Object.values(value).forEach(child=>Array.isArray(child)?child.forEach(walk):walk(child));
 }
 for(const key of ['classes','subclasses','species','backgrounds','feats','options'])p[key].forEach(walk);
 // +1 grant (Pact of the Chain: Find Familiar); +12 choices (3 invocation cantrips, 2 Pact of the Tome, 7 Evocation Savant).
 assert.equal(namedGrants,94); assert.equal(spellChoices,229);
 // Named IDs reserved before slice 3, including apostrophe-free names.
 const reserved = `acid-splash aid alter-self arcane-eye aura-of-life beacon-of-hope bless blight blur
 burning-hands charm-monster chill-touch chromatic-orb command commune cone-of-cold cure-wounds
 dancing-lights darkness death-ward detect-magic dispel-magic divine-smite dragons-breath druidcraft
 faerie-fire false-life fear find-familiar find-steed fire-bolt fire-shield fireball flame-strike fly
 fog-cloud freedom-of-movement geas greater-restoration guardian-of-faith hellish-rebuke hold-person
 hunters-mark ice-storm insect-plague legend-lore lesser-restoration lightning-bolt longstrider
 mass-cure-wounds mass-healing-word mending minor-illusion misty-step pass-without-trace poison-spray
 polymorph prestidigitation protection-from-evil-and-good ray-of-enfeeblement ray-of-frost
 ray-of-sickness revivify scorching-ray shield-of-faith shocking-grasp sleep sleet-storm speak-with-animals
 stinking-cloud suggestion summon-dragon thaumaturgy tree-stride wall-of-fire wall-of-stone web wish
 zone-of-truth`.trim().split(/\s+/);
 assert.equal(reserved.length,79);
 for(const slug of reserved)assert.ok(byId.has('srd:spell:'+slug),slug);

 const initiate=p.feats.find(f=>f.name==='Magic Initiate');
 for(const list of ['cleric','druid','wizard']) {
  const choices=initiate.choices.filter(c=>c.spellListId==='srd:spell-list:'+list);
  assert.deepEqual(choices.map(c=>[c.count,c.spellLevelMinimum,c.spellLevelMaximum]),[[2,0,0],[1,1,1]]);
  for(const c of choices)assert.deepEqual(c.prerequisites,[{kind:'option',targetId:c.spellListId}]);
 }
});

// Header fields and mechanical text independently checked against the supplied SRD.
const spellSamples = [
 ['Acid Splash',0,'Evocation','Action','60 feet',['V','S'],'','Instantaneous',false,false,['sorcerer','wizard'],/5-foot-radius Sphere.*Dexterity saving throw or take 1d6 Acid damage/],
 ['Alarm',1,'Abjuration','1 minute or Ritual','30 feet',['V','S','M'],'a bell and silver wire','8 hours',false,true,['ranger','wizard'],/Mental Alarm.*within 1 mile.*awakens you/],
 ['Aid',2,'Abjuration','Action','30 feet',['V','S','M'],'a strip of white cloth','8 hours',false,false,['bard','cleric','druid','paladin','ranger'],/up to three creatures.*maximum and current Hit Points increase by 5/],
 ['Fireball',3,'Evocation','Action','150 feet',['V','S','M'],'a ball of bat guano and sulfur','Instantaneous',false,false,['sorcerer','wizard'],/20-foot-radius Sphere.*8d6 Fire damage/],
 ['Dimension Door',4,'Conjuration','Action','500 feet',['V'],'','Instantaneous',false,false,['bard','sorcerer','warlock','wizard'],/each take 4d6 Force damage, and the teleportation fails/],
 ['Greater Restoration',5,'Abjuration','Action','Touch',['V','S','M'],'diamond dust worth 100+ GP, which the spell consumes','Instantaneous',false,false,['bard','cleric','druid','paladin','ranger'],/1 Exhaustion level.*Charmed or Petrified/],
 ['Heal',6,'Abjuration','Action','60 feet',['V','S'],'','Instantaneous',false,false,['cleric','druid'],/restoring 70 Hit Points.*Blinded, Deafened, and Poisoned/],
 ['Resurrection',7,'Necromancy','1 hour','Touch',['V','S','M'],'a diamond worth 1,000+ GP, which the spell consumes','Instantaneous',false,false,['bard','cleric'],/no more than a century.*−4 penalty to D20 Tests/],
 ['Sunburst',8,'Evocation','Action','150 feet',['V','S','M'],'a piece of sunstone','Instantaneous',false,false,['cleric','druid','sorcerer','wizard'],/60-foot-radius Sphere.*12d6 Radiant damage/],
 ['Wish',9,'Conjuration','Action','Self',['V'],'','Instantaneous',false,false,['sorcerer','wizard'],/spell of level 8 or lower.*33 percent chance/]
];
for(const [name,...expected] of spellSamples)test(`SRD spell spot-check: ${name}`,()=>{
 const s=assemblePack().spells.find(s=>s.name===name);
 const pattern=expected.pop(),classes=expected.pop();
 assert.deepEqual([s.level,s.school,s.castingTime,s.range,s.components,s.materialComponents,s.duration,s.concentration,s.ritual],expected);
 assert.deepEqual(s.classIds,classes.map(c=>'srd:class:'+c));assert.match(s.description,pattern);
});

test('spell upgrades, concentration, reaction triggers and tabular descriptions survive extraction',()=>{
 const p=assemblePack(),spell=name=>p.spells.find(s=>s.name===name);
 assert.equal(spell('Acid Splash').cantripUpgrade,'The damage increases by 1d6 when you reach levels 5 (2d6), 11 (3d6), and 17 (4d6).');
 assert.equal(spell('Aid').higherLevel,'Each target’s Hit Points increase by 5 for each spell slot level above 2.');
 assert.equal(spell('Fireball').higherLevel,'The damage increases by 1d6 for each spell slot level above 3.');
 assert.equal(spell('Heal').higherLevel,'The healing increases by 10 for each spell slot level above 6.');
 assert.equal(spell('Guidance').concentration,true);
 assert.equal(spell('Guidance').duration,'Concentration, up to 1 minute');
 assert.match(spell('Guidance').description,/choose a skill.*adds 1d4/);
 assert.match(spell('Shield').castingTime,/Reaction.*hit by an attack.*Magic Missile/);
 assert.match(spell('Teleport').description,/Very familiar\s+01–05\s+06–13\s+14–24\s+25–00/);
 assert.match(spell('Reincarnate').description,/2\s+Dragonborn\s+7\s+Halfling/);
 assert.match(spell('Find Steed').description,/Str 18\s+\+4\s+\+4\s+Dex 12\s+\+1\s+\+1\s+Con 14\s+\+2\s+\+2/);
 assert.match(spell('Summon Dragon').description,/Breath Weapon/);
 assert.doesNotMatch(spell('Summon Dragon').higherLevel,/Draconic Spirit/);
});

for(const [name,mutate] of [
 ['spell level',s=>s.level=10],['school',s=>s.school='Unknown'],
 ['material text',s=>s.materialComponents=''],['component',s=>s.components=['X']],
 ['concentration flag',s=>s.concentration='yes'],['ritual flag',s=>s.ritual=0],
 ['real class',s=>s.classIds=['srd:skill:arcana']],['real spell list',s=>s.spellListIds=['srd:class:wizard']],
 ['source',s=>delete s.source.reference],['description',s=>s.description='']
])test(`reject invalid ${name}`,()=>{
 const p=assemblePack();mutate(p.spells[0]);assert.throws(()=>validatePack(p),/Invalid spell/);
});

test('Evocation Savant and Spell Mastery restrict their resolved spell pools',()=>{
 const p=assemblePack();
 const savant=p.subclasses.find(s=>s.name==='Evoker').progression[0].choices[0];
 assert.ok(savant.optionIds.includes('srd:spell:magic-missile'));
 assert.ok(!savant.optionIds.includes('srd:spell:alarm'));
 const mastery=p.classes.find(c=>c.name==='Wizard').progression[17].choices.filter(c=>c.id.includes('spell-mastery-'));
 assert.equal(mastery.length,2);
 assert.ok(mastery[0].optionIds.includes('srd:spell:detect-magic'));
 assert.ok(!mastery[0].optionIds.includes('srd:spell:shield'));
 assert.ok(!mastery[1].optionIds.includes('srd:spell:misty-step'));
 savant.optionIds.push('srd:spell:alarm');
 assert.throws(()=>validatePack(p),/Invalid spell choice/);
});

test('slice 4 inventories and every mastery choice resolve without equipment grants', () => {
 const p=assemblePack(), weapons=p.options.filter(o=>o.kind==='weapon');
 assert.equal(p.revision,'5.2.1-task065'); assert.deepEqual(p.incompleteSlices,[]);
 assert.equal(weapons.length,38);
 assert.deepEqual(['Simple','Martial'].flatMap(category=>['Melee','Ranged'].map(weaponType=>
  weapons.filter(w=>w.category===category && w.weaponType===weaponType).length)),[10,4,18,6]);
 const masteries=p.options.filter(o=>o.kind==='mastery-property');
 assert.deepEqual(masteries.map(o=>o.name),['Cleave','Graze','Nick','Push','Sap','Slow','Topple','Vex']);
 for(const m of masteries) {assert.equal(m.source.page,90);assert.ok(m.description.length>100);}
 for(const w of weapons) {
  assert.equal(w.id,'srd:weapon:'+w.name.toLowerCase().replaceAll(' ','-'));
  assert.equal(w.source.page,91);assert.ok(masteries.some(m=>m.id===w.masteryPropertyId));
  assert.deepEqual(w.grants.map(g=>[g.kind,g.targetId,g.value]),[['mastery',w.id,true]]);
  assert.deepEqual(w.choices,[]);
 }
 let count=0;
 for(const c of p.classes) for(const row of c.progression) for(const choice of row.choices.filter(x=>x.kind==='mastery')) {
  count++;assert.equal(choice.selectionMode,'total');
  assert.deepEqual(choice.optionIds,weapons.filter(w=>c.name!=='Barbarian'||w.weaponType==='Melee').map(w=>w.id));
  if(c.name==='Barbarian') assert.equal(choice.meleeOnly,true);
  if(['Rogue','Paladin','Ranger'].includes(c.name)) assert.equal(choice.requiresProficiency,true);
 }
 assert.equal(count,100);
 function walk(v) {
  if(!v || typeof v!=='object') return;
  assert.equal('pendingOptions' in v,false);
  if(v.choices) for(const c of v.choices) assert.ok(Array.isArray(c.optionIds));
  Object.values(v).forEach(x=>Array.isArray(x)?x.forEach(walk):walk(x));
 }
 walk(p);
});

test('all Wild Shape levels use the SRD Beast Shapes table (p. 42)', () => {
 const p=assemblePack(), beasts=p.options.filter(o=>o.kind==='beast');
 assert.equal(beasts.length,65);
 assert.equal(beasts.filter(b=>b.speeds.fly>0).length,11);
 for(const b of beasts) {
  assert.equal(b.id,'srd:beast:'+b.name.toLowerCase().replaceAll(' ','-'));
  assert.ok(b.challengeRating<=1);assert.equal(b.creatureType,'Beast');
  assert.ok((b.source.page>=344 && b.source.page<=364) || (b.name==='Giant Fly' && b.source.page===222));
  assert.ok(!b.name.startsWith('Swarm'));
 }
 const druid=p.classes.find(c=>c.name==='Druid'); let count=0;
 for(const row of druid.progression) {
  const choice=row.choices.find(c=>c.label==='Wild Shape Known Forms');
  if(row.level===1) {assert.equal(choice,undefined);continue;}
  count++; const tier=row.level<4?0:row.level<8?1:2;
  assert.equal(choice.count,[4,6,8][tier]);
  assert.equal(choice.maximumChallengeRating,[0.25,0.5,1][tier]);
  assert.equal(choice.allowFlySpeed,tier===2);assert.equal(choice.selectionMode,'total');
  assert.equal(choice.replacement,'oneOnLongRest');
  assert.equal(choice.optionIds.length,[39,46,65][tier]);
  assert.deepEqual(choice.optionIds,beasts.filter(b=>b.challengeRating<=[0.25,0.5,1][tier] &&
   (tier===2 || b.speeds.fly===0)).map(b=>b.id));
 }
 assert.equal(count,19);
});

test('weapon spot-checks against SRD 5.2.1 Weapons table p. 91', () => {
 const p=assemblePack();const weapon=name=>p.options.find(o=>o.kind==='weapon' && o.name===name);
 const dagger=weapon('Dagger');
 assert.deepEqual([dagger.category,dagger.weaponType,dagger.damage,dagger.damageType,dagger.masteryPropertyId],
  ['Simple','Melee','1d4','Piercing','srd:mastery-property:nick']);
 assert.deepEqual(dagger.properties,[{name:'Finesse'},{name:'Light'},{name:'Thrown',range:{normal:20,long:60,unit:'ft'}}]);
 assert.deepEqual(dagger.cost,{amount:2,currency:'GP'});assert.equal(dagger.weight.amount,1);
 const trident=weapon('Trident');
 assert.deepEqual([trident.category,trident.weaponType,trident.damage,trident.damageType,trident.masteryPropertyId],
  ['Martial','Melee','1d8','Piercing','srd:mastery-property:topple']);
 assert.deepEqual(trident.properties,[{name:'Thrown',range:{normal:20,long:60,unit:'ft'}},{name:'Versatile',damage:'1d10'}]);
 assert.deepEqual(trident.cost,{amount:5,currency:'GP'});assert.equal(trident.weight.amount,4);
 const musket=weapon('Musket');
 assert.deepEqual([musket.category,musket.weaponType,musket.damage,musket.damageType,musket.masteryPropertyId],
  ['Martial','Ranged','1d12','Piercing','srd:mastery-property:slow']);
 assert.deepEqual(musket.properties,[{name:'Ammunition',range:{normal:40,long:120,unit:'ft'},ammunition:'Bullet'},{name:'Loading'},{name:'Two-Handed'}]);
 assert.deepEqual(musket.cost,{amount:500,currency:'GP'});assert.equal(musket.weight.amount,10);
 assert.deepEqual(weapon('Lance').properties.at(-1),{name:'Two-Handed',unlessMounted:true});
 assert.equal(weapon('Dart').weight.amount,0.25);assert.equal(weapon('Sling').weight.amount,0);
 for(const name of ['Light Crossbow','Heavy Crossbow','Longbow']) assert.equal(weapon(name).properties.at(-1).name,'Two-Handed');
});

for(const [name,size,cr,speeds,page] of [
 ['Giant Fly','Large',0,{walk:30,fly:60,swim:0},222],
 ['Ape','Medium',0.5,{walk:30,fly:0,swim:0,climb:30},344],
 ['Bat','Tiny',0,{walk:5,fly:30,swim:0},345],
 ['Black Bear','Medium',0.5,{walk:30,fly:0,swim:30,climb:30},345],
 ['Giant Octopus','Large',1,{walk:10,fly:0,swim:60},352],
 ['Wolf','Medium',0.25,{walk:40,fly:0,swim:0},364]
]) test(`beast spot-check: ${name} (SRD p. ${page})`,()=>{
 const beast=assemblePack().options.find(o=>o.kind==='beast' && o.name===name);
 assert.deepEqual([beast.size,beast.challengeRating,beast.speeds,beast.source.page],[size,cr,speeds,page]);
});

for(const [name,mutate,pattern] of [
 ['pending exemption even with incomplete slice',p=>{p.incompleteSlices=['weapons'];const c=p.classes[0].progression[0].choices[0];c.pendingOptions='weapons';delete c.optionIds;},/Missing choice|Unresolved pending/],
 ['ranged Barbarian mastery',p=>p.classes.find(c=>c.name==='Barbarian').progression[0].choices[0].optionIds.push('srd:weapon:musket'),/Invalid mastery/],
 ['non-weapon mastery',p=>p.classes[0].progression[0].choices[0].optionIds[0]='srd:beast:rat',/Invalid mastery/],
 ['flying low-level form',p=>p.classes.find(c=>c.name==='Druid').progression[1].choices.find(c=>c.creatureType==='Beast').optionIds.push('srd:beast:bat'),/Invalid beast choice/],
 ['excess CR form',p=>p.classes.find(c=>c.name==='Druid').progression[1].choices.find(c=>c.creatureType==='Beast').optionIds.push('srd:beast:ape'),/Invalid beast choice/],
 ['weapon equipment grant',p=>p.options.find(o=>o.kind==='weapon').grants[0].kind='weapon',/Invalid weapon entry/],
 ['weapon range',p=>p.options.find(o=>o.name==='Dagger'&&o.kind==='weapon').properties[2].range.long=1,/Invalid weapon entry/],
 ['beast speed',p=>p.options.find(o=>o.kind==='beast').speeds.walk=-1,/Invalid beast entry/],
 ['mastery property type',p=>p.options.find(o=>o.kind==='weapon').masteryPropertyId='srd:beast:rat',/Invalid weapon entry/]
]) test(`slice 4 rejects ${name}`,()=>{const p=assemblePack();mutate(p);assert.throws(()=>validatePack(p),pattern);});

// ---- TASK-052 slice-2 review fixes (findings 1-9) ----
const reviewPack = () => assemblePack();
const cls = (p, id) => p.classes.find(c => c.id === `srd:class:${id}`);
const opt = (p, id) => p.options.find(o => o.id === id);
const allChoices = row => row.choices || [];

test('review fix 1: Bard Magical Secrets opens Cleric, Druid and Wizard lists from level 10', () => {
    const bard = cls(reviewPack(), 'bard');
    const prepared = level => allChoices(bard.progression[level - 1]).find(c => c.id === `srd:choice:bard-${level}-prepared-spells`);
    assert.ok(!prepared(9).optionIds.includes('srd:spell:fireball'));
    for (const level of [10, 14, 20]) {
        const c = prepared(level);
        assert.deepEqual(c.spellListIds, ['srd:spell-list:bard', 'srd:spell-list:cleric', 'srd:spell-list:druid', 'srd:spell-list:wizard']);
        assert.ok(c.optionIds.includes('srd:spell:fireball'), `level ${level}`);
    }
});

test('review fix 2: invocation benefits carry their choices and grants', () => {
    const p = reviewPack();
    const lessons = opt(p, 'srd:option:invocation-lessons-of-the-first-ones').choices[0];
    assert.equal(lessons.kind, 'feat');
    assert.deepEqual(lessons.optionIds, p.feats.filter(f => f.category === 'Origin').map(f => f.id));
    const [cantrips, rituals] = opt(p, 'srd:option:invocation-pact-of-the-tome').choices;
    assert.equal(cantrips.count, 3); assert.equal(rituals.count, 2);
    assert.ok(cantrips.optionIds.includes('srd:spell:fire-bolt'));
    assert.ok(rituals.optionIds.length > 0);
    assert.ok(rituals.optionIds.every(id => { const s = p.spells.find(x => x.id === id); return s.ritual && s.level === 1; }));
    const chain = opt(p, 'srd:option:invocation-pact-of-the-chain').grants[0];
    assert.equal(chain.targetId, 'srd:spell:find-familiar');
    assert.equal(chain.value.atWill, true);
});

test('review fixes 3 and 4: Wizard Spell Mastery, Signature Spells and cantrip replacement', () => {
    const wizard = cls(reviewPack(), 'wizard');
    assert.equal(wizard.spellcasting.cantripReplacement, 'oneOnLongRest');
    const mastery = allChoices(wizard.progression[17]).filter(c => /spell-mastery/.test(c.id));
    assert.equal(mastery.length, 2);
    for (const c of mastery) assert.deepEqual([c.selectedSpellGrant.alwaysPrepared, c.selectedSpellGrant.countsAgainstPreparedSpells, c.selectedSpellGrant.atWill], [true, false, true]);
    const signature = allChoices(wizard.progression[19]).find(c => /signature-spells/.test(c.id)).selectedSpellGrant;
    assert.deepEqual([signature.freeUses, signature.recharge, signature.freeCastLevel, signature.alwaysPrepared], [1, 'shortOrLongRest', 3, true]);
});

test('review fixes 5 and 6: invocation cantrip prerequisites and repeatable selections', () => {
    const p = reviewPack();
    const damaging = ['srd:spell:chill-touch', 'srd:spell:eldritch-blast', 'srd:spell:poison-spray', 'srd:spell:true-strike'];
    for (const [name, description, nested] of [
        ['agonizing-blast', 'a Warlock Cantrip That Deals Damage', damaging],
        ['eldritch-spear', 'a Warlock Cantrip That Deals Damage', ['srd:spell:eldritch-blast', 'srd:spell:poison-spray']],
        ['repelling-blast', 'a Warlock Cantrip That Deals Damage via an Attack Roll', damaging]]) {
        const o = opt(p, `srd:option:invocation-${name}`);
        const pre = o.prerequisites.find(x => x.kind === 'knowsSpell');
        assert.equal(pre.description, description); assert.deepEqual(pre.spellIds, damaging);
        assert.ok(!o.prerequisites.some(x => x.kind === 'proficiency'));
        assert.deepEqual(o.choices[0].optionIds, nested);
        assert.equal(o.choices[0].distinctAcrossRepeats, true);
    }
    const warlock = cls(p, 'warlock');
    const invocationChoices = warlock.progression.flatMap(allChoices).filter(c => /eldritch-invocations/.test(c.id));
    assert.ok(invocationChoices.length > 0);
    assert.ok(invocationChoices.every(c => c.duplicatePolicy === 'excludeUnlessRepeatable'));
    const bad = structuredClone(p);
    opt(bad, 'srd:option:invocation-agonizing-blast').prerequisites.push({ kind: 'knowsSpell', spellIds: [] });
    assert.throws(() => validatePack(bad), /knowsSpell/);
    const unknown = structuredClone(p);
    opt(unknown, 'srd:option:invocation-agonizing-blast').prerequisites.push({ kind: 'knowsCantripThatDealsDamage' });
    assert.throws(() => validatePack(unknown), /Unknown predicate/);
    const ritual = structuredClone(p);
    opt(ritual, 'srd:option:invocation-pact-of-the-tome').choices[1].optionIds.push('srd:spell:magic-missile');
    assert.throws(() => validatePack(ritual), /Invalid spell choice/);
});

test('review fix 7: spellcasting descriptions are complete and free of table debris', () => {
    const p = reviewPack();
    const desc = (c, id) => cls(p, c).progression[0].features.find(f => f.id === id).description;
    const checks = [
        ['sorcerer', 'srd:feature:sorcerer-1-spellcasting', 'Spellcasting Focus. You can use an Arcane Focus as a Spellcasting Focus for your Sorcerer spells.'],
        ['warlock', 'srd:feature:warlock-1-pact-magic', 'Spellcasting Focus. You can use an Arcane Focus as a Spellcasting Focus for your Warlock spells.'],
        ['warlock', 'srd:feature:warlock-1-eldritch-invocations', 'You can’t pick the same invocation more than once unless its description says otherwise.'],
        ['wizard', 'srd:feature:wizard-1-spellcasting', 'Changing Your Prepared Spells. Whenever you finish a Long Rest']];
    for (const [c, id, text] of checks) {
        const d = desc(c, id);
        assert.ok(d.includes(text), id);
        assert.ok(!/——|Proficiency Bonus|Class Features|Spell Slots per Spell Level/.test(d), id);
    }
});

test('review fix 8: Font of Magic carries the Creating Spell Slots table', () => {
    const font = cls(reviewPack(), 'sorcerer').progression[1].features.find(f => f.name === 'Font of Magic');
    assert.deepEqual(font.creatingSpellSlots.map(r => [r.slotLevel, r.sorceryPointCost, r.minimumSorcererLevel]),
        [[1, 2, 2], [2, 3, 3], [3, 5, 5], [4, 6, 7], [5, 7, 9]]);
    assert.match(font.description, /Creating Spell Slots table:/);
});

test('review fix 9: Evocation Savant adds a free Evocation spell at each new slot level', () => {
    const p = reviewPack();
    const evoker = p.subclasses.find(s => s.id === 'srd:subclass:evoker');
    assert.equal(evoker.bookRules, undefined);
    for (const [level, slot] of [[5, 3], [7, 4], [9, 5], [11, 6], [13, 7], [15, 8], [17, 9]]) {
        const c = evoker.progression.find(r => r.level === level).choices.find(x => x.id === `srd:choice:evoker-${level}-evocation-savant`);
        assert.deepEqual([c.count, c.school, c.spellLevelMaximum, c.selectionMode], [1, 'Evocation', slot, 'book']);
        assert.ok(c.optionIds.every(id => p.spells.find(s => s.id === id).school === 'Evocation'));
    }
});

test('every class offers its subclass at its subclass level (TASK-056)', () => {
  const p = assemblePack();
  for (const cls of p.classes) {
    const row = cls.progression.find(r => r.level === cls.subclassLevel);
    const choice = (row.choices || []).find(c => c.kind === 'subclass');
    assert.ok(choice, `${cls.name} offers a subclass at level ${cls.subclassLevel}`);
    assert.ok(choice.optionIds.length && choice.optionIds.every(id => p.subclasses.some(s => s.id === id && s.classId === cls.id)),
      `${cls.name}'s subclass options are its own subclasses`);
  }
});
