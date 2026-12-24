module.exports = {
  "id": "srd:class:paladin",
  "name": "Paladin",
  "hitDie": 10,
  "primary": [
    "STR",
    "CHA"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "WIS",
    "CHA"
  ],
  "minStats": {
    "STR": 13,
    "CHA": 13
  },
  "desc": "Holy warriors bound by sacred oaths who blend martial and divine power.",
  "description": "As a Paladin, you gain the following class features when you reach the specified Paladin levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 53–57"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:oath-of-devotion"
  ],
  "choices": [
    {
      "id": "srd:choice:paladin-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "optionIds": [
        "srd:skill:athletics",
        "srd:skill:insight",
        "srd:skill:intimidation",
        "srd:skill:medicine",
        "srd:skill:persuasion",
        "srd:skill:religion"
      ],
      "duplicatePolicy": "exclude"
    }
  ],
  "grants": [
    {
      "id": "srd:grant:paladin-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:paladin-armor-medium",
      "kind": "armor",
      "targetId": null,
      "value": "Medium"
    },
    {
      "id": "srd:grant:paladin-armor-heavy",
      "kind": "armor",
      "targetId": null,
      "value": "Heavy"
    },
    {
      "id": "srd:grant:paladin-armor-shields",
      "kind": "armor",
      "targetId": null,
      "value": "Shields"
    },
    {
      "id": "srd:grant:paladin-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:paladin-weapon-martial",
      "kind": "weapon",
      "targetId": null,
      "value": "Martial"
    },
    {
      "id": "srd:grant:paladin-save-wis",
      "kind": "save",
      "targetId": null,
      "value": "WIS"
    },
    {
      "id": "srd:grant:paladin-save-cha",
      "kind": "save",
      "targetId": null,
      "value": "CHA"
    }
  ],
  "spellcasting": {
    "ability": "CHA",
    "spellListId": "srd:spell-list:paladin",
    "focus": "Holy Symbol",
    "preparation": "Choose Paladin spells of levels for which you have spell slots, up to the preparedSpells total. Whenever you finish a Long Rest, replace one prepared spell with another eligible spell. Always-prepared feature spells do not count toward this total.",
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
          "id": "srd:feature:paladin-1-lay-on-hands",
          "name": "Lay On Hands",
          "description": "Your blessed touch can heal wounds. You have a pool of healing power that replenishes when you finish a Long Rest. With that pool, you can restore a total number of Hit Points equal to five times your Paladin level. As a Bonus Action, you can touch a creature (which could be yourself) and draw power from the pool of healing to restore a number of Hit Points to that creature, up to the maximum amount remaining in the pool. You can also expend 5 Hit Points from the pool of healing power to remove the Poisoned condition from the creature; those points don’t also restore Hit Points to the creature."
        },
        {
          "id": "srd:feature:paladin-1-spellcasting",
          "name": "Spellcasting",
          "description": "You have learned to cast spells through prayer and meditation. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Paladin spells, which appear in the Paladin spell list later in the class’s description. Spell Slots. The Paladin Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Paladin spells. Heroism and Searing Smite are recommended. The number of spells on your list increases as you gain Paladin levels, as shown in the Prepared Spells column of the Paladin Features table. Whenever that number increases, choose additional Paladin spells until the number of spells on your list matches the number in the Paladin Features table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 5 Paladin, your list of prepared spells can include six Paladin spells of level 1 or 2 in any combination. If another Paladin feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Paladin spells for you. Changing Your Prepared Spells. Whenever you finish a Long Rest, you can replace one spell on your list with another Paladin spell for which you have spell slots. Spellcasting Ability. Charisma is your spellcasting ability for your Paladin spells. Spellcasting Focus. You can use a Holy Symbol as a Spellcasting Focus for your Paladin spells."
        },
        {
          "id": "srd:feature:paladin-1-weapon-mastery",
          "name": "Weapon Mastery",
          "description": "Your training with weapons allows you to use the mastery properties of two kinds of weapons of your choice with which you have proficiency, such as Longswords and Javelins. Whenever you finish a Long Rest, you can change the kinds of weapons you chose. For example, you could switch to using the mastery properties of Halberds and Flails."
        }
      ],
      "columns": {
        "channelDivinity": 0,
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
          "id": "srd:choice:paladin-1-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:heroism",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith"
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
      }
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:paladin-2-fighting-style",
          "name": "Fighting Style",
          "description": "You gain a Fighting Style feat of your choice (see “Feats” for feats). Instead of choosing one of those feats, you can choose the option below. Blessed Warrior. You learn two Cleric cantrips of your choice (see the Cleric class’s section for a list of Cleric spells). Guidance and Sacred Flame are recommended. The chosen cantrips count as Paladin spells for you, and Charisma is your spellcasting ability for them. Whenever you gain a Paladin level, you can replace one of these cantrips with another Cleric cantrip."
        },
        {
          "id": "srd:feature:paladin-2-paladins-smite",
          "name": "Paladin’s Smite",
          "description": "You always have the Divine Smite spell prepared. In addition, you can cast it without expending a spell slot, but you must finish a Long Rest before you can cast it in this way again."
        }
      ],
      "columns": {
        "channelDivinity": 0,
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
          "id": "srd:choice:paladin-2-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-2-fighting-style",
          "label": "Fighting Style",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:feat:archery",
            "srd:feat:defense",
            "srd:feat:great-weapon-fighting",
            "srd:feat:two-weapon-fighting",
            "srd:option:blessed-warrior"
          ]
        },
        {
          "id": "srd:choice:paladin-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 3,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:heroism",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith"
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
      },
      "grants": [
        {
          "id": "srd:grant:paladin-divine-smite",
          "kind": "spell",
          "targetId": "srd:spell:divine-smite",
          "value": {
            "name": "Divine Smite",
            "availableAtLevel": 2,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true,
            "freeUses": 1,
            "recharge": "longRest"
          }
        }
      ]
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:paladin-3-channel-divinity",
          "name": "Channel Divinity",
          "description": "You can channel divine energy directly from the Outer Planes, using it to fuel magical effects. You start with one such effect: Divine Sense, which is described below. Other Paladin features give additional Channel Divinity effect options. Each time you use this class’s Channel Divinity, you choose which effect from this class to create. You can use this class’s Channel Divinity twice. You regain one of its expended uses when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. You gain an additional use when you reach Paladin level 11. If a Channel Divinity effect requires a saving throw, the DC equals the spell save DC from this class’s Spellcasting feature. Divine Sense. As a Bonus Action, you can open your awareness to detect Celestials, Fiends, and Undead. For the next 10 minutes or until you have the Incapacitated condition, you know the location of any creature of those types within 60 feet of yourself, and you know its creature type. Within the same radius, you also detect the presence of any place or object that has been consecrated or desecrated, as with the Hallow spell."
        },
        {
          "id": "srd:feature:paladin-3-paladin-subclass",
          "name": "Paladin Subclass",
          "description": "You gain a Paladin subclass of your choice. The Oath of Devotion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Paladin levels. For the rest of your career, you gain each of your subclass’s features that are of your Paladin level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-3-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:heroism",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith"
          ]
        },
        {
          "id": "srd:choice:paladin-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:oath-of-devotion"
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
          "id": "srd:feature:paladin-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Paladin levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-4-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-4-ability-score-improvement",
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
          "id": "srd:choice:paladin-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:heroism",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith"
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
          "id": "srd:feature:paladin-5-extra-attack",
          "name": "Extra Attack",
          "description": "You can attack twice instead of once whenever you take the Attack action on your turn."
        },
        {
          "id": "srd:feature:paladin-5-faithful-steed",
          "name": "Faithful Steed",
          "description": "You can call on the aid of an otherworldly steed. You always have the Find Steed spell prepared. You can also cast the spell once without expending a spell slot, and you regain the ability to do so when you finish a Long Rest."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-5-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
      },
      "grants": [
        {
          "id": "srd:grant:paladin-find-steed",
          "kind": "spell",
          "targetId": "srd:spell:find-steed",
          "value": {
            "name": "Find Steed",
            "availableAtLevel": 5,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true,
            "freeUses": 1,
            "recharge": "longRest"
          }
        }
      ]
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:paladin-6-aura-of-protection",
          "name": "Aura of Protection",
          "description": "You radiate a protective, unseeable aura in a 10-foot Emanation that originates from you. The aura is inactive while you have the Incapacitated condition. You and your allies in the aura gain a bonus to saving throws equal to your Charisma modifier (minimum bonus of +1). If another Paladin is present, a creature can benefit from only one Aura of Protection at a time; the creature chooses which aura while in them."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-6-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-7-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Paladin subclass of your choice. The Oath of Devotion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Paladin levels. For the rest of your career, you gain each of your subclass’s features that are of your Paladin level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-7-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Paladin levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-8-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-8-ability-score-improvement",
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
          "id": "srd:choice:paladin-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:cure-wounds",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-9-abjure-foes",
          "name": "Abjure Foes",
          "description": "As a Magic action, you can expend one use of this class’s Channel Divinity to overwhelm foes with awe. As you present your Holy Symbol or weapon, you can target a number of creatures equal to your Charisma modifier (minimum of one creature) that you can see within 60 feet of yourself. Each target must succeed on a Wisdom saving throw or have the Frightened condition for 1 minute or until it takes any damage. While Frightened in this way, a target can do only one of the following on its turns: move, take an action, or take a Bonus Action."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-9-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-10-aura-of-courage",
          "name": "Aura of Courage",
          "description": "You and your allies have Immunity to the Frightened condition while in your Aura of Protection. If a Frightened ally enters the aura, that condition has no effect on that ally while there."
        }
      ],
      "columns": {
        "channelDivinity": 2,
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
          "id": "srd:choice:paladin-10-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-11-radiant-strikes",
          "name": "Radiant Strikes",
          "description": "Your strikes now carry supernatural power. When you hit a target with an attack roll using a Melee weapon or an Unarmed Strike, the target takes an extra 1d8 Radiant damage."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-11-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Paladin levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-12-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-12-ability-score-improvement",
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
          "id": "srd:choice:paladin-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
      "features": [],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-13-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-14-restoring-touch",
          "name": "Restoring Touch",
          "description": "When you use Lay On Hands on a creature, you can also remove one or more of the following conditions from the creature: Blinded, Charmed, Deafened, Frightened, Paralyzed, or Stunned. You must expend 5 Hit Points from the healing pool of Lay On Hands for each of these conditions you remove; those points don’t also restore Hit Points to the creature."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-14-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-15-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Paladin subclass of your choice. The Oath of Devotion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Paladin levels. For the rest of your career, you gain each of your subclass’s features that are of your Paladin level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-15-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Paladin levels 8, 12, and 16."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-16-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-16-ability-score-improvement",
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
          "id": "srd:choice:paladin-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:gentle-repose",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
      "features": [],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-17-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-evil-and-good",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:geas",
            "srd:spell:gentle-repose",
            "srd:spell:greater-restoration",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:raise-dead",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-18-aura-expansion",
          "name": "Aura Expansion",
          "description": "Your Aura of Protection is now a 30-foot Emanation."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-18-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-evil-and-good",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:geas",
            "srd:spell:gentle-repose",
            "srd:spell:greater-restoration",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:raise-dead",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Truesight is recommended."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-19-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-19-epic-boon",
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
          "id": "srd:choice:paladin-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-evil-and-good",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:geas",
            "srd:spell:gentle-repose",
            "srd:spell:greater-restoration",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:raise-dead",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
          "id": "srd:feature:paladin-20-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Paladin subclass of your choice. The Oath of Devotion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Paladin levels. For the rest of your career, you gain each of your subclass’s features that are of your Paladin level or lower."
        }
      ],
      "columns": {
        "channelDivinity": 3,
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
          "id": "srd:choice:paladin-20-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "requiresProficiency": true,
          "replacement": "longRest",
          "optionIds": [
            "srd:weapon:club",
            "srd:weapon:dagger",
            "srd:weapon:greatclub",
            "srd:weapon:handaxe",
            "srd:weapon:javelin",
            "srd:weapon:light-hammer",
            "srd:weapon:mace",
            "srd:weapon:quarterstaff",
            "srd:weapon:sickle",
            "srd:weapon:spear",
            "srd:weapon:dart",
            "srd:weapon:light-crossbow",
            "srd:weapon:shortbow",
            "srd:weapon:sling",
            "srd:weapon:battleaxe",
            "srd:weapon:flail",
            "srd:weapon:glaive",
            "srd:weapon:greataxe",
            "srd:weapon:greatsword",
            "srd:weapon:halberd",
            "srd:weapon:lance",
            "srd:weapon:longsword",
            "srd:weapon:maul",
            "srd:weapon:morningstar",
            "srd:weapon:pike",
            "srd:weapon:rapier",
            "srd:weapon:scimitar",
            "srd:weapon:shortsword",
            "srd:weapon:trident",
            "srd:weapon:warhammer",
            "srd:weapon:war-pick",
            "srd:weapon:whip",
            "srd:weapon:blowgun",
            "srd:weapon:hand-crossbow",
            "srd:weapon:heavy-crossbow",
            "srd:weapon:longbow",
            "srd:weapon:musket",
            "srd:weapon:pistol"
          ]
        },
        {
          "id": "srd:choice:paladin-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:paladin",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "selectionMode": "total",
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:aid",
            "srd:spell:aura-of-life",
            "srd:spell:banishment",
            "srd:spell:bless",
            "srd:spell:command",
            "srd:spell:create-food-and-water",
            "srd:spell:cure-wounds",
            "srd:spell:daylight",
            "srd:spell:death-ward",
            "srd:spell:detect-evil-and-good",
            "srd:spell:detect-magic",
            "srd:spell:detect-poison-and-disease",
            "srd:spell:dispel-evil-and-good",
            "srd:spell:dispel-magic",
            "srd:spell:divine-favor",
            "srd:spell:divine-smite",
            "srd:spell:find-steed",
            "srd:spell:geas",
            "srd:spell:gentle-repose",
            "srd:spell:greater-restoration",
            "srd:spell:heroism",
            "srd:spell:lesser-restoration",
            "srd:spell:locate-creature",
            "srd:spell:locate-object",
            "srd:spell:magic-circle",
            "srd:spell:magic-weapon",
            "srd:spell:prayer-of-healing",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:protection-from-poison",
            "srd:spell:purify-food-and-drink",
            "srd:spell:raise-dead",
            "srd:spell:remove-curse",
            "srd:spell:revivify",
            "srd:spell:searing-smite",
            "srd:spell:shield-of-faith",
            "srd:spell:shining-smite",
            "srd:spell:warding-bond",
            "srd:spell:zone-of-truth"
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
