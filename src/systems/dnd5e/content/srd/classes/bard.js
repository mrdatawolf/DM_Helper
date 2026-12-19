module.exports = {
  "id": "srd:class:bard",
  "name": "Bard",
  "hitDie": 8,
  "primary": [
    "CHA"
  ],
  "secondary": [
    "DEX"
  ],
  "saves": [
    "DEX",
    "CHA"
  ],
  "minStats": {
    "CHA": 13
  },
  "desc": "Versatile performers who weave magic through art, music, and words.",
  "description": "As a Bard, you gain the following class features when you reach the specified Bard levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 31–35"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:college-of-lore"
  ],
  "choices": [
    {
      "id": "srd:choice:bard-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 3,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:skill:acrobatics",
        "srd:skill:animal-handling",
        "srd:skill:arcana",
        "srd:skill:athletics",
        "srd:skill:deception",
        "srd:skill:history",
        "srd:skill:insight",
        "srd:skill:intimidation",
        "srd:skill:investigation",
        "srd:skill:medicine",
        "srd:skill:nature",
        "srd:skill:perception",
        "srd:skill:performance",
        "srd:skill:persuasion",
        "srd:skill:religion",
        "srd:skill:sleight-of-hand",
        "srd:skill:stealth",
        "srd:skill:survival"
      ]
    },
    {
      "id": "srd:choice:bard-musical-instruments",
      "label": "Tool Proficiencies",
      "kind": "tool",
      "count": 3,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:tool:bagpipes",
        "srd:tool:drum",
        "srd:tool:dulcimer",
        "srd:tool:flute",
        "srd:tool:horn",
        "srd:tool:lute",
        "srd:tool:lyre",
        "srd:tool:pan-flute",
        "srd:tool:shawm",
        "srd:tool:viol"
      ]
    }
  ],
  "grants": [
    {
      "id": "srd:grant:bard-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:bard-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:bard-save-dex",
      "kind": "save",
      "targetId": null,
      "value": "DEX"
    },
    {
      "id": "srd:grant:bard-save-cha",
      "kind": "save",
      "targetId": null,
      "value": "CHA"
    }
  ],
  "spellcasting": {
    "ability": "CHA",
    "spellListId": "srd:spell-list:bard",
    "focus": "Musical Instrument",
    "preparation": "Prepare Bard spells of levels for which you have spell slots, up to the preparedSpells total. Whenever you gain a Bard level, you can replace one prepared spell with another Bard spell for which you have spell slots.",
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
          "id": "srd:feature:bard-1-bardic-inspiration",
          "name": "Bardic Inspiration",
          "description": "You can supernaturally inspire others through words, music, or dance. This inspiration is represented by your Bardic Inspiration die, which is a d6. Using Bardic Inspiration. As a Bonus Action, you can inspire another creature within 60 feet of yourself who can see or hear you. That creature gains one of your Bardic Inspiration dice. A creature can have only one Bardic Inspiration die at a time. Once within the next hour when the creature fails a D20 Test, the creature can roll the Bardic Inspiration die and add the number rolled to the d20, potentially turning the failure into a success. A Bardic Inspiration die is expended when it’s rolled. Number of Uses. You can confer a Bardic Inspiration die a number of times equal to your Charisma modifier (minimum of once), and you regain all expended uses when you finish a Long Rest. At Higher Levels. Your Bardic Inspiration die changes when you reach certain Bard levels, as shown in the Bardic Die column of the Bard Features table. The die becomes a d8 at level 5, a d10 at level 10, and a d12 at level 15."
        },
        {
          "id": "srd:feature:bard-1-spellcasting",
          "name": "Spellcasting",
          "description": "You have learned to cast spells through your bardic arts. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Bard spells, which appear in the Bard spell list later in the class’s description. Cantrips. You know two cantrips of your choice from the Bard spell list. Dancing Lights and Vicious Mockery are recommended. Whenever you gain a Bard level, you can replace one of your cantrips with another cantrip of your choice from the Bard spell list. When you reach Bard levels 4 and 10, you learn another cantrip of your choice from the Bard spell list, as shown in the Cantrips column of the Bard Features table. Spell Slots. The Bard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Bard spell list. Charm Person, Color Spray, Dissonant Whispers, and Healing Word are recommended. The number of spells on your list increases as you gain Bard levels, as shown in the Prepared Spells column of the Bard Features table. Whenever that number increases, choose additional spells from the Bard spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Bard, your list of prepared spells can include six spells of levels 1 and 2 in any combination. If another Bard feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Bard spells for you. Changing Your Prepared Spells. Whenever you gain a Bard level, you can replace one spell on your list with another Bard spell for which you have spell slots. Spellcasting Ability. Charisma is your spellcasting ability for your Bard spells. Spellcasting Focus. You can use a Musical Instrument as a Spellcasting Focus for your Bard spells."
        }
      ],
      "columns": {
        "bardicDie": "d6",
        "cantrips": 2,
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
          "id": "srd:choice:bard-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:bard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:bard-1-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 2,
      "preparedSpells": 4
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:bard-2-expertise",
          "name": "Expertise",
          "description": "You gain Expertise (see “Rules Glossary”) in two of your skill proficiencies of your choice. Performance and Persuasion are recommended if you have proficiency in them. At Bard level 9, you gain Expertise in two more of your skill proficiencies of your choice."
        },
        {
          "id": "srd:feature:bard-2-jack-of-all-trades",
          "name": "Jack of All Trades",
          "description": "You can add half your Proficiency Bonus (round down) to any ability check you make that uses a skill proficiency you lack and that doesn’t otherwise use your Proficiency Bonus. For example, if you make a Strength (Athletics) check and lack Athletics proficiency, you can add half your Proficiency Bonus to the check."
        }
      ],
      "columns": {
        "bardicDie": "d6",
        "cantrips": 2,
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
          "id": "srd:choice:bard-2-expertise",
          "label": "Expertise",
          "kind": "expertise",
          "count": 2,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:expertise:acrobatics",
            "srd:expertise:animal-handling",
            "srd:expertise:arcana",
            "srd:expertise:athletics",
            "srd:expertise:deception",
            "srd:expertise:history",
            "srd:expertise:insight",
            "srd:expertise:intimidation",
            "srd:expertise:investigation",
            "srd:expertise:medicine",
            "srd:expertise:nature",
            "srd:expertise:perception",
            "srd:expertise:performance",
            "srd:expertise:persuasion",
            "srd:expertise:religion",
            "srd:expertise:sleight-of-hand",
            "srd:expertise:stealth",
            "srd:expertise:survival"
          ]
        },
        {
          "id": "srd:choice:bard-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 2,
      "preparedSpells": 5
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:bard-3-bard-subclass",
          "name": "Bard Subclass",
          "description": "You gain a Bard subclass of your choice. The College of Lore subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Bard levels. For the rest of your career, you gain each of your subclass’s features that are of your Bard level or lower."
        }
      ],
      "columns": {
        "bardicDie": "d6",
        "cantrips": 2,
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
          "id": "srd:choice:bard-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:college-of-lore"
          ]
        },
        {
          "id": "srd:choice:bard-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 2,
      "preparedSpells": 6
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:bard-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "bardicDie": "d6",
        "cantrips": 3,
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
          "id": "srd:choice:bard-4-feat",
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
          "id": "srd:choice:bard-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:bard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:bard-4-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 3,
      "preparedSpells": 7
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:bard-5-font-of-inspiration",
          "name": "Font of Inspiration",
          "description": "You now regain all your expended uses of Bardic Inspiration when you finish a Short or Long Rest. In addition, you can expend a spell slot (no action required) to regain one expended use of Bardic Inspiration."
        }
      ],
      "columns": {
        "bardicDie": "d8",
        "cantrips": 3,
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
          "id": "srd:choice:bard-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 3,
      "preparedSpells": 9
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:bard-6-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Bard subclass."
        }
      ],
      "columns": {
        "bardicDie": "d8",
        "cantrips": 3,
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
          "id": "srd:choice:bard-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 3,
      "preparedSpells": 10
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:bard-7-countercharm",
          "name": "Countercharm",
          "description": "You can use musical notes or words of power to disrupt mind-influencing effects. If you or a creature within 30 feet of you fails a saving throw against an effect that applies the Charmed or Frightened condition, you can take a Reaction to cause the save to be rerolled, and the new roll has Advantage."
        }
      ],
      "columns": {
        "bardicDie": "d8",
        "cantrips": 3,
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
          "id": "srd:choice:bard-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 3,
      "preparedSpells": 11
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:bard-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "bardicDie": "d8",
        "cantrips": 3,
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
          "id": "srd:choice:bard-8-feat",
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
          "id": "srd:choice:bard-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 3,
      "preparedSpells": 12
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:bard-9-expertise",
          "name": "Expertise",
          "description": "At Bard level 9, you gain Expertise in two more of your skill proficiencies of your choice."
        }
      ],
      "columns": {
        "bardicDie": "d8",
        "cantrips": 3,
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
          "id": "srd:choice:bard-9-expertise",
          "label": "Expertise",
          "kind": "expertise",
          "count": 2,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:expertise:acrobatics",
            "srd:expertise:animal-handling",
            "srd:expertise:arcana",
            "srd:expertise:athletics",
            "srd:expertise:deception",
            "srd:expertise:history",
            "srd:expertise:insight",
            "srd:expertise:intimidation",
            "srd:expertise:investigation",
            "srd:expertise:medicine",
            "srd:expertise:nature",
            "srd:expertise:perception",
            "srd:expertise:performance",
            "srd:expertise:persuasion",
            "srd:expertise:religion",
            "srd:expertise:sleight-of-hand",
            "srd:expertise:stealth",
            "srd:expertise:survival"
          ]
        },
        {
          "id": "srd:choice:bard-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 3,
      "preparedSpells": 14
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:bard-10-magical-secrets",
          "name": "Magical Secrets",
          "description": "You’ve learned secrets from various magical traditions. Whenever you reach a Bard level (including this level) and the Prepared Spells number in the Bard Features table increases, you can choose any of your new prepared spells from the Bard, Cleric, Druid, and Wizard spell lists, and the chosen spells count as Bard spells for you (see a class’s section for its spell list). In addition, whenever you replace a spell prepared for this class, you can replace it with a spell from those lists."
        }
      ],
      "columns": {
        "bardicDie": "d10",
        "cantrips": 4,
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
          "id": "srd:choice:bard-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:bard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:bard-10-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 15
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "bardicDie": "d10",
        "cantrips": 4,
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
          "id": "srd:choice:bard-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 16
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:bard-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "bardicDie": "d10",
        "cantrips": 4,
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
          "id": "srd:choice:bard-12-feat",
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
          "id": "srd:choice:bard-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 16
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "bardicDie": "d10",
        "cantrips": 4,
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
          "id": "srd:choice:bard-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 17
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:bard-14-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Bard subclass."
        }
      ],
      "columns": {
        "bardicDie": "d10",
        "cantrips": 4,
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
          "id": "srd:choice:bard-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 17
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "bardicDie": "d12",
        "cantrips": 4,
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
          "id": "srd:choice:bard-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 18
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:bard-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "bardicDie": "d12",
        "cantrips": 4,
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
          "id": "srd:choice:bard-16-feat",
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
          "id": "srd:choice:bard-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 18
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [],
      "columns": {
        "bardicDie": "d12",
        "cantrips": 4,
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
          "id": "srd:choice:bard-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 19,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 19
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:bard-18-superior-inspiration",
          "name": "Superior Inspiration",
          "description": "When you roll Initiative, you regain expended uses of Bardic Inspiration until you have two if you have fewer than that."
        }
      ],
      "columns": {
        "bardicDie": "d12",
        "cantrips": 4,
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
          "id": "srd:choice:bard-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 20,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 20
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:bard-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Spell Recall is recommended."
        }
      ],
      "columns": {
        "bardicDie": "d12",
        "cantrips": 4,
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
          "id": "srd:choice:bard-19-feat",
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
          "id": "srd:choice:bard-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 21,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 21
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:bard-20-words-of-creation",
          "name": "Words of Creation",
          "description": "You have mastered two of the Words of Creation: the words of life and death. You therefore always have the Power Word Heal and Power Word Kill spells prepared. When you cast either spell, you can target a second creature with it if that creature is within 10 feet of the first target."
        }
      ],
      "columns": {
        "bardicDie": "d12",
        "cantrips": 4,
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
          "id": "srd:choice:bard-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 22,
          "spellListId": "srd:spell-list:bard",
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
      "cantrips": 4,
      "preparedSpells": 22
    }
  ]
};
