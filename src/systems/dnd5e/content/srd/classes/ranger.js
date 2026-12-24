module.exports = {
  "id": "srd:class:ranger",
  "name": "Ranger",
  "hitDie": 10,
  "primary": [
    "DEX",
    "WIS"
  ],
  "secondary": [
    "STR"
  ],
  "saves": [
    "STR",
    "DEX"
  ],
  "minStats": {
    "DEX": 13,
    "WIS": 13
  },
  "desc": "Skilled hunters and trackers who navigate the wilds of many shadows.",
  "description": "As a Ranger, you gain the following class features when you reach the specified Ranger levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 57–61"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:hunter"
  ],
  "choices": [
    {
      "id": "srd:choice:ranger-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 3,
      "optionIds": [
        "srd:skill:animal-handling",
        "srd:skill:athletics",
        "srd:skill:insight",
        "srd:skill:investigation",
        "srd:skill:nature",
        "srd:skill:perception",
        "srd:skill:stealth",
        "srd:skill:survival"
      ],
      "duplicatePolicy": "exclude"
    }
  ],
  "grants": [
    {
      "id": "srd:grant:ranger-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:ranger-armor-medium",
      "kind": "armor",
      "targetId": null,
      "value": "Medium"
    },
    {
      "id": "srd:grant:ranger-armor-shields",
      "kind": "armor",
      "targetId": null,
      "value": "Shields"
    },
    {
      "id": "srd:grant:ranger-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:ranger-weapon-martial",
      "kind": "weapon",
      "targetId": null,
      "value": "Martial"
    },
    {
      "id": "srd:grant:ranger-save-str",
      "kind": "save",
      "targetId": null,
      "value": "STR"
    },
    {
      "id": "srd:grant:ranger-save-dex",
      "kind": "save",
      "targetId": null,
      "value": "DEX"
    }
  ],
  "spellcasting": {
    "ability": "WIS",
    "spellListId": "srd:spell-list:ranger",
    "focus": "Druidic Focus",
    "preparation": "Choose Ranger spells of levels for which you have spell slots, up to the preparedSpells total. Whenever you finish a Long Rest, replace one prepared spell with another eligible spell. Always-prepared feature spells do not count toward this total.",
    "knownSpells": 0,
    "bookSpells": 0,
    "slotRecovery": "longRest"
  },
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:ranger-1-spellcasting",
          "name": "Spellcasting",
          "description": "You have learned to channel the magical essence of nature to cast spells. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Ranger spells, which appear in the Ranger spell list later in the class’s description. Spell Slots. The Ranger Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Ranger spells. Cure Wounds and Ensnaring Strike are recommended. The number of spells on your list increases as you gain Ranger levels, as shown in the Prepared Spells column of the Ranger Features table. Whenever that number increases, choose additional Ranger spells until the number of spells on your list matches the number in the Ranger Features table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 5 Ranger, your list of prepared spells can include six Ranger spells of level 1 or 2 in any combination. If another Ranger feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Ranger spells for you. Changing Your Prepared Spells. Whenever you finish a Long Rest, you can replace one spell on your list with another Ranger spell for which you have spell slots. Spellcasting Ability. Wisdom is your spellcasting ability for your Ranger spells. Spellcasting Focus. You can use a Druidic Focus as a Spellcasting Focus for your Ranger spells."
        },
        {
          "id": "srd:feature:ranger-1-favored-enemy",
          "name": "Favored Enemy",
          "description": "You always have the Hunter’s Mark spell prepared. You can cast it twice without expending a spell slot, and you regain all expended uses of this ability when you finish a Long Rest. The number of times you can cast the spell without a spell slot increases when you reach certain Ranger levels, as shown in the Favored Enemy column of the Ranger Features table."
        },
        {
          "id": "srd:feature:ranger-1-weapon-mastery",
          "name": "Weapon Mastery",
          "description": "Your training with weapons allows you to use the mastery properties of two kinds of weapons of your choice with which you have proficiency, such as Longbows and Shortswords. Whenever you finish a Long Rest, you can change the kinds of weapons you chose. For example, you could switch to using the mastery properties of Scimitars and Longswords."
        }
      ],
      "columns": {
        "favoredEnemy": 2,
        "preparedSpells": 2,
        "spellSlots": {
          "1": 2,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-1-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:cure-wounds",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:longstrider",
            "srd:spell:speak-with-animals"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 2,
      "spellSlots": {
        "1": 2,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0
      },
      "grants": [
        {
          "id": "srd:grant:ranger-hunters-mark",
          "kind": "spell",
          "targetId": "srd:spell:hunters-mark",
          "value": {
            "name": "Hunter’s Mark",
            "availableAtLevel": 1,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true,
            "freeUses": 2,
            "recharge": "longRest",
            "freeUsesByLevel": {
              "1": 2,
              "5": 3,
              "9": 4,
              "13": 5,
              "17": 6
            }
          }
        }
      ]
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:ranger-2-deft-explorer",
          "name": "Deft Explorer",
          "description": "Thanks to your travels, you gain the following benefits. Expertise. Choose one of your skill proficiencies with which you lack Expertise. You gain Expertise in that skill. Languages. You know two languages of your choice from the language tables in “Character Creation.”"
        },
        {
          "id": "srd:feature:ranger-2-fighting-style",
          "name": "Fighting Style",
          "description": "You gain a Fighting Style feat of your choice (see “Feats”). Instead of choosing one of those feats, you can choose the option below. Druidic Warrior. You learn two Druid cantrips of your choice (see the Druid class’s section for a list of Druid spells). Guidance and Starry Wisp are recommended. The chosen cantrips count as Ranger spells for you, and Wisdom is your spellcasting ability for them. Whenever you gain a Ranger level, you can replace one of these cantrips with another Druid cantrip."
        }
      ],
      "columns": {
        "favoredEnemy": 2,
        "preparedSpells": 3,
        "spellSlots": {
          "1": 2,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-2-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-2-fighting-style",
          "label": "Fighting Style",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:feat:archery",
            "srd:feat:defense",
            "srd:feat:great-weapon-fighting",
            "srd:feat:two-weapon-fighting",
            "srd:option:druidic-warrior"
          ]
        },
        {
          "id": "srd:choice:ranger-2-expertise",
          "label": "Expertise",
          "kind": "expertise",
          "count": 1,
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
          ],
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:ranger-2-languages",
          "label": "Languages",
          "kind": "language",
          "count": 2,
          "optionIds": [
            "srd:language:common",
            "srd:language:common-sign-language",
            "srd:language:draconic",
            "srd:language:dwarvish",
            "srd:language:elvish",
            "srd:language:giant",
            "srd:language:gnomish",
            "srd:language:goblin",
            "srd:language:halfling",
            "srd:language:orc",
            "srd:language:abyssal",
            "srd:language:celestial",
            "srd:language:deep-speech",
            "srd:language:druidic",
            "srd:language:infernal",
            "srd:language:primordial",
            "srd:language:sylvan",
            "srd:language:thieves-cant",
            "srd:language:undercommon"
          ],
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:ranger-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 3,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:cure-wounds",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:longstrider",
            "srd:spell:speak-with-animals"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 3,
      "spellSlots": {
        "1": 2,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:ranger-3-ranger-subclass",
          "name": "Ranger Subclass",
          "description": "You gain a Ranger subclass of your choice. The Hunter subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Ranger levels. For the rest of your career, you gain each of your subclass’s features that are of your Ranger level or lower."
        }
      ],
      "columns": {
        "favoredEnemy": 2,
        "preparedSpells": 4,
        "spellSlots": {
          "1": 3,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-3-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:cure-wounds",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:longstrider",
            "srd:spell:speak-with-animals"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 4,
      "spellSlots": {
        "1": 3,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:ranger-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Ranger levels 8, 12, and 16."
        }
      ],
      "columns": {
        "favoredEnemy": 2,
        "preparedSpells": 5,
        "spellSlots": {
          "1": 3,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-4-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-4-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        },
        {
          "id": "srd:choice:ranger-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:cure-wounds",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:longstrider",
            "srd:spell:speak-with-animals"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 5,
      "spellSlots": {
        "1": 3,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:ranger-5-extra-attack",
          "name": "Extra Attack",
          "description": "You can attack twice instead of once whenever you take the Attack action on your turn."
        }
      ],
      "columns": {
        "favoredEnemy": 3,
        "preparedSpells": 6,
        "spellSlots": {
          "1": 4,
          "2": 2,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-5-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:pass-without-trace",
            "srd:spell:protection-from-poison",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:spike-growth"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 6,
      "spellSlots": {
        "1": 4,
        "2": 2,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:ranger-6-roving",
          "name": "Roving",
          "description": "Your Speed increases by 10 feet while you aren’t wearing Heavy armor. You also have a Climb Speed and a Swim Speed equal to your Speed."
        }
      ],
      "columns": {
        "favoredEnemy": 3,
        "preparedSpells": 6,
        "spellSlots": {
          "1": 4,
          "2": 2,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-6-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:pass-without-trace",
            "srd:spell:protection-from-poison",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:spike-growth"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 6,
      "spellSlots": {
        "1": 4,
        "2": 2,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:ranger-7-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Ranger subclass of your choice. The Hunter subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Ranger levels. For the rest of your career, you gain each of your subclass’s features that are of your Ranger level or lower."
        }
      ],
      "columns": {
        "favoredEnemy": 3,
        "preparedSpells": 7,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-7-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:pass-without-trace",
            "srd:spell:protection-from-poison",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:spike-growth"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 7,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:ranger-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Ranger levels 8, 12, and 16."
        }
      ],
      "columns": {
        "favoredEnemy": 3,
        "preparedSpells": 7,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 0,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-8-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-8-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        },
        {
          "id": "srd:choice:ranger-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:pass-without-trace",
            "srd:spell:protection-from-poison",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:spike-growth"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 7,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 0,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:ranger-9-expertise",
          "name": "Expertise",
          "description": "Choose two of your skill proficiencies with which you lack Expertise. You gain Expertise in those skills."
        }
      ],
      "columns": {
        "favoredEnemy": 4,
        "preparedSpells": 9,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 2,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-9-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-9-expertise",
          "label": "Expertise",
          "kind": "expertise",
          "count": 2,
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
          ],
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:ranger-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 9,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 2,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:ranger-10-tireless",
          "name": "Tireless",
          "description": "Primal forces now help fuel you on your journeys, granting you the following benefits. Temporary Hit Points. As a Magic action, you can give yourself a number of Temporary Hit Points equal to 1d8 plus your Wisdom modifier (minimum of 1). You can use this action a number of times equal to your Wisdom modifier (minimum of once), and you regain all expended uses when you finish a Long Rest. Decrease Exhaustion. Whenever you finish a Short Rest, your Exhaustion level, if any, decreases by 1."
        }
      ],
      "columns": {
        "favoredEnemy": 4,
        "preparedSpells": 9,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 2,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-10-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 9,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 2,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:ranger-11-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Ranger subclass of your choice. The Hunter subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Ranger levels. For the rest of your career, you gain each of your subclass’s features that are of your Ranger level or lower."
        }
      ],
      "columns": {
        "favoredEnemy": 4,
        "preparedSpells": 10,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-11-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 10,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:ranger-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Ranger levels 8, 12, and 16."
        }
      ],
      "columns": {
        "favoredEnemy": 4,
        "preparedSpells": 10,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 0,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-12-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-12-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        },
        {
          "id": "srd:choice:ranger-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 10,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 0,
        "5": 0
      }
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:ranger-13-relentless-hunter",
          "name": "Relentless Hunter",
          "description": "Taking damage can’t break your Concentration on Hunter’s Mark."
        }
      ],
      "columns": {
        "favoredEnemy": 5,
        "preparedSpells": 11,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 1,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-13-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 11,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 1,
        "5": 0
      }
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:ranger-14-natures-veil",
          "name": "Nature’s Veil",
          "description": "You invoke spirits of nature to magically hide yourself. As a Bonus Action, you can give yourself the Invisible condition until the end of your next turn. You can use this feature a number of times equal to your Wisdom modifier (minimum of once), and you regain all expended uses when you finish a Long Rest."
        }
      ],
      "columns": {
        "favoredEnemy": 5,
        "preparedSpells": 11,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 1,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-14-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 11,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 1,
        "5": 0
      }
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:ranger-15-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Ranger subclass of your choice. The Hunter subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Ranger levels. For the rest of your career, you gain each of your subclass’s features that are of your Ranger level or lower."
        }
      ],
      "columns": {
        "favoredEnemy": 5,
        "preparedSpells": 12,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 2,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-15-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 12,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 2,
        "5": 0
      }
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:ranger-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Ranger levels 8, 12, and 16."
        }
      ],
      "columns": {
        "favoredEnemy": 5,
        "preparedSpells": 12,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 2,
          "5": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-16-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-16-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        },
        {
          "id": "srd:choice:ranger-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 12,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 2,
        "5": 0
      }
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:ranger-17-precise-hunter",
          "name": "Precise Hunter",
          "description": "You have Advantage on attack rolls against the creature currently marked by your Hunter’s Mark."
        }
      ],
      "columns": {
        "favoredEnemy": 6,
        "preparedSpells": 14,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-17-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:commune-with-nature",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:greater-restoration",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:tree-stride",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 14,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 1
      }
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:ranger-18-feral-senses",
          "name": "Feral Senses",
          "description": "Your connection to the forces of nature grants you Blindsight with a range of 30 feet."
        }
      ],
      "columns": {
        "favoredEnemy": 6,
        "preparedSpells": 14,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-18-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:commune-with-nature",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:greater-restoration",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:tree-stride",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 14,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 1
      }
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:ranger-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Dimensional Travel is recommended."
        }
      ],
      "columns": {
        "favoredEnemy": 6,
        "preparedSpells": 15,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-19-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-19-epic-boon",
          "label": "Epic Boon",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:boon-of-combat-prowess",
            "srd:feat:boon-of-dimensional-travel",
            "srd:feat:boon-of-fate",
            "srd:feat:boon-of-irresistible-offense",
            "srd:feat:boon-of-spell-recall",
            "srd:feat:boon-of-the-night-spirit",
            "srd:feat:boon-of-truesight"
          ],
          "category": "Epic Boon"
        },
        {
          "id": "srd:choice:ranger-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:commune-with-nature",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:greater-restoration",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:tree-stride",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 15,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2
      }
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:ranger-20-foe-slayer",
          "name": "Foe Slayer",
          "description": "The damage die of your Hunter’s Mark is a d10 rather than a d6."
        }
      ],
      "columns": {
        "favoredEnemy": 6,
        "preparedSpells": 15,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2
        }
      },
      "choices": [
        {
          "id": "srd:choice:ranger-20-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "pendingOptions": "weapons",
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest"
        },
        {
          "id": "srd:choice:ranger-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:ranger",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:alarm",
            "srd:spell:animal-friendship",
            "srd:spell:animal-messenger",
            "srd:spell:barkskin",
            "srd:spell:commune-with-nature",
            "srd:spell:conjure-animals",
            "srd:spell:conjure-woodland-beings",
            "srd:spell:cure-wounds",
            "srd:spell:darkvision",
            "srd:spell:daylight",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:dominate-beast",
            "srd:spell:enhance-ability",
            "srd:spell:ensnaring-strike",
            "srd:spell:entangle",
            "srd:spell:find-traps",
            "srd:spell:fog-cloud",
            "srd:spell:freedom-of-movement",
            "srd:spell:goodberry",
            "srd:spell:greater-restoration",
            "srd:spell:gust-of-wind",
            "srd:spell:hunters-mark",
            "srd:spell:jump",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-animals-or-plants",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:longstrider",
            "srd:spell:magic-weapon",
            "srd:spell:meld-into-stone",
            "srd:spell:nondetection",
            "srd:spell:pass-without-trace",
            "srd:spell:plant-growth",
            "srd:spell:protection-from-energy",
            "srd:spell:protection-from-poison",
            "srd:spell:revivify",
            "srd:spell:silence",
            "srd:spell:speak-with-animals",
            "srd:spell:speak-with-plants",
            "srd:spell:spike-growth",
            "srd:spell:stoneskin",
            "srd:spell:tree-stride",
            "srd:spell:water-breathing",
            "srd:spell:water-walk",
            "srd:spell:wind-wall"
          ]
        }
      ],
      "cantrips": 0,
      "preparedSpells": 15,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2
      }
    }
  ]
};
