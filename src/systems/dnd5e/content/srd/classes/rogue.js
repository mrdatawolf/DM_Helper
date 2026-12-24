module.exports = {
  "id": "srd:class:rogue",
  "name": "Rogue",
  "hitDie": 8,
  "primary": [
    "DEX"
  ],
  "secondary": [
    "INT"
  ],
  "saves": [
    "DEX",
    "INT"
  ],
  "minStats": {
    "DEX": 13
  },
  "desc": "Cunning specialists in stealth, subterfuge, and precision strikes.",
  "description": "As a Rogue, you gain the following class features when you reach the specified Rogue levels. These features are listed in the Rogue Features table.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 61–63"
  },
  "choices": [
    {
      "id": "srd:choice:rogue-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 4,
      "optionIds": [
        "srd:skill:acrobatics",
        "srd:skill:athletics",
        "srd:skill:deception",
        "srd:skill:insight",
        "srd:skill:intimidation",
        "srd:skill:investigation",
        "srd:skill:perception",
        "srd:skill:persuasion",
        "srd:skill:sleight-of-hand",
        "srd:skill:stealth"
      ],
      "duplicatePolicy": "exclude"
    }
  ],
  "grants": [
    {
      "id": "srd:grant:rogue-save-dex",
      "kind": "save",
      "targetId": null,
      "value": "DEX"
    },
    {
      "id": "srd:grant:rogue-save-int",
      "kind": "save",
      "targetId": null,
      "value": "INT"
    },
    {
      "id": "srd:grant:rogue-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:rogue-weapon-martial-weapons-that-have-the-finesse-or-light-property",
      "kind": "weapon",
      "targetId": null,
      "value": "Martial weapons that have the Finesse or Light property"
    },
    {
      "id": "srd:grant:rogue-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:rogue-tool-none",
      "kind": "tool",
      "targetId": "srd:tool:thieves-tools",
      "value": null
    }
  ],
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:thief"
  ],
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:rogue-1-expertise",
          "name": "Expertise",
          "description": "You gain Expertise in two of your skill proficiencies of your choice. Sleight of Hand and Stealth are recommended if you have proficiency in them. At Rogue level 6, you gain Expertise in two more of your skill proficiencies of your choice."
        },
        {
          "id": "srd:feature:rogue-1-sneak-attack",
          "name": "Sneak Attack",
          "description": "You know how to strike subtly and exploit a foe’s distraction. Once per turn, you can deal an extra 1d6 damage to one creature you hit with an attack roll if you have Advantage on the roll and the attack uses a Finesse or a Ranged weapon. The extra damage’s type is the same as the weapon’s type. You don’t need Advantage on the attack roll if at least one of your allies is within 5 feet of the target, the ally doesn’t have the Incapacitated condition, and you don’t have Disadvantage on the attack roll. The extra damage increases as you gain Rogue levels, as shown in the Sneak Attack column of the Rogue Features table."
        },
        {
          "id": "srd:feature:rogue-1-thieves-cant",
          "name": "Thieves’ Cant",
          "description": "You picked up various languages in the communities where you plied your roguish talents. You know Thieves’ Cant and one other language of your choice, which you choose from the language tables in “Character Creation.”"
        },
        {
          "id": "srd:feature:rogue-1-weapon-mastery",
          "name": "Weapon Mastery",
          "description": "Your training with weapons allows you to use the mastery properties of two kinds of weapons of your choice with which you have proficiency, such as Daggers and Shortbows. Whenever you finish a Long Rest, you can change the kinds of weapons you chose. For example, you could switch to using the mastery properties of Scimitars and Shortswords."
        }
      ],
      "columns": {
        "sneakAttack": "1d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-1-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-1-thieves-cant-additional-language",
          "label": "Thieves’ Cant: Additional Language",
          "kind": "language",
          "count": 1,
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
            "srd:language:undercommon"
          ],
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:rogue-1-expertise",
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
        }
      ],
      "grants": [
        {
          "id": "srd:grant:rogue-1-language-none",
          "kind": "language",
          "targetId": "srd:language:thieves-cant",
          "value": null
        }
      ]
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:rogue-2-cunning-action",
          "name": "Cunning Action",
          "description": "Your quick thinking and agility allow you to move and act quickly. On your turn, you can take one of the following actions as a Bonus Action: Dash, Disengage, or Hide."
        }
      ],
      "columns": {
        "sneakAttack": "1d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-2-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:rogue-3-rogue-subclass",
          "name": "Rogue Subclass",
          "description": "You gain a Rogue subclass of your choice. The Thief subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Rogue levels. For the rest of your career, you gain each of your subclass’s features that are of your Rogue level or lower."
        },
        {
          "id": "srd:feature:rogue-3-steady-aim",
          "name": "Steady Aim",
          "description": "As a Bonus Action, you give yourself Advantage on your next attack roll on the current turn. You can use this feature only if you haven’t moved during this turn, and after you use it, your Speed is 0 until the end of the current turn."
        }
      ],
      "columns": {
        "sneakAttack": "2d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-3-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:thief"
          ]
        }
      ]
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:rogue-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Rogue levels 8, 10, 12, and 16."
        }
      ],
      "columns": {
        "sneakAttack": "2d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-4-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-4-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        }
      ]
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:rogue-5-cunning-strike",
          "name": "Cunning Strike",
          "description": "You’ve developed cunning ways to use your Sneak Attack. When you deal Sneak Attack damage, you can add one of the following Cunning Strike effects. Each effect has a die cost, which is the number of Sneak Attack damage dice you must forgo to add the effect. You remove the die before rolling, and the effect occurs immediately after the attack’s damage is dealt. For example, if you add the Poison effect, remove 1d6 from the Sneak Attack’s damage before rolling. If a Cunning Strike effect requires a saving throw, the DC equals 8 plus your Dexterity modifier and Proficiency Bonus. Poison (Cost: 1d6). You add a toxin to your strike, forcing the target to make a Constitution saving throw. On a failed save, the target has the Poisoned condition for 1 minute. At the end of each of its turns, the Poisoned target repeats the save, ending the effect on itself on a success. To use this effect, you must have a Poisoner’s Kit on your person. Trip (Cost: 1d6). If the target is Large or smaller, it must succeed on a Dexterity saving throw or have the Prone condition. Withdraw (Cost: 1d6). Immediately after the attack, you move up to half your Speed without provoking Opportunity Attacks."
        },
        {
          "id": "srd:feature:rogue-5-uncanny-dodge",
          "name": "Uncanny Dodge",
          "description": "When an attacker that you can see hits you with an attack roll, you can take a Reaction to halve the attack’s damage against you (round down)."
        }
      ],
      "columns": {
        "sneakAttack": "3d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-5-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:rogue-6-expertise",
          "name": "Expertise",
          "description": "You gain Expertise in two of your skill proficiencies of your choice. Sleight of Hand and Stealth are recommended if you have proficiency in them. At Rogue level 6, you gain Expertise in two more of your skill proficiencies of your choice."
        }
      ],
      "columns": {
        "sneakAttack": "3d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-6-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-6-expertise",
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
        }
      ]
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:rogue-7-evasion",
          "name": "Evasion",
          "description": "You can nimbly dodge out of the way of certain dangers. When you’re subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw and only half damage if you fail. You can’t use this feature if you have the Incapacitated condition."
        },
        {
          "id": "srd:feature:rogue-7-reliable-talent",
          "name": "Reliable Talent",
          "description": "Whenever you make an ability check that uses one of your skill or tool proficiencies, you can treat a d20 roll of 9 or lower as a 10."
        }
      ],
      "columns": {
        "sneakAttack": "4d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-7-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:rogue-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Rogue levels 8, 10, 12, and 16."
        }
      ],
      "columns": {
        "sneakAttack": "4d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-8-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-8-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        }
      ]
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:rogue-9-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Rogue subclass of your choice. The Thief subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Rogue levels. For the rest of your career, you gain each of your subclass’s features that are of your Rogue level or lower."
        }
      ],
      "columns": {
        "sneakAttack": "5d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-9-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:rogue-10-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Rogue levels 8, 10, 12, and 16."
        }
      ],
      "columns": {
        "sneakAttack": "5d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-10-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-10-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        }
      ]
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:rogue-11-improved-cunning-strike",
          "name": "Improved Cunning Strike",
          "description": "You can use up to two Cunning Strike effects when you deal Sneak Attack damage, paying the die cost for each effect."
        }
      ],
      "columns": {
        "sneakAttack": "6d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-11-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:rogue-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Rogue levels 8, 10, 12, and 16."
        }
      ],
      "columns": {
        "sneakAttack": "6d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-12-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-12-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        }
      ]
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:rogue-13-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Rogue subclass of your choice. The Thief subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Rogue levels. For the rest of your career, you gain each of your subclass’s features that are of your Rogue level or lower."
        }
      ],
      "columns": {
        "sneakAttack": "7d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-13-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:rogue-14-devious-strikes",
          "name": "Devious Strikes",
          "description": "You’ve practiced new ways to use your Sneak Attack deviously. The following effects are now among your Cunning Strike options. Daze (Cost: 2d6). The target must succeed on a Constitution saving throw, or on its next turn, it can do only one of the following: move or take an action or a Bonus Action. Knock Out (Cost: 6d6). The target must succeed on a Constitution saving throw, or it has the Unconscious condition for 1 minute or until it takes any damage. The Unconscious target repeats the save at the end of each of its turns, ending the effect on itself on a success. Obscure (Cost: 3d6). The target must succeed on a Dexterity saving throw, or it has the Blinded condition until the end of its next turn."
        }
      ],
      "columns": {
        "sneakAttack": "7d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-14-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:rogue-15-slippery-mind",
          "name": "Slippery Mind",
          "description": "Your cunning mind is exceptionally difficult to control. You gain proficiency in Wisdom and Charisma saving throws."
        }
      ],
      "columns": {
        "sneakAttack": "8d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-15-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ],
      "grants": [
        {
          "id": "srd:grant:rogue-15-save-wis",
          "kind": "save",
          "targetId": null,
          "value": "WIS"
        },
        {
          "id": "srd:grant:rogue-15-save-cha",
          "kind": "save",
          "targetId": null,
          "value": "CHA"
        }
      ]
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:rogue-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Rogue levels 8, 10, 12, and 16."
        }
      ],
      "columns": {
        "sneakAttack": "8d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-16-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-16-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ],
          "category": "General"
        }
      ]
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:rogue-17-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Rogue subclass of your choice. The Thief subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Rogue levels. For the rest of your career, you gain each of your subclass’s features that are of your Rogue level or lower."
        }
      ],
      "columns": {
        "sneakAttack": "9d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-17-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:rogue-18-elusive",
          "name": "Elusive",
          "description": "You’re so evasive that attackers rarely gain the upper hand against you. No attack roll can have Advantage against you unless you have the Incapacitated condition."
        }
      ],
      "columns": {
        "sneakAttack": "9d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-18-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:rogue-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of the Night Spirit is recommended."
        }
      ],
      "columns": {
        "sneakAttack": "10d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-19-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
          "id": "srd:choice:rogue-19-epic-boon",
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
        }
      ]
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:rogue-20-stroke-of-luck",
          "name": "Stroke of Luck",
          "description": "You have a marvelous knack for succeeding when you need to. If you fail a D20 Test, you can turn the roll into a 20. Once you use this feature, you can’t use it again until you finish a Short or Long Rest."
        }
      ],
      "columns": {
        "sneakAttack": "10d6"
      },
      "choices": [
        {
          "id": "srd:choice:rogue-20-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "requiresProficiency": true,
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
        }
      ]
    }
  ]
};
