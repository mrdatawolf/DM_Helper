module.exports = {
  "id": "srd:class:cleric",
  "name": "Cleric",
  "hitDie": 8,
  "primary": [
    "WIS"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "WIS",
    "CHA"
  ],
  "minStats": {
    "WIS": 13
  },
  "desc": "Divine servants who draw power from devotion to a deity or cosmic force.",
  "description": "As a Cleric, you gain the following class features when you reach the specified Cleric levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 36–40"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:life-domain"
  ],
  "choices": [
    {
      "id": "srd:choice:cleric-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:skill:history",
        "srd:skill:insight",
        "srd:skill:medicine",
        "srd:skill:persuasion",
        "srd:skill:religion"
      ]
    }
  ],
  "grants": [
    {
      "id": "srd:grant:cleric-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:cleric-armor-medium",
      "kind": "armor",
      "targetId": null,
      "value": "Medium"
    },
    {
      "id": "srd:grant:cleric-armor-shields",
      "kind": "armor",
      "targetId": null,
      "value": "Shields"
    },
    {
      "id": "srd:grant:cleric-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:cleric-save-wis",
      "kind": "save",
      "targetId": null,
      "value": "WIS"
    },
    {
      "id": "srd:grant:cleric-save-cha",
      "kind": "save",
      "targetId": null,
      "value": "CHA"
    }
  ],
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:cleric-1-spellcasting",
          "name": "Spellcasting",
          "description": "You have learned to cast spells through prayer and meditation. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Cleric spells, which appear on the Cleric spell list later in the class’s description. Cantrips. You know three cantrips of your choice from the Cleric spell list. Guidance, Sacred Flame, and Thaumaturgy are recommended. Whenever you gain a Cleric level, you can replace one of your cantrips with another cantrip of your choice from the Cleric spell list. When you reach Cleric levels 4 and 10, you learn another cantrip of your choice from the Cleric spell list, as shown in the Cantrips column of the Cleric Features table. Spell Slots. The Cleric Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Cleric spell list. Bless, Cure Wounds, Guiding Bolt, and Shield of Faith are recommended. The number of spells on your list increases as you gain Cleric levels, as shown in the Prepared Spells column of the Cleric Features table. Whenever that number increases, choose additional spells from the Cleric spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Cleric, your list of prepared spells can include six spells of levels 1 and 2 in any combination. If another Cleric feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Cleric spells for you. Changing Your Prepared Spells. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with other Cleric spells for which you have spell slots. Spellcasting Ability. Wisdom is your spellcasting ability for your Cleric spells. Spellcasting Focus. You can use a Holy Symbol as a Spellcasting Focus for your Cleric spells."
        },
        {
          "id": "srd:feature:cleric-1-divine-order",
          "name": "Divine Order",
          "description": "You have dedicated yourself to one of the following sacred roles of your choice. Protector. Trained for battle, you gain proficiency with Martial weapons and training with Heavy armor. Thaumaturge. You know one extra cantrip from the Cleric spell list. In addition, your mystical connection to the divine gives you a bonus to your Intelligence (Arcana or Religion) checks. The bonus equals your Wisdom modifier (minimum of +1)."
        }
      ],
      "columns": {
        "channelDivinity": 0,
        "cantrips": 3,
        "preparedSpells": 4,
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
          "id": "srd:choice:cleric-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:cleric-1-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 3,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:cleric-1-divine-order",
          "label": "Divine Order",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:option:cleric-protector",
            "srd:option:cleric-thaumaturge"
          ]
        }
      ],
      "cantrips": 3,
      "preparedSpells": 4,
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
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:cleric-2-channel-divinity",
          "name": "Channel Divinity",
          "description": "You can channel divine energy directly from the Outer Planes to fuel magical effects. You start with two such effects: Divine Spark and Turn Undead, each of which is described below. Each time you use this class’s Channel Divinity, choose which Channel Divinity effect from this class to create. You gain additional effect options at higher Cleric levels. You can use this class’s Channel Divinity twice. You regain one of its expended uses when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. You gain additional uses when you reach certain Cleric levels, as shown in the Channel Divinity column of the Cleric Features table. If a Channel Divinity effect requires a saving throw, the DC equals the spell save DC from this class’s Spellcasting feature. Divine Spark. As a Magic action, you point your Holy Symbol at another creature you can see within 30 feet of yourself and focus divine energy at it. Roll 1d8 and add your Wisdom modifier. You either restore Hit Points to the creature equal to that total or force the creature to make a Constitution saving throw. On a failed save, the creature takes Necrotic or Radiant damage (your choice) equal to that total. On a successful save, the creature takes half as much damage (round down). You roll an additional d8 when you reach Cleric levels 7 (2d8), 13 (3d8), and 18 (4d8). Turn Undead. As a Magic action, you present your Holy Symbol and censure Undead creatures. Each Undead of your choice within 30 feet of you must make a Wisdom saving throw. If the creature fails its save, it has the Frightened and Incapacitated conditions for 1 minute. For that duration, it tries to move as far from you as it can on its turns. This effect ends early on the creature if it takes any damage, if you have the Incapacitated condition, or if you die."
        }
      ],
      "columns": {
        "channelDivinity": 2,
        "cantrips": 3,
        "preparedSpells": 5,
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
          "id": "srd:choice:cleric-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 3,
      "preparedSpells": 5,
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
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:cleric-3-cleric-subclass",
          "name": "Cleric Subclass",
          "description": "You gain a Cleric subclass of your choice. The Life Domain subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Cleric levels. For the rest of your career, you gain each of your subclass’s features that are of your Cleric level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 2,
        "cantrips": 3,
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
          "id": "srd:choice:cleric-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 3,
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
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:cleric-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Cleric levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 2,
        "cantrips": 4,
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
          "id": "srd:choice:cleric-4-feat",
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
          "id": "srd:choice:cleric-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:cleric-4-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        }
      ],
      "cantrips": 4,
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
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:cleric-5-sear-undead",
          "name": "Sear Undead",
          "description": "Whenever you use Turn Undead, you can roll a number of d8s equal to your Wisdom modifier (minimum of 1d8) and add the rolls together. Each Undead that fails its saving throw against that use of Turn Undead takes Radiant damage equal to the roll’s total. This damage doesn’t end the turn effect."
        }
      ],
      "columns": {
        "channelDivinity": 2,
        "cantrips": 4,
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
          "id": "srd:choice:cleric-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 4,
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
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:cleric-6-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Cleric subclass of your choice. The Life Domain subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Cleric levels. For the rest of your career, you gain each of your subclass’s features that are of your Cleric level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 4,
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
          "id": "srd:choice:cleric-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 4,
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
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:cleric-7-blessed-strikes",
          "name": "Blessed Strikes",
          "description": "Divine power infuses you in battle. You gain one of the following options of your choice (if you get either option from a Cleric subclass in an older book, use only the option you choose for this feature). Divine Strike. Once on each of your turns when you hit a creature with an attack roll using a weapon, you can cause the target to take an extra 1d8 Necrotic or Radiant damage (your choice). Potent Spellcasting. Add your Wisdom modifier to the damage you deal with any Cleric cantrip."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 4,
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
          "id": "srd:choice:cleric-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:cleric-7-blessed-strikes",
          "label": "Blessed Strikes",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:option:cleric-divine-strike",
            "srd:option:cleric-potent-spellcasting"
          ]
        }
      ],
      "cantrips": 4,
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
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:cleric-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Cleric levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 4,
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
          "id": "srd:choice:cleric-8-feat",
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
          "id": "srd:choice:cleric-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 4,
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
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 4,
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
          "id": "srd:choice:cleric-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 4,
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
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:cleric-10-divine-intervention",
          "name": "Divine Intervention",
          "description": "You can call on your deity or pantheon to intervene on your behalf. As a Magic action, choose any Cleric spell of level 5 or lower that doesn’t require a Reaction to cast. As part of the same action, you cast that spell without expending a spell slot or needing Material components. You can’t use this feature again until you finish a Long Rest."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:cleric-10-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:cleric-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Cleric levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-12-feat",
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
          "id": "srd:choice:cleric-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:cleric-14-improved-blessed-strikes",
          "name": "Improved Blessed Strikes",
          "description": "The option you chose for Blessed Strikes grows more powerful. Divine Strike. The extra damage of your Divine Strike increases to 2d8. Potent Spellcasting. When you cast a Cleric cantrip and deal damage to a creature with it, you can give vitality to yourself or another creature within 60 feet of yourself, granting a number of Temporary Hit Points equal to twice your Wisdom modifier."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:cleric-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Cleric levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-16-feat",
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
          "id": "srd:choice:cleric-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:cleric-17-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Cleric subclass of your choice. The Life Domain subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Cleric levels. For the rest of your career, you gain each of your subclass’s features that are of your Cleric level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 3,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 19,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [],
      "columns": {
        "channelDivinity": 4,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 20,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:cleric-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Fate is recommended."
        }
      ],
      "columns": {
        "channelDivinity": 4,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-19-feat",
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
          "id": "srd:choice:cleric-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 21,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:cleric-20-greater-divine-intervention",
          "name": "Greater Divine Intervention",
          "description": "You can call on even more powerful divine intervention. When you use your Divine Intervention feature, you can choose Wish when you select a spell. If you do so, you can’t use Divine Intervention again until you finish 2d4 Long Rests."
        }
      ],
      "columns": {
        "channelDivinity": 4,
        "cantrips": 5,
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
          "id": "srd:choice:cleric-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 22,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        }
      ],
      "cantrips": 5,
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
      },
      "grants": [
        {
          "id": "srd:grant:cleric-greater-divine-intervention-wish",
          "kind": "spell",
          "targetId": "srd:spell:wish",
          "value": {
            "name": "Wish",
            "availableAtLevel": 20,
            "castingAbility": "WIS",
            "alwaysPrepared": false,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": false,
            "castingFeature": "Greater Divine Intervention",
            "spellSlotRequired": false,
            "materialComponentsRequired": false,
            "recharge": "2d4LongRests",
            "sharesRechargeWith": "Divine Intervention"
          },
          "deferredUntil": "slice3"
        }
      ]
    }
  ],
  "spellcasting": {
    "ability": "WIS",
    "spellListId": "srd:spell-list:cleric",
    "focus": "Holy Symbol",
    "preparation": "Prepare Cleric spells of levels for which you have spell slots, up to the preparedSpells total. Replace any prepared spells on a Long Rest. Always-prepared feature spells do not count toward this total.",
    "knownSpells": 0,
    "bookSpells": 0,
    "deferredSpellChoices": true,
    "slotRecovery": "longRest",
    "cantripReplacement": "oneOnClassLevelGain"
  }
};
