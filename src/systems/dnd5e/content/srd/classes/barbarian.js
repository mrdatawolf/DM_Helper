module.exports = {
  "id": "srd:class:barbarian",
  "name": "Barbarian",
  "hitDie": 12,
  "primary": [
    "STR"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "STR",
    "CON"
  ],
  "minStats": {
    "STR": 13
  },
  "desc": "Primal warriors who channel rage into devastating combat power.",
  "description": "Barbarian Class Features As a Barbarian, you gain the following class features when you reach the specified Barbarian levels. These features are listed in the Barbarian Features table.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 28–30"
  },
  "choices": [
    {
      "id": "srd:choice:barbarian-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "optionIds": [
        "srd:skill:animal-handling",
        "srd:skill:athletics",
        "srd:skill:intimidation",
        "srd:skill:nature",
        "srd:skill:perception",
        "srd:skill:survival"
      ],
      "duplicatePolicy": "exclude"
    }
  ],
  "grants": [
    {
      "id": "srd:grant:barbarian-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:barbarian-armor-medium",
      "kind": "armor",
      "targetId": null,
      "value": "Medium"
    },
    {
      "id": "srd:grant:barbarian-armor-shields",
      "kind": "armor",
      "targetId": null,
      "value": "Shields"
    },
    {
      "id": "srd:grant:barbarian-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:barbarian-weapon-martial",
      "kind": "weapon",
      "targetId": null,
      "value": "Martial"
    },
    {
      "id": "srd:grant:barbarian-save-str",
      "kind": "save",
      "targetId": null,
      "value": "STR"
    },
    {
      "id": "srd:grant:barbarian-save-con",
      "kind": "save",
      "targetId": null,
      "value": "CON"
    }
  ],
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:path-of-the-berserker"
  ],
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:barbarian-1-rage",
          "name": "Rage",
          "description": "You can imbue yourself with a primal power called Rage, a force that grants you extraordinary might and resilience. You can enter it as a Bonus Action if you aren’t wearing Heavy armor. You can enter your Rage the number of times shown for your Barbarian level in the Rages column of the Barbarian Features table. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. While active, your Rage follows the rules below. Damage Resistance. You have Resistance to Bludgeoning, Piercing, and Slashing damage. Rage Damage. When you make an attack using Strength—with either a weapon or an Unarmed Strike—and deal damage to the target, you gain a bonus to the damage that increases as you gain levels as a Barbarian, as shown in the Rage Damage column of the Barbarian Features table. Strength Advantage. You have Advantage on Strength checks and Strength saving throws. No Concentration or Spells. You can’t maintain Concentration, and you can’t cast spells. Duration. The Rage lasts until the end of your next turn, and it ends early if you don Heavy armor or have the Incapacitated condition. If your Rage is still active on your next turn, you can extend the Rage for another round by doing one of the following: • Make an attack roll against an enemy. • Force an enemy to make a saving throw. • Take a Bonus Action to extend your Rage. Each time the Rage is extended, it lasts until the end of your next turn. You can maintain a Rage for up to 10 minutes."
        },
        {
          "id": "srd:feature:barbarian-1-unarmored-defense",
          "name": "Unarmored Defense",
          "description": "While you aren’t wearing any armor, your base Armor Class equals 10 plus your Dexterity and Constitution modifiers. You can use a Shield and still gain this benefit."
        },
        {
          "id": "srd:feature:barbarian-1-weapon-mastery",
          "name": "Weapon Mastery",
          "description": "Your training with weapons allows you to use the mastery properties of two kinds of Simple or Martial Melee weapons of your choice, such as Greataxes and Handaxes. Whenever you finish a Long Rest, you can practice weapon drills and change one of those weapon choices. When you reach certain Barbarian levels, you gain the ability to use the mastery properties of more kinds of weapons, as shown in the Weapon Mastery column of the Barbarian Features table."
        }
      ],
      "columns": {
        "weaponMastery": 2,
        "rages": 2,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-1-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:barbarian-2-danger-sense",
          "name": "Danger Sense",
          "description": "You gain an uncanny sense of when things aren’t as they should be, giving you an edge when you dodge perils. You have Advantage on Dexterity saving throws unless you have the Incapacitated condition."
        },
        {
          "id": "srd:feature:barbarian-2-reckless-attack",
          "name": "Reckless Attack",
          "description": "You can throw aside all concern for defense to attack with increased ferocity. When you make your first attack roll on your turn, you can decide to attack recklessly. Doing so gives you Advantage on attack rolls using Strength until the start of your next turn, but attack rolls against you have Advantage during that time."
        }
      ],
      "columns": {
        "weaponMastery": 2,
        "rages": 2,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-2-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:barbarian-3-barbarian-subclass",
          "name": "Barbarian Subclass",
          "description": "You gain a Barbarian subclass of your choice. The Path of the Berserker subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Barbarian levels. For the rest of your career, you gain each of your subclass’s features that are of your Barbarian level or lower."
        },
        {
          "id": "srd:feature:barbarian-3-primal-knowledge",
          "name": "Primal Knowledge",
          "description": "You gain proficiency in another skill of your choice from the skill list available to Barbarians at level 1. In addition, while your Rage is active, you can channel primal power when you attempt certain tasks; whenever you make an ability check using one of the following skills, you can make it as a Strength check even if it normally uses a different ability: Acrobatics, Intimidation, Perception, Stealth, or Survival. When you use this ability, your Strength represents primal power coursing through you, honing your agility, bearing, and senses."
        }
      ],
      "columns": {
        "weaponMastery": 2,
        "rages": 3,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-3-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 2,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        },
        {
          "id": "srd:choice:barbarian-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:path-of-the-berserker"
          ]
        },
        {
          "id": "srd:choice:barbarian-3-primal-knowledge",
          "label": "Primal Knowledge",
          "kind": "skill",
          "count": 1,
          "optionIds": [
            "srd:skill:animal-handling",
            "srd:skill:athletics",
            "srd:skill:intimidation",
            "srd:skill:nature",
            "srd:skill:perception",
            "srd:skill:survival"
          ],
          "duplicatePolicy": "exclude"
        }
      ]
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:barbarian-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Barbarian levels 8, 12, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "rages": 3,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-4-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        },
        {
          "id": "srd:choice:barbarian-4-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        }
      ]
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:barbarian-5-extra-attack",
          "name": "Extra Attack",
          "description": "You can attack twice instead of once whenever you take the Attack action on your turn."
        },
        {
          "id": "srd:feature:barbarian-5-fast-movement",
          "name": "Fast Movement",
          "description": "Your speed increases by 10 feet while you aren’t wearing Heavy armor."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "rages": 3,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-5-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:barbarian-6-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Barbarian subclass of your choice. The Path of the Berserker subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Barbarian levels. For the rest of your career, you gain each of your subclass’s features that are of your Barbarian level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "rages": 4,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-6-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:barbarian-7-feral-instinct",
          "name": "Feral Instinct",
          "description": "Your instincts are so honed that you have Advantage on Initiative rolls."
        },
        {
          "id": "srd:feature:barbarian-7-instinctive-pounce",
          "name": "Instinctive Pounce",
          "description": "As part of the Bonus Action you take to enter your Rage, you can move up to half your Speed."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "rages": 4,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-7-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:barbarian-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Barbarian levels 8, 12, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "rages": 4,
        "rageDamage": 2
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-8-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        },
        {
          "id": "srd:choice:barbarian-8-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        }
      ]
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:barbarian-9-brutal-strike",
          "name": "Brutal Strike",
          "description": "If you use Reckless Attack, you can forgo any Advantage on one Strength-based attack roll of your choice on your turn. The chosen attack roll mustn’t have Disadvantage. If the chosen attack roll hits, the target takes an extra 1d10 damage of the same type dealt by the weapon or Unarmed Strike, and you can cause one Brutal Strike effect of your choice. You have the following effect options. Forceful Blow. The target is pushed 15 feet straight away from you. You can then move up to half your Speed straight toward the target without provoking Opportunity Attacks. Hamstring Blow. The target’s Speed is reduced by 15 feet until the start of your next turn. A target can be affected by only one Hamstring Blow at a time— the most recent one."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "rages": 4,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-9-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:barbarian-10-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Barbarian subclass of your choice. The Path of the Berserker subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Barbarian levels. For the rest of your career, you gain each of your subclass’s features that are of your Barbarian level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 4,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-10-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:barbarian-11-relentless-rage",
          "name": "Relentless Rage",
          "description": "Your Rage can keep you fighting despite grievous wounds. If you drop to 0 Hit Points while your Rage is active and don’t die outright, you can make a DC 10 Constitution saving throw. If you succeed, your Hit Points instead change to a number equal to twice your Barbarian level. Each time you use this feature after the first, the DC increases by 5. When you finish a Short or Long Rest, the DC resets to 10."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 4,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-11-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:barbarian-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Barbarian levels 8, 12, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 5,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-12-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        },
        {
          "id": "srd:choice:barbarian-12-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        }
      ]
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:barbarian-13-improved-brutal-strike",
          "name": "Improved Brutal Strike",
          "description": "You have honed new ways to attack furiously. The following effects are now among your Brutal Strike options. Staggering Blow. The target has Disadvantage on the next saving throw it makes, and it can’t make Opportunity Attacks until the start of your next turn. Sundering Blow. Before the start of your next turn, the next attack roll made by another creature against the target gains a +5 bonus to the roll. An attack roll can gain only one Sundering Blow bonus."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 5,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-13-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:barbarian-14-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Barbarian subclass of your choice. The Path of the Berserker subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Barbarian levels. For the rest of your career, you gain each of your subclass’s features that are of your Barbarian level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 5,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-14-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:barbarian-15-persistent-rage",
          "name": "Persistent Rage",
          "description": "When you roll Initiative, you can regain all expended uses of Rage. After you regain uses of Rage in this way, you can’t do so again until you finish a Long Rest. In addition, your Rage is so fierce that it now lasts for 10 minutes without you needing to do anything to extend it from round to round. Your Rage ends early if you have the Unconscious condition (not just the Incapacitated condition) or don Heavy armor."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 5,
        "rageDamage": 3
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-15-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:barbarian-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Barbarian levels 8, 12, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 5,
        "rageDamage": 4
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-16-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        },
        {
          "id": "srd:choice:barbarian-16-ability-score-improvement",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        }
      ]
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:barbarian-17-improved-brutal-strike",
          "name": "Improved Brutal Strike",
          "description": "The extra damage of your Brutal Strike increases to 2d10. In addition, you can use two different Brutal Strike effects whenever you use your Brutal Strike feature."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 6,
        "rageDamage": 4
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-17-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:barbarian-18-indomitable-might",
          "name": "Indomitable Might",
          "description": "If your total for a Strength check or Strength saving throw is less than your Strength score, you can use that score in place of the total."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 6,
        "rageDamage": 4
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-18-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:barbarian-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Irresistible Offense is recommended."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 6,
        "rageDamage": 4
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-19-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        },
        {
          "id": "srd:choice:barbarian-19-epic-boon",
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
        }
      ]
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:barbarian-20-primal-champion",
          "name": "Primal Champion",
          "description": "You embody primal power. Your Strength and Constitution scores increase by 4, to a maximum of 25."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "rages": 6,
        "rageDamage": 4
      },
      "choices": [
        {
          "id": "srd:choice:barbarian-20-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
          "meleeOnly": true,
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
            "srd:weapon:whip"
          ]
        }
      ]
    }
  ]
};
