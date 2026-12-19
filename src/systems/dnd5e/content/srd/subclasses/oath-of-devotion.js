module.exports = {
  "id": "srd:subclass:oath-of-devotion",
  "classId": "srd:class:paladin",
  "name": "Oath of Devotion",
  "description": "The Oath of Devotion binds Paladins to the ideals of justice and order. These Paladins meet the archetype of the knight in shining armor. They hold themselves to the highest standards of conduct, and some—for better or worse—hold the rest of the world to the same standards. Many who swear this oath are devoted to gods of law and good and use their gods’ tenets as the measure of personal devotion. Others hold angels as their ideals and incorporate images of angelic wings into their helmets or coats of arms. Let your word be your promise. Protect the weak and never fear to act. Let your honorable deeds be an example.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 56–57"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:oath-of-devotion-3-spells",
          "name": "Oath of Devotion Spells",
          "description": "The magic of your oath ensures you always have certain spells ready; when you reach a Paladin level specified in the Oath of Devotion Spells table, you thereafter always have the listed spells prepared."
        },
        {
          "id": "srd:feature:oath-of-devotion-3-sacred-weapon",
          "name": "Sacred Weapon",
          "description": "When you take the Attack action, you can expend one use of your Channel Divinity to imbue one Melee weapon that you are holding with positive energy. For 10 minutes or until you use this feature again, you add your Charisma modifier to attack rolls you make with that weapon (minimum bonus of +1), and each time you hit with it, you cause it to deal its normal damage type or Radiant damage. The weapon also emits Bright Light in a 20-foot radius and Dim Light 20 feet beyond that. You can end this effect early (no action required). This effect also ends if you aren’t carrying the weapon."
        }
      ],
      "grants": [
        {
          "id": "srd:grant:oath-of-devotion-protection-from-evil-and-good",
          "kind": "spell",
          "targetId": "srd:spell:protection-from-evil-and-good",
          "value": {
            "name": "Protection from Evil and Good",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:oath-of-devotion-shield-of-faith",
          "kind": "spell",
          "targetId": "srd:spell:shield-of-faith",
          "value": {
            "name": "Shield of Faith",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 5,
      "features": [],
      "grants": [
        {
          "id": "srd:grant:oath-of-devotion-aid",
          "kind": "spell",
          "targetId": "srd:spell:aid",
          "value": {
            "name": "Aid",
            "availableAtLevel": 5,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:oath-of-devotion-zone-of-truth",
          "kind": "spell",
          "targetId": "srd:spell:zone-of-truth",
          "value": {
            "name": "Zone of Truth",
            "availableAtLevel": 5,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 7,
      "features": [
        {
          "id": "srd:feature:oath-of-devotion-7-aura-of-devotion",
          "name": "Aura of Devotion",
          "description": "You and your allies have Immunity to the Charmed condition while in your Aura of Protection. If a Charmed ally enters the aura, that condition has no effect on that ally while there."
        }
      ]
    },
    {
      "level": 9,
      "features": [],
      "grants": [
        {
          "id": "srd:grant:oath-of-devotion-beacon-of-hope",
          "kind": "spell",
          "targetId": "srd:spell:beacon-of-hope",
          "value": {
            "name": "Beacon of Hope",
            "availableAtLevel": 9,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:oath-of-devotion-dispel-magic",
          "kind": "spell",
          "targetId": "srd:spell:dispel-magic",
          "value": {
            "name": "Dispel Magic",
            "availableAtLevel": 9,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 13,
      "features": [],
      "grants": [
        {
          "id": "srd:grant:oath-of-devotion-freedom-of-movement",
          "kind": "spell",
          "targetId": "srd:spell:freedom-of-movement",
          "value": {
            "name": "Freedom of Movement",
            "availableAtLevel": 13,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:oath-of-devotion-guardian-of-faith",
          "kind": "spell",
          "targetId": "srd:spell:guardian-of-faith",
          "value": {
            "name": "Guardian of Faith",
            "availableAtLevel": 13,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 15,
      "features": [
        {
          "id": "srd:feature:oath-of-devotion-15-smite-of-protection",
          "name": "Smite of Protection",
          "description": "Your magical smite now radiates protective energy. Whenever you cast Divine Smite, you and your allies have Half Cover while in your Aura of Protection. The aura has this benefit until the start of your next turn."
        }
      ]
    },
    {
      "level": 17,
      "features": [],
      "grants": [
        {
          "id": "srd:grant:oath-of-devotion-commune",
          "kind": "spell",
          "targetId": "srd:spell:commune",
          "value": {
            "name": "Commune",
            "availableAtLevel": 17,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:oath-of-devotion-flame-strike",
          "kind": "spell",
          "targetId": "srd:spell:flame-strike",
          "value": {
            "name": "Flame Strike",
            "availableAtLevel": 17,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 20,
      "features": [
        {
          "id": "srd:feature:oath-of-devotion-20-holy-nimbus",
          "name": "Holy Nimbus",
          "description": "As a Bonus Action, you can imbue your Aura of Protection with holy power, granting the benefits below for 10 minutes or until you end them (no action required). Once you use this feature, you can’t use it again until you finish a Long Rest. You can also restore your use of it by expending a level 5 spell slot (no action required). Holy Ward. You have Advantage on any saving throw you are forced to make by a Fiend or an Undead. Radiant Damage. Whenever an enemy starts its turn in the aura, that creature takes Radiant damage equal to your Charisma modifier plus your Proficiency Bonus. Sunlight. The aura is filled with Bright Light that is sunlight."
        }
      ]
    }
  ]
};
