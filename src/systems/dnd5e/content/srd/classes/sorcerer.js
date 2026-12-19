module.exports = {
  "id": "srd:class:sorcerer",
  "name": "Sorcerer",
  "hitDie": 6,
  "primary": [
    "CHA"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "CON",
    "CHA"
  ],
  "minStats": {
    "CHA": 13
  },
  "desc": "Innate spellcasters whose magic flows from their bloodline or a wild event.",
  "description": "As a Sorcerer, you gain the following class features when you reach the specified Sorcerer levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 65–69"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:draconic-sorcery"
  ],
  "choices": [
    {
      "id": "srd:choice:sorcerer-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:skill:arcana",
        "srd:skill:deception",
        "srd:skill:insight",
        "srd:skill:intimidation",
        "srd:skill:persuasion",
        "srd:skill:religion"
      ]
    }
  ],
  "grants": [
    {
      "id": "srd:grant:sorcerer-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:sorcerer-save-con",
      "kind": "save",
      "targetId": null,
      "value": "CON"
    },
    {
      "id": "srd:grant:sorcerer-save-cha",
      "kind": "save",
      "targetId": null,
      "value": "CHA"
    }
  ],
  "spellcasting": {
    "ability": "CHA",
    "spellListId": "srd:spell-list:sorcerer",
    "focus": "Arcane Focus",
    "preparation": "Prepare Sorcerer spells of levels for which you have spell slots, up to the preparedSpells total. Whenever you gain a Sorcerer level, you can replace one prepared spell with another Sorcerer spell for which you have spell slots.",
    "knownSpells": 0,
    "bookSpells": 0,
    "deferredSpellChoices": true,
    "slotRecovery": "longRest",
    "cantripReplacement": "oneOnClassLevelGain"
  },
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:sorcerer-1-spellcasting",
          "name": "Spellcasting",
          "description": "Drawing from your innate magic, you can cast spells. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Sorcerer spells, which appear in the Sorcerer spell list later in the class’s description. Cantrips. You know four Sorcerer cantrips of your choice. Light, Prestidigitation, Shocking Grasp, and Sorcerous Burst are recommended. Whenever you gain a Sorcerer level, you can replace one of your cantrips from this feature with another Sorcerer cantrip of your choice. When you reach Sorcerer levels 4 and 10, you learn another Sorcerer cantrip of your choice, as shown in the Cantrips column of the Sorcerer Features table. Spell Slots. The Sorcerer Features table shows how many spell slots you have to cast your level 1+ Sorcerer Features Proficiency Sorcery Level Bonus Class Features Points 1 +2 Spellcasting, — Innate Sorcery 2 +2 Font of Magic, 2 Metamagic 3 +2 Sorcerer Subclass 3 4 +2 Ability Score 4 Improvement 5 +3 Sorcerous 5 Restoration 6 +3 Subclass feature 6 7 +3 Sorcery Incarnate 7 8 +3 Ability Score 8 Improvement 9 +4 — 9 10 +4 Metamagic 10 11 +4 — 11 12 +4 Ability Score 12 Improvement 13 +5 — 13 14 +5 Subclass feature 14 15 +5 — 15 16 +5 Ability Score 16 Improvement 17 +6 Metamagic 17 18 +6 Subclass feature 18 19 +6 Epic Boon 19 20 +6 Arcane Apotheosis 20 spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Sorcerer spells. Burning Hands and Detect Magic are recommended. The number of spells on your list increases as you gain Sorcerer levels, as shown in the Prepared Spells column of the Sorcerer Features table. Whenever that number increases, choose additional Sorcerer spells until the number of spells on your list matches the number in the Sorcerer Features table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Sorcerer, your list of prepared spells can include six Sorcerer spells of level 1 or 2 in any combination. If another Sorcerer feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Sorcerer spells for you. Changing Your Prepared Spells."
        },
        {
          "id": "srd:feature:sorcerer-1-innate-sorcery",
          "name": "Innate Sorcery",
          "description": "An event in your past left an indelible mark on you, infusing you with simmering magic. As a Bonus Action, you can unleash that magic for 1 minute, during which you gain the following benefits: • The spell save DC of your Sorcerer spells increases by 1. • You have Advantage on the attack rolls of Sorcerer spells you cast. You can use this feature twice, and you regain all expended uses of it when you finish a Long Rest."
        }
      ],
      "columns": {
        "sorceryPoints": 0,
        "cantrips": 4,
        "preparedSpells": 2,
        "spellSlots": {
          "1": 2,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:sorcerer-1-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        }
      ],
      "spellSlots": {
        "1": 2,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 4,
      "preparedSpells": 2
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:sorcerer-2-font-of-magic",
          "name": "Font of Magic",
          "description": "You can tap into the wellspring of magic within yourself. This wellspring is represented by Sorcery Points, which allow you to create a variety of magical effects. You have 2 Sorcery Points, and you gain more as you reach higher levels, as shown in the Sorcery Points column of the Sorcerer Features table. You can’t have more Sorcery Points than the number shown in the table for your level. You regain all expended Sorcery Points when you finish a Long Rest. You can use your Sorcery Points to fuel the options below, along with other features, such as Metamagic, that use those points. Converting Spell Slots to Sorcery Points. You can expend a spell slot to gain a number of Sorcery Points equal to the slot’s level (no action required). Creating Spell Slots. As a Bonus Action, you can transform unexpended Sorcery Points into one spell slot. The Creating Spell Slots table shows the cost of creating a spell slot of a given level, and it lists the minimum Sorcerer level you must be to create a slot. You can create a spell slot no higher than level 5. Any spell slot you create with this feature vanishes when you finish a Long Rest."
        },
        {
          "id": "srd:feature:sorcerer-2-metamagic",
          "name": "Metamagic",
          "description": "Because your magic flows from within, you can alter your spells to suit your needs; you gain two Metamagic options of your choice from “Metamagic Options” later in this class’s description. You use the chosen options to temporarily modify spells you cast. To use an option, you must spend the number of Sorcery Points that it costs. You can use only one Metamagic option on a spell when you cast it unless otherwise noted in one of those options. Whenever you gain a Sorcerer level, you can replace one of your Metamagic options with one you don’t know. You gain two more options at Sorcerer level 10 and two more at Sorcerer level 17."
        }
      ],
      "columns": {
        "sorceryPoints": 2,
        "cantrips": 4,
        "preparedSpells": 4,
        "spellSlots": {
          "1": 3,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-2-metamagic",
          "label": "Metamagic",
          "kind": "feature",
          "count": 2,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:option:metamagic-careful-spell",
            "srd:option:metamagic-distant-spell",
            "srd:option:metamagic-empowered-spell",
            "srd:option:metamagic-extended-spell",
            "srd:option:metamagic-heightened-spell",
            "srd:option:metamagic-quickened-spell",
            "srd:option:metamagic-seeking-spell",
            "srd:option:metamagic-subtle-spell",
            "srd:option:metamagic-transmuted-spell",
            "srd:option:metamagic-twinned-spell"
          ]
        },
        {
          "id": "srd:choice:sorcerer-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 3,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 4,
      "preparedSpells": 4
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:sorcerer-3-sorcerer-subclass",
          "name": "Sorcerer Subclass",
          "description": "You gain a Sorcerer subclass of your choice. The Draconic Sorcery subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Sorcerer levels. For the rest of your career, you gain each of your subclass’s features that are of your Sorcerer level or lower."
        }
      ],
      "columns": {
        "sorceryPoints": 3,
        "cantrips": 4,
        "preparedSpells": 6,
        "spellSlots": {
          "1": 4,
          "2": 2,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:draconic-sorcery"
          ]
        },
        {
          "id": "srd:choice:sorcerer-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 2,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 4,
      "preparedSpells": 6
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:sorcerer-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "sorceryPoints": 4,
        "cantrips": 5,
        "preparedSpells": 7,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-4-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:sorcerer-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:sorcerer-4-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 5,
      "preparedSpells": 7
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:sorcerer-5-sorcerous-restoration",
          "name": "Sorcerous Restoration",
          "description": "When you finish a Short Rest, you can regain expended Sorcery Points, but no more than a number equal to half your Sorcerer level (round down). Once you use this feature, you can’t do so again until you finish a Long Rest."
        }
      ],
      "columns": {
        "sorceryPoints": 5,
        "cantrips": 5,
        "preparedSpells": 9,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 2,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 2,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 5,
      "preparedSpells": 9
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:sorcerer-6-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Sorcerer subclass."
        }
      ],
      "columns": {
        "sorceryPoints": 6,
        "cantrips": 5,
        "preparedSpells": 10,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 5,
      "preparedSpells": 10
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:sorcerer-7-sorcery-incarnate",
          "name": "Sorcery Incarnate",
          "description": "If you have no uses of Innate Sorcery left, you can use it if you spend 2 Sorcery Points when you take the Bonus Action to activate it. In addition, while your Innate Sorcery feature is active, you can use up to two of your Metamagic options on each spell you cast."
        }
      ],
      "columns": {
        "sorceryPoints": 7,
        "cantrips": 5,
        "preparedSpells": 11,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 1,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 1,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 5,
      "preparedSpells": 11
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:sorcerer-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "sorceryPoints": 8,
        "cantrips": 5,
        "preparedSpells": 12,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 2,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-8-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:sorcerer-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 2,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 5,
      "preparedSpells": 12
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "sorceryPoints": 9,
        "cantrips": 5,
        "preparedSpells": 14,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 1,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 1,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 5,
      "preparedSpells": 14
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:sorcerer-10-metamagic",
          "name": "Metamagic",
          "description": "You gain two more Metamagic options."
        }
      ],
      "columns": {
        "sorceryPoints": 10,
        "cantrips": 6,
        "preparedSpells": 15,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-10-metamagic",
          "label": "Metamagic",
          "kind": "feature",
          "count": 2,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:option:metamagic-careful-spell",
            "srd:option:metamagic-distant-spell",
            "srd:option:metamagic-empowered-spell",
            "srd:option:metamagic-extended-spell",
            "srd:option:metamagic-heightened-spell",
            "srd:option:metamagic-quickened-spell",
            "srd:option:metamagic-seeking-spell",
            "srd:option:metamagic-subtle-spell",
            "srd:option:metamagic-transmuted-spell",
            "srd:option:metamagic-twinned-spell"
          ]
        },
        {
          "id": "srd:choice:sorcerer-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:sorcerer-10-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 15
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "sorceryPoints": 11,
        "cantrips": 6,
        "preparedSpells": 16,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 16
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:sorcerer-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "sorceryPoints": 12,
        "cantrips": 6,
        "preparedSpells": 16,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-12-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:sorcerer-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 16
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "sorceryPoints": 13,
        "cantrips": 6,
        "preparedSpells": 17,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 0,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 17
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:sorcerer-14-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Sorcerer subclass."
        }
      ],
      "columns": {
        "sorceryPoints": 14,
        "cantrips": 6,
        "preparedSpells": 17,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 0,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 17
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "sorceryPoints": 15,
        "cantrips": 6,
        "preparedSpells": 18,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 18
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:sorcerer-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "sorceryPoints": 16,
        "cantrips": 6,
        "preparedSpells": 18,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-16-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:sorcerer-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 0
      },
      "cantrips": 6,
      "preparedSpells": 18
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:sorcerer-17-metamagic",
          "name": "Metamagic",
          "description": "You gain two more Metamagic options."
        }
      ],
      "columns": {
        "sorceryPoints": 17,
        "cantrips": 6,
        "preparedSpells": 19,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-17-metamagic",
          "label": "Metamagic",
          "kind": "feature",
          "count": 2,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:option:metamagic-careful-spell",
            "srd:option:metamagic-distant-spell",
            "srd:option:metamagic-empowered-spell",
            "srd:option:metamagic-extended-spell",
            "srd:option:metamagic-heightened-spell",
            "srd:option:metamagic-quickened-spell",
            "srd:option:metamagic-seeking-spell",
            "srd:option:metamagic-subtle-spell",
            "srd:option:metamagic-transmuted-spell",
            "srd:option:metamagic-twinned-spell"
          ]
        },
        {
          "id": "srd:choice:sorcerer-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 19,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 1
      },
      "cantrips": 6,
      "preparedSpells": 19
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:sorcerer-18-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Sorcerer subclass."
        }
      ],
      "columns": {
        "sorceryPoints": 18,
        "cantrips": 6,
        "preparedSpells": 20,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 3,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 20,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 1
      },
      "cantrips": 6,
      "preparedSpells": 20
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:sorcerer-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Dimensional Travel is recommended."
        }
      ],
      "columns": {
        "sorceryPoints": 19,
        "cantrips": 6,
        "preparedSpells": 21,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 3,
          "6": 2,
          "7": 1,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-19-feat",
          "label": "Epic Boon",
          "kind": "feat",
          "count": 1,
          "category": "Epic Boon",
          "optionIds": [
            "srd:feat:boon-of-combat-prowess",
            "srd:feat:boon-of-dimensional-travel",
            "srd:feat:boon-of-fate",
            "srd:feat:boon-of-irresistible-offense",
            "srd:feat:boon-of-spell-recall",
            "srd:feat:boon-of-the-night-spirit",
            "srd:feat:boon-of-truesight"
          ]
        },
        {
          "id": "srd:choice:sorcerer-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 21,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 2,
        "7": 1,
        "8": 1,
        "9": 1
      },
      "cantrips": 6,
      "preparedSpells": 21
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:sorcerer-20-arcane-apotheosis",
          "name": "Arcane Apotheosis",
          "description": "While your Innate Sorcery feature is active, you can use one Metamagic option on each of your turns without spending Sorcery Points on it."
        }
      ],
      "columns": {
        "sorceryPoints": 20,
        "cantrips": 6,
        "preparedSpells": 22,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 3,
          "6": 2,
          "7": 2,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:sorcerer-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 22,
          "spellListId": "srd:spell-list:sorcerer",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 2,
        "7": 2,
        "8": 1,
        "9": 1
      },
      "cantrips": 6,
      "preparedSpells": 22
    }
  ]
};
