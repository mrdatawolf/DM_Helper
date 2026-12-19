const { test } = require('node:test');
const assert = require('node:assert/strict');
const { assemblePack, validatePack } = require('../src/systems/dnd5e/content');
test('SRD slice integrity and compatibility', () => {
 const p = assemblePack();
 assert.equal(p.species.length, 9); assert.equal(p.backgrounds.length, 4); assert.equal(p.feats.length, 17);
 assert.equal(p.classes.length, 12); assert.equal(p.subclasses.length, 12); assert.deepEqual(p.spells, []);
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
 for(const g of spells) { assert.equal(g.deferredUntil,'slice3'); assert.ok(g.value.name); }
 p.incompleteSlices=p.incompleteSlices.filter(s=>s!=='spells');
 assert.throws(()=>validatePack(p),/Unresolved reference|Invalid deferred spell choice/);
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
   assert.equal(mastery.pendingOptions,'weapons');
   assert.equal(mastery.selectionMode,'total');
   assert.equal('optionIds' in mastery,false);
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
 ['invalid pending marker',p=>p.classes[0].progression[0].choices[0].pendingOptions='spells',/pending mastery|Missing choice/],
 ['invalid pending count',p=>p.classes[0].progression[0].choices[0].count=0,/pending choice options/],
 ['pending non-mastery choice',p=>p.classes[0].progression[0].choices[0].kind='feat',/pending choice options/],
 ['pending options with list',p=>p.classes[0].progression[0].choices[0].optionIds=[],/pending choice options/],
 ['missing pending marker',p=>delete p.classes[0].progression[0].choices[0].pendingOptions,/Missing choice options/],
 ['completed weapon slice with pending choices',p=>p.incompleteSlices=p.incompleteSlices.filter(s=>s!=='weapons'),/pending choice options/]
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
 for(const row of rogue.progression) {const m=row.choices.find(c=>c.kind==='mastery');assert.equal(m.count,2);assert.equal(m.pendingOptions,'weapons');assert.equal(m.requiresProficiency,true);}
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
   assert.equal(r.choices.find(c=>c.kind==='mastery').pendingOptions, 'weapons');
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
 for(const g of grants) {assert.equal(g.deferredUntil,'slice3');assert.equal(g.value.alwaysPrepared,true);assert.equal(g.value.countsAgainstPreparedSpells,false);}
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
test('deferred spell choices require valid counts, eligible lists and an incomplete spell slice',()=>{
 for(const mutate of [c=>c.count=-1,c=>c.spellListId='srd:skill:athletics',c=>c.spellLevelMaximum=10,c=>c.optionIds=[]]) {
  const p=assemblePack();mutate(p.classes.find(c=>c.name==='Paladin').progression[0].choices.find(c=>c.kind==='spell'));
  assert.throws(()=>validatePack(p),/Invalid deferred spell choice/);
 }
 const p=assemblePack();p.incompleteSlices=p.incompleteSlices.filter(s=>s!=='spells');
 assert.throws(()=>validatePack(p),/Invalid deferred spell choice/);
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
 for(const g of grants) {assert.equal(g.deferredUntil,'slice3');assert.equal(g.value.countsAgainstPreparedSpells,false);}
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
