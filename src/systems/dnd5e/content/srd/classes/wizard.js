module.exports = {
  "id": "srd:class:wizard",
  "name": "Wizard",
  "hitDie": 6,
  "primary": [
    "INT"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "INT",
    "WIS"
  ],
  "minStats": {
    "INT": 13
  },
  "desc": "Scholarly magic-users who master arcane arts through rigorous study.",
  "description": "As a Wizard, you gain the following class features when you reach the specified Wizard levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 77–82"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:evoker"
  ],
  "choices": [
    {
      "id": "srd:choice:wizard-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:skill:arcana",
        "srd:skill:history",
        "srd:skill:insight",
        "srd:skill:investigation",
        "srd:skill:medicine",
        "srd:skill:nature",
        "srd:skill:religion"
      ]
    }
  ],
  "grants": [
    {
      "id": "srd:grant:wizard-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:wizard-save-int",
      "kind": "save",
      "targetId": null,
      "value": "INT"
    },
    {
      "id": "srd:grant:wizard-save-wis",
      "kind": "save",
      "targetId": null,
      "value": "WIS"
    }
  ],
  "spellcasting": {
    "ability": "INT",
    "spellListId": "srd:spell-list:wizard",
    "focus": "Arcane Focus or your spellbook",
    "preparation": "Prepare level 1+ spells from your spellbook, up to the preparedSpells total and of levels for which you have spell slots. You can change your prepared spells when you finish a Long Rest.",
    "knownSpells": 0,
    "bookSpells": 6,
    "deferredSpellChoices": true,
    "slotRecovery": "longRest",
    "cantripReplacement": "oneOnClassLevelGain",
    "spellbook": {
      "startingSpells": 6,
      "startingSpellLevel": 1,
      "spellsPerLevel": 2
    }
  },
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:wizard-1-spellcasting",
          "name": "Spellcasting",
          "description": "As a student of arcane magic, you have learned to cast spells. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Wizard spells, which appear in the Wizard spell list later in the class’s description. Cantrips. You know three Wizard cantrips of your choice. Light, Mage Hand, and Ray of Frost are recommended. Whenever you finish a Long Rest, you can replace one of your cantrips from this feature with another Wizard cantrip of your choice. When you reach Wizard levels 4 and 10, you learn another Wizard cantrip of your choice, as shown in the Cantrips column of the Wizard Features table. Spellbook. Your wizardly apprenticeship culminated in the creation of a unique book: your spellbook. It is a Tiny object that weighs 3 pounds, contains 100 pages, and can be read only by you or someone casting Identify. You determine the book’s appearance and materials, such as a gilt-edged tome or a collection of vellum bound with twine. The book contains the level 1+ spells you know. It starts with six level 1 Wizard spells of your choice. Detect Magic, Feather Fall, Mage Armor, Magic Missile, Sleep, and Thunderwave are recommended. Whenever you gain a Wizard level after 1, add two Wizard spells of your choice to your spellbook. Each of these spells must be of a level for which you have spell slots, as shown in the Wizard Features table. The spells are the culmination of arcane research you do regularly. Spell Slots. The Wizard Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To do so, choose four spells from your spellbook. The chosen spells must be of a level for which you have spell slots. The number of spells on your list increases as you gain Wizard levels, as shown in the Prepared Spells column of the Wizard Features table. Whenever that number increases, choose additional Wizard spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Wizard, your list of prepared spells can include six spells of levels 1 and 2 in any combination, chosen from your spellbook."
        },
        {
          "id": "srd:feature:wizard-1-ritual-adept",
          "name": "Ritual Adept",
          "description": "You can cast any spell as a Ritual if that spell has the Ritual tag and the spell is in your spellbook. You needn’t have the spell prepared, but you must read from the book to cast a spell in this way."
        },
        {
          "id": "srd:feature:wizard-1-arcane-recovery",
          "name": "Arcane Recovery",
          "description": "You can regain some of your magical energy by studying your spellbook. When you finish a Short Rest, you can choose expended spell slots to recover. The spell slots can have a combined level equal to no more than half your Wizard level (round up), and none of the slots can be level 6 or higher. For example, if you’re a level 4 Wizard, you can recover up to two levels’ worth of spell slots, regaining either one level 2 spell slot or two level 1 spell slots. Once you use this feature, you can’t do so again until you finish a Long Rest."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-1-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
        },
        {
          "id": "srd:choice:wizard-1-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 3,
          "spellListId": "srd:spell-list:wizard",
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
      "cantrips": 3,
      "preparedSpells": 4
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:wizard-2-scholar",
          "name": "Scholar",
          "description": "While studying magic, you also specialized in another field of study. Choose one of the following skills in which you have proficiency: Arcana, History, Investigation, Medicine, Nature, or Religion. You have Expertise in the chosen skill."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-2-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-2-scholar",
          "label": "Scholar",
          "kind": "expertise",
          "count": 1,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:expertise:arcana",
            "srd:expertise:history",
            "srd:expertise:investigation",
            "srd:expertise:medicine",
            "srd:expertise:nature",
            "srd:expertise:religion"
          ]
        },
        {
          "id": "srd:choice:wizard-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 3,
      "preparedSpells": 5
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:wizard-3-wizard-subclass",
          "name": "Wizard Subclass",
          "description": "You gain a Wizard subclass of your choice. The Evoker subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Wizard levels. For the rest of your career, you gain each of your subclass’s features that are of your Wizard level or lower."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:evoker"
          ]
        },
        {
          "id": "srd:choice:wizard-3-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 3,
      "preparedSpells": 6
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:wizard-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-4-feat",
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
          "id": "srd:choice:wizard-4-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
        },
        {
          "id": "srd:choice:wizard-4-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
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
      "cantrips": 4,
      "preparedSpells": 7
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:wizard-5-memorize-spell",
          "name": "Memorize Spell",
          "description": "Whenever you finish a Short Rest, you can study your spellbook and replace one of the level 1+ Wizard spells you have prepared for your Spellcasting feature with another level 1+ spell from the book."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-5-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 4,
      "preparedSpells": 9
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:wizard-6-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Wizard subclass."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-6-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 4,
      "preparedSpells": 10
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [],
      "columns": {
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
          "id": "srd:choice:wizard-7-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 4,
      "preparedSpells": 11
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:wizard-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-8-feat",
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
          "id": "srd:choice:wizard-8-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 4,
      "preparedSpells": 12
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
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
          "id": "srd:choice:wizard-9-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 4,
      "preparedSpells": 14
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:wizard-10-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Wizard subclass."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-10-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
        },
        {
          "id": "srd:choice:wizard-10-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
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
      "cantrips": 5,
      "preparedSpells": 15
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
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
          "id": "srd:choice:wizard-11-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 16
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:wizard-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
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
          "id": "srd:choice:wizard-12-feat",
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
          "id": "srd:choice:wizard-12-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 16
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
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
          "id": "srd:choice:wizard-13-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 17
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:wizard-14-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Wizard subclass."
        }
      ],
      "columns": {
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
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:wizard-14-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 18
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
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
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:wizard-15-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 19,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 19
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:wizard-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "cantrips": 5,
        "preparedSpells": 21,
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
          "id": "srd:choice:wizard-16-feat",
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
          "id": "srd:choice:wizard-16-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 21,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 21
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [],
      "columns": {
        "cantrips": 5,
        "preparedSpells": 22,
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
          "id": "srd:choice:wizard-17-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 22,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 22
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:wizard-18-spell-mastery",
          "name": "Spell Mastery",
          "description": "You have achieved such mastery over certain spells that you can cast them at will. Choose a level 1 and a level 2 spell in your spellbook that have a casting time of an action. You always have those spells prepared, and you can cast them at their lowest level without expending a spell slot. To cast either spell at a higher level, you must expend a spell slot. Whenever you finish a Long Rest, you can study your spellbook and replace one of those spells with an eligible spell of the same level from the book."
        }
      ],
      "columns": {
        "cantrips": 5,
        "preparedSpells": 23,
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
          "id": "srd:choice:wizard-18-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-18-spell-mastery-1",
          "label": "Spell Mastery (level 1 spell)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "fromSpellbook": true
        },
        {
          "id": "srd:choice:wizard-18-spell-mastery-2",
          "label": "Spell Mastery (level 2 spell)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 2,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "fromSpellbook": true
        },
        {
          "id": "srd:choice:wizard-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 23,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 23
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:wizard-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Spell Recall is recommended."
        }
      ],
      "columns": {
        "cantrips": 5,
        "preparedSpells": 24,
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
          "id": "srd:choice:wizard-19-feat",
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
          "id": "srd:choice:wizard-19-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 24,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 24
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:wizard-20-signature-spells",
          "name": "Signature Spells",
          "description": "Choose two level 3 spells in your spellbook as your signature spells. You always have these spells prepared, and you can cast each of them once at level 3 without expending a spell slot. When you do so, you can’t cast them in this way again until you finish a Short or Long Rest. To cast either spell at a higher level, you must expend a spell slot."
        }
      ],
      "columns": {
        "cantrips": 5,
        "preparedSpells": 25,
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
          "id": "srd:choice:wizard-20-spellbook",
          "label": "Spellbook Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "book"
        },
        {
          "id": "srd:choice:wizard-20-signature-spells",
          "label": "Signature Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 3,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "fromSpellbook": true
        },
        {
          "id": "srd:choice:wizard-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 25,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "fromSpellbook": true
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
      "cantrips": 5,
      "preparedSpells": 25
    }
  ]
};
