module.exports = {
  "id": "srd:class:fighter",
  "name": "Fighter",
  "hitDie": 10,
  "primary": [
    "STR",
    "DEX"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "STR",
    "CON"
  ],
  "minStats": {
    "STR": 13,
    "_or_": {
      "DEX": 13
    }
  },
  "desc": "Masters of martial combat, skilled with all weapons and armour.",
  "description": "Fighter Class Features As a Fighter, you gain the following class features when you reach the specified Fighter levels. These features are listed on the Fighter Features table.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 47–48"
  },
  "choices": [
    {
      "id": "srd:choice:fighter-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "optionIds": [
        "srd:skill:acrobatics",
        "srd:skill:animal-handling",
        "srd:skill:athletics",
        "srd:skill:history",
        "srd:skill:insight",
        "srd:skill:intimidation",
        "srd:skill:persuasion",
        "srd:skill:perception",
        "srd:skill:survival"
      ],
      "duplicatePolicy": "exclude"
    }
  ],
  "grants": [
    {
      "id": "srd:grant:fighter-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:fighter-armor-medium",
      "kind": "armor",
      "targetId": null,
      "value": "Medium"
    },
    {
      "id": "srd:grant:fighter-armor-heavy",
      "kind": "armor",
      "targetId": null,
      "value": "Heavy"
    },
    {
      "id": "srd:grant:fighter-armor-shields",
      "kind": "armor",
      "targetId": null,
      "value": "Shields"
    },
    {
      "id": "srd:grant:fighter-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:fighter-weapon-martial",
      "kind": "weapon",
      "targetId": null,
      "value": "Martial"
    },
    {
      "id": "srd:grant:fighter-save-str",
      "kind": "save",
      "targetId": null,
      "value": "STR"
    },
    {
      "id": "srd:grant:fighter-save-con",
      "kind": "save",
      "targetId": null,
      "value": "CON"
    }
  ],
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:champion"
  ],
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:fighter-1-fighting-style",
          "name": "Fighting Style",
          "description": "You have honed your martial prowess and gain a Fighting Style feat of your choice (see “Feats”). Defense is recommended. Whenever you gain a Fighter level, you can replace the feat you chose with a different Fighting Style feat."
        },
        {
          "id": "srd:feature:fighter-1-second-wind",
          "name": "Second Wind",
          "description": "You have a limited well of physical and mental stamina that you can draw on. As a Bonus Action, you can use it to regain Hit Points equal to 1d10 plus your Fighter level. You can use this feature twice. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. When you reach certain Fighter levels, you gain more uses of this feature, as shown in the Second Wind column of the Fighter Features table."
        },
        {
          "id": "srd:feature:fighter-1-weapon-mastery",
          "name": "Weapon Mastery",
          "description": "Your training with weapons allows you to use the mastery properties of three kinds of Simple or Martial weapons of your choice. Whenever you finish a Long Rest, you can practice weapon drills and change one of those weapon choices. When you reach certain Fighter levels, you gain the ability to use the mastery properties of more kinds of weapons, as shown in the Weapon Mastery column of the Fighter Features table."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "secondWind": 2,
        "actionSurge": 0,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-1-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-1-fighting-style",
          "label": "Fighting Style",
          "kind": "feat",
          "count": 1,
          "category": "Fighting Style",
          "optionIds": [
            "srd:feat:archery",
            "srd:feat:defense",
            "srd:feat:great-weapon-fighting",
            "srd:feat:two-weapon-fighting"
          ]
        }
      ]
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:fighter-2-action-surge",
          "name": "Action Surge",
          "description": "You can push yourself beyond your normal limits for a moment. On your turn, you can take one additional action, except the Magic action. Once you use this feature, you can’t do so again until you finish a Short or Long Rest. Starting at level 17, you can use it twice before a rest but only once on a turn."
        },
        {
          "id": "srd:feature:fighter-2-tactical-mind",
          "name": "Tactical Mind",
          "description": "You have a mind for tactics on and off the battlefield. When you fail an ability check, you can expend a use of your Second Wind to push yourself toward success. Rather than regaining Hit Points, you roll 1d10 and add the number rolled to the ability check, potentially turning it into a success. If the check still fails, this use of Second Wind isn’t expended."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "secondWind": 2,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-2-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-3-fighter-subclass",
          "name": "Fighter Subclass",
          "description": "You gain a Fighter subclass of your choice. The Champion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Fighter levels. For the rest of your career, you gain each of your subclass’s features that are of your Fighter level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 3,
        "secondWind": 2,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-3-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 3,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:champion"
          ]
        }
      ]
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:fighter-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Fighter levels 6, 8, 12, 14, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "secondWind": 3,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-4-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-4-ability-score-improvement",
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
          "id": "srd:feature:fighter-5-extra-attack",
          "name": "Extra Attack",
          "description": "You can attack twice instead of once whenever you take the Attack action on your turn."
        },
        {
          "id": "srd:feature:fighter-5-tactical-shift",
          "name": "Tactical Shift",
          "description": "Whenever you activate your Second Wind with a Bonus Action, you can move up to half your Speed without provoking Opportunity Attacks."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "secondWind": 3,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-5-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-6-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Fighter levels 6, 8, 12, 14, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "secondWind": 3,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-6-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-6-ability-score-improvement",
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
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:fighter-7-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Fighter subclass of your choice. The Champion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Fighter levels. For the rest of your career, you gain each of your subclass’s features that are of your Fighter level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "secondWind": 3,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-7-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Fighter levels 6, 8, 12, 14, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "secondWind": 3,
        "actionSurge": 1,
        "indomitable": 0
      },
      "choices": [
        {
          "id": "srd:choice:fighter-8-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-8-ability-score-improvement",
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
          "id": "srd:feature:fighter-9-indomitable",
          "name": "Indomitable",
          "description": "If you fail a saving throw, you can reroll it with a bonus equal to your Fighter level. You must use the new roll, and you can’t use this feature again until you finish a Long Rest. You can use this feature twice before a Long Rest starting at level 13 and three times before a Long Rest starting at level 17."
        },
        {
          "id": "srd:feature:fighter-9-tactical-master",
          "name": "Tactical Master",
          "description": "When you attack with a weapon whose mastery property you can use, you can replace that property with the Push, Sap, or Slow property for that attack."
        }
      ],
      "columns": {
        "weaponMastery": 4,
        "secondWind": 3,
        "actionSurge": 1,
        "indomitable": 1
      },
      "choices": [
        {
          "id": "srd:choice:fighter-9-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 4,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-10-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Fighter subclass of your choice. The Champion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Fighter levels. For the rest of your career, you gain each of your subclass’s features that are of your Fighter level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 5,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 1
      },
      "choices": [
        {
          "id": "srd:choice:fighter-10-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 5,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
      "level": 11,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:fighter-11-two-extra-attacks",
          "name": "Two Extra Attacks",
          "description": "You can attack three times instead of once whenever you take the Attack action on your turn."
        }
      ],
      "columns": {
        "weaponMastery": 5,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 1
      },
      "choices": [
        {
          "id": "srd:choice:fighter-11-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 5,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Fighter levels 6, 8, 12, 14, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 5,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 1
      },
      "choices": [
        {
          "id": "srd:choice:fighter-12-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 5,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-12-ability-score-improvement",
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
          "id": "srd:feature:fighter-13-indomitable",
          "name": "Indomitable",
          "description": "If you fail a saving throw, you can reroll it with a bonus equal to your Fighter level. You must use the new roll, and you can’t use this feature again until you finish a Long Rest. You can use this feature twice before a Long Rest starting at level 13 and three times before a Long Rest starting at level 17."
        },
        {
          "id": "srd:feature:fighter-13-studied-attacks",
          "name": "Studied Attacks",
          "description": "You study your opponents and learn from each attack you make. If you make an attack roll against a creature and miss, you have Advantage on your next attack roll against that creature before the end of your next turn."
        }
      ],
      "columns": {
        "weaponMastery": 5,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 2
      },
      "choices": [
        {
          "id": "srd:choice:fighter-13-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 5,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-14-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Fighter levels 6, 8, 12, 14, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 5,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 2
      },
      "choices": [
        {
          "id": "srd:choice:fighter-14-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 5,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-14-ability-score-improvement",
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
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:fighter-15-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Fighter subclass of your choice. The Champion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Fighter levels. For the rest of your career, you gain each of your subclass’s features that are of your Fighter level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 5,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 2
      },
      "choices": [
        {
          "id": "srd:choice:fighter-15-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 5,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:fighter-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Fighter levels 6, 8, 12, 14, and 16."
        }
      ],
      "columns": {
        "weaponMastery": 6,
        "secondWind": 4,
        "actionSurge": 1,
        "indomitable": 2
      },
      "choices": [
        {
          "id": "srd:choice:fighter-16-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 6,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-16-ability-score-improvement",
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
          "id": "srd:feature:fighter-17-action-surge",
          "name": "Action Surge",
          "description": "You can push yourself beyond your normal limits for a moment. On your turn, you can take one additional action, except the Magic action. Once you use this feature, you can’t do so again until you finish a Short or Long Rest. Starting at level 17, you can use it twice before a rest but only once on a turn."
        },
        {
          "id": "srd:feature:fighter-17-indomitable",
          "name": "Indomitable",
          "description": "If you fail a saving throw, you can reroll it with a bonus equal to your Fighter level. You must use the new roll, and you can’t use this feature again until you finish a Long Rest. You can use this feature twice before a Long Rest starting at level 13 and three times before a Long Rest starting at level 17."
        }
      ],
      "columns": {
        "weaponMastery": 6,
        "secondWind": 4,
        "actionSurge": 2,
        "indomitable": 3
      },
      "choices": [
        {
          "id": "srd:choice:fighter-17-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 6,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-18-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Fighter subclass of your choice. The Champion subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Fighter levels. For the rest of your career, you gain each of your subclass’s features that are of your Fighter level or lower."
        }
      ],
      "columns": {
        "weaponMastery": 6,
        "secondWind": 4,
        "actionSurge": 2,
        "indomitable": 3
      },
      "choices": [
        {
          "id": "srd:choice:fighter-18-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 6,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:feature:fighter-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Combat Prowess is recommended."
        }
      ],
      "columns": {
        "weaponMastery": 6,
        "secondWind": 4,
        "actionSurge": 2,
        "indomitable": 3
      },
      "choices": [
        {
          "id": "srd:choice:fighter-19-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 6,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
          "id": "srd:choice:fighter-19-epic-boon",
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
          "id": "srd:feature:fighter-20-three-extra-attacks",
          "name": "Three Extra Attacks",
          "description": "You can attack four times instead of once whenever you take the Attack action on your turn."
        }
      ],
      "columns": {
        "weaponMastery": 6,
        "secondWind": 4,
        "actionSurge": 2,
        "indomitable": 3
      },
      "choices": [
        {
          "id": "srd:choice:fighter-20-weapon-mastery",
          "label": "Weapon Mastery",
          "kind": "mastery",
          "count": 6,
          "selectionMode": "total",
          "weaponCategories": [
            "Simple",
            "Martial"
          ],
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
