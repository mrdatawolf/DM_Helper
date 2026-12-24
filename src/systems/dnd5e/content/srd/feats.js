module.exports = [
  {
    "id": "srd:feat:alert",
    "name": "Alert",
    "description": "Origin Feat\nYou gain the following benefits.\nInitiative Proficiency. When you roll Initiative,\nyou can add your Proficiency Bonus to the roll.\nInitiative Swap. Immediately after you roll Initiative, you can swap your Initiative with the Initiative\nof one willing ally in the same combat. You can’t\nmake this swap if you or the ally has the Incapacitated condition.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [],
    "choices": [],
    "category": "Origin",
    "prerequisites": [],
    "repeatable": false
  },
  {
    "id": "srd:feat:magic-initiate",
    "name": "Magic Initiate",
    "description": "Origin Feat\n\nYou gain the following benefits.\nTwo Cantrips. You learn two cantrips of your\nchoice from the Cleric, Druid, or Wizard spell list.\nIntelligence, Wisdom, or Charisma is your spellcasting ability for this feat’s spells (choose when you\nselect this feat).\nLevel 1 Spell. Choose a level 1 spell from the same\nlist you selected for this feat’s cantrips. You always\nhave that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it\nin that way when you finish a Long Rest. You can\nalso cast the spell using any spell slots you have.\n\n\n\nSpell Change. Whenever you gain a new level, you\ncan replace one of the spells you chose for this feat\nwith a different spell of the same level from the chosen spell list.\nRepeatable. You can take this feat more than\nonce, but you must choose a different spell list each\ntime.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [
      {
        "id": "srd:grant:magic-initiate-spellcasting-none-0",
        "kind": "spellcasting",
        "targetId": null,
        "value": {
          "cantrips": 2,
          "level1": 1,
          "freeUses": 1,
          "recharge": "longRest",
          "spellChange": "onLevelGain"
        }
      }
    ],
    "choices": [
      {
        "id": "srd:choice:magic-initiate-spell-list",
        "label": "Spell list",
        "kind": "spellcasting",
        "count": 1,
        "optionIds": [
          "srd:spell-list:cleric",
          "srd:spell-list:druid",
          "srd:spell-list:wizard"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-casting-ability",
        "label": "Casting ability",
        "kind": "spellcasting",
        "count": 1,
        "optionIds": [
          "srd:ability:int",
          "srd:ability:wis",
          "srd:ability:cha"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-cleric-cantrips",
        "label": "Magic Initiate (Cleric): Cantrips",
        "kind": "spell",
        "count": 2,
        "spellListId": "srd:spell-list:cleric",
        "spellLevelMinimum": 0,
        "spellLevelMaximum": 0,
        "optionIds": [
          "srd:spell:guidance",
          "srd:spell:light",
          "srd:spell:mending",
          "srd:spell:resistance",
          "srd:spell:sacred-flame",
          "srd:spell:spare-the-dying",
          "srd:spell:thaumaturgy"
        ],
        "prerequisites": [
          {
            "kind": "option",
            "targetId": "srd:spell-list:cleric"
          }
        ],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-cleric-level-1-spell",
        "label": "Magic Initiate (Cleric): Level 1 Spell",
        "kind": "spell",
        "count": 1,
        "spellListId": "srd:spell-list:cleric",
        "spellLevelMinimum": 1,
        "spellLevelMaximum": 1,
        "optionIds": [
          "srd:spell:bane",
          "srd:spell:bless",
          "srd:spell:command",
          "srd:spell:create-or-destroy-water",
          "srd:spell:cure-wounds",
          "srd:spell:detect-evil-and-good",
          "srd:spell:detect-magic",
          "srd:spell:detect-poison-and-disease",
          "srd:spell:guiding-bolt",
          "srd:spell:healing-word",
          "srd:spell:inflict-wounds",
          "srd:spell:protection-from-evil-and-good",
          "srd:spell:purify-food-and-drink",
          "srd:spell:sanctuary",
          "srd:spell:shield-of-faith"
        ],
        "prerequisites": [
          {
            "kind": "option",
            "targetId": "srd:spell-list:cleric"
          }
        ],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-druid-cantrips",
        "label": "Magic Initiate (Druid): Cantrips",
        "kind": "spell",
        "count": 2,
        "spellListId": "srd:spell-list:druid",
        "spellLevelMinimum": 0,
        "spellLevelMaximum": 0,
        "optionIds": [
          "srd:spell:druidcraft",
          "srd:spell:elementalism",
          "srd:spell:guidance",
          "srd:spell:mending",
          "srd:spell:message",
          "srd:spell:poison-spray",
          "srd:spell:produce-flame",
          "srd:spell:resistance",
          "srd:spell:shillelagh",
          "srd:spell:spare-the-dying",
          "srd:spell:starry-wisp"
        ],
        "prerequisites": [
          {
            "kind": "option",
            "targetId": "srd:spell-list:druid"
          }
        ],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-druid-level-1-spell",
        "label": "Magic Initiate (Druid): Level 1 Spell",
        "kind": "spell",
        "count": 1,
        "spellListId": "srd:spell-list:druid",
        "spellLevelMinimum": 1,
        "spellLevelMaximum": 1,
        "optionIds": [
          "srd:spell:animal-friendship",
          "srd:spell:charm-person",
          "srd:spell:create-or-destroy-water",
          "srd:spell:cure-wounds",
          "srd:spell:detect-magic",
          "srd:spell:detect-poison-and-disease",
          "srd:spell:entangle",
          "srd:spell:faerie-fire",
          "srd:spell:fog-cloud",
          "srd:spell:goodberry",
          "srd:spell:healing-word",
          "srd:spell:ice-knife",
          "srd:spell:jump",
          "srd:spell:longstrider",
          "srd:spell:protection-from-evil-and-good",
          "srd:spell:purify-food-and-drink",
          "srd:spell:speak-with-animals",
          "srd:spell:thunderwave"
        ],
        "prerequisites": [
          {
            "kind": "option",
            "targetId": "srd:spell-list:druid"
          }
        ],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-wizard-cantrips",
        "label": "Magic Initiate (Wizard): Cantrips",
        "kind": "spell",
        "count": 2,
        "spellListId": "srd:spell-list:wizard",
        "spellLevelMinimum": 0,
        "spellLevelMaximum": 0,
        "optionIds": [
          "srd:spell:acid-splash",
          "srd:spell:chill-touch",
          "srd:spell:dancing-lights",
          "srd:spell:elementalism",
          "srd:spell:fire-bolt",
          "srd:spell:light",
          "srd:spell:mage-hand",
          "srd:spell:mending",
          "srd:spell:message",
          "srd:spell:minor-illusion",
          "srd:spell:poison-spray",
          "srd:spell:prestidigitation",
          "srd:spell:ray-of-frost",
          "srd:spell:shocking-grasp",
          "srd:spell:true-strike"
        ],
        "prerequisites": [
          {
            "kind": "option",
            "targetId": "srd:spell-list:wizard"
          }
        ],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:magic-initiate-wizard-level-1-spell",
        "label": "Magic Initiate (Wizard): Level 1 Spell",
        "kind": "spell",
        "count": 1,
        "spellListId": "srd:spell-list:wizard",
        "spellLevelMinimum": 1,
        "spellLevelMaximum": 1,
        "optionIds": [
          "srd:spell:alarm",
          "srd:spell:burning-hands",
          "srd:spell:charm-person",
          "srd:spell:chromatic-orb",
          "srd:spell:color-spray",
          "srd:spell:comprehend-languages",
          "srd:spell:detect-magic",
          "srd:spell:disguise-self",
          "srd:spell:expeditious-retreat",
          "srd:spell:false-life",
          "srd:spell:feather-fall",
          "srd:spell:find-familiar",
          "srd:spell:floating-disk",
          "srd:spell:fog-cloud",
          "srd:spell:grease",
          "srd:spell:hideous-laughter",
          "srd:spell:ice-knife",
          "srd:spell:identify",
          "srd:spell:illusory-script",
          "srd:spell:jump",
          "srd:spell:longstrider",
          "srd:spell:mage-armor",
          "srd:spell:magic-missile",
          "srd:spell:protection-from-evil-and-good",
          "srd:spell:ray-of-sickness",
          "srd:spell:shield",
          "srd:spell:silent-image",
          "srd:spell:sleep",
          "srd:spell:thunderwave",
          "srd:spell:unseen-servant"
        ],
        "prerequisites": [
          {
            "kind": "option",
            "targetId": "srd:spell-list:wizard"
          }
        ],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      }
    ],
    "category": "Origin",
    "prerequisites": [],
    "repeatable": true,
    "repeatability": {
      "distinctBy": "spellList"
    }
  },
  {
    "id": "srd:feat:savage-attacker",
    "name": "Savage Attacker",
    "description": "Origin Feat\n\nYou’ve trained to deal particularly damaging\nstrikes. Once per turn when you hit a target with\na weapon, you can roll the weapon’s damage dice\ntwice and use either roll against the target.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [],
    "choices": [],
    "category": "Origin",
    "prerequisites": [],
    "repeatable": false
  },
  {
    "id": "srd:feat:skilled",
    "name": "Skilled",
    "description": "Origin Feat\n\nYou gain proficiency in any combination of three\nskills or tools of your choice.\nRepeatable. You can take this feat more than\nonce.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [],
    "choices": [
      {
        "id": "srd:choice:skilled-proficiencies",
        "label": "Proficiencies",
        "kind": "proficiency",
        "count": 3,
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
          "srd:skill:survival",
          "srd:tool:alchemist-s-supplies",
          "srd:tool:brewer-s-supplies",
          "srd:tool:calligrapher-s-supplies",
          "srd:tool:carpenter-s-tools",
          "srd:tool:cartographer-s-tools",
          "srd:tool:cobbler-s-tools",
          "srd:tool:cook-s-utensils",
          "srd:tool:glassblower-s-tools",
          "srd:tool:jeweler-s-tools",
          "srd:tool:leatherworker-s-tools",
          "srd:tool:mason-s-tools",
          "srd:tool:painter-s-supplies",
          "srd:tool:potter-s-tools",
          "srd:tool:smith-s-tools",
          "srd:tool:tinker-s-tools",
          "srd:tool:weaver-s-tools",
          "srd:tool:woodcarver-s-tools",
          "srd:tool:disguise-kit",
          "srd:tool:forgery-kit",
          "srd:tool:herbalism-kit",
          "srd:tool:navigator-s-tools",
          "srd:tool:poisoner-s-kit",
          "srd:tool:thieves-tools",
          "srd:tool:bagpipes",
          "srd:tool:drum",
          "srd:tool:dulcimer",
          "srd:tool:flute",
          "srd:tool:horn",
          "srd:tool:lute",
          "srd:tool:lyre",
          "srd:tool:pan-flute",
          "srd:tool:shawm",
          "srd:tool:viol",
          "srd:tool:dice",
          "srd:tool:dragonchess",
          "srd:tool:playing-cards",
          "srd:tool:three-dragon-ante"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      }
    ],
    "category": "Origin",
    "prerequisites": [],
    "repeatable": true
  },
  {
    "id": "srd:feat:ability-score-improvement",
    "name": "Ability Score Improvement",
    "description": "General Feat (Prerequisite: Level 4+)\nIncrease one ability score of your choice by 2, or\nincrease two ability scores of your choice by 1. This\nfeat can’t increase an ability score above 20.\nRepeatable. You can take this feat more than\nonce.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [
      {
        "id": "srd:grant:ability-score-improvement-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex",
            "srd:ability:con",
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              2
            ],
            [
              1,
              1
            ]
          ],
          "maximum": 20
        }
      }
    ],
    "choices": [],
    "category": "General",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 4
      }
    ],
    "repeatable": true,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex",
        "srd:ability:con",
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          2
        ],
        [
          1,
          1
        ]
      ],
      "maximum": 20
    }
  },
  {
    "id": "srd:feat:grappler",
    "name": "Grappler",
    "description": "General Feat (Prerequisite: Level 4+, Strength or\nDexterity 13+)\n\nYou gain the following benefits.\nAbility Score Increase. Increase your Strength or\nDexterity score by 1, to a maximum of 20.\nPunch and Grab. When you hit a creature with an\nUnarmed Strike as part of the Attack action on your\nturn, you can use both the Damage and the Grapple\noption. You can use this benefit only once per turn.\nAttack Advantage. You have Advantage on attack\nrolls against a creature Grappled by you.\nFast Wrestler. You don’t have to spend extra\nmovement to move a creature Grappled by you if the\ncreature is your size or smaller.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [
      {
        "id": "srd:grant:grappler-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 20
        }
      }
    ],
    "choices": [],
    "category": "General",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 4
      },
      {
        "kind": "any",
        "predicates": [
          {
            "kind": "abilityMinimum",
            "ability": "STR",
            "minimum": 13
          },
          {
            "kind": "abilityMinimum",
            "ability": "DEX",
            "minimum": 13
          }
        ]
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 20
    }
  },
  {
    "id": "srd:feat:archery",
    "name": "Archery",
    "description": "Fighting Style Feat (Prerequisite: Fighting Style\nFeature)\nYou gain a +2 bonus to attack rolls you make with\nRanged weapons.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 87"
    },
    "grants": [],
    "choices": [],
    "category": "Fighting Style",
    "prerequisites": [
      {
        "kind": "option",
        "targetId": "srd:feature:fighting-style"
      }
    ],
    "repeatable": false
  },
  {
    "id": "srd:feat:defense",
    "name": "Defense",
    "description": "Fighting Style Feat (Prerequisite: Fighting Style\nFeature)\nWhile you’re wearing Light, Medium, or Heavy armor, you gain a +1 bonus to Armor Class.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [],
    "choices": [],
    "category": "Fighting Style",
    "prerequisites": [
      {
        "kind": "option",
        "targetId": "srd:feature:fighting-style"
      }
    ],
    "repeatable": false
  },
  {
    "id": "srd:feat:great-weapon-fighting",
    "name": "Great Weapon Fighting",
    "description": "Fighting Style Feat (Prerequisite: Fighting Style\nFeature)\n\nWhen you roll damage for an attack you make with\na Melee weapon that you are holding with two\nhands, you can treat any 1 or 2 on a damage die as a\n3. The weapon must have the Two-Handed or Versatile property to gain this benefit.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [],
    "choices": [],
    "category": "Fighting Style",
    "prerequisites": [
      {
        "kind": "option",
        "targetId": "srd:feature:fighting-style"
      }
    ],
    "repeatable": false
  },
  {
    "id": "srd:feat:two-weapon-fighting",
    "name": "Two-Weapon Fighting",
    "description": "Fighting Style Feat (Prerequisite: Fighting Style\nFeature)\n\nWhen you make an extra attack as a result of using\na weapon that has the Light property, you can add\nyour ability modifier to the damage of that attack if\nyou aren’t already adding it to the damage.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [],
    "choices": [],
    "category": "Fighting Style",
    "prerequisites": [
      {
        "kind": "option",
        "targetId": "srd:feature:fighting-style"
      }
    ],
    "repeatable": false
  },
  {
    "id": "srd:feat:boon-of-combat-prowess",
    "name": "Boon of Combat Prowess",
    "description": "Epic Boon Feat (Prerequisite: Level 19+)\nYou gain the following benefits.\nAbility Score Increase. Increase one ability score\nof your choice by 1, to a maximum of 30.\nPeerless Aim. When you miss with an attack roll,\nyou can hit instead. Once you use this benefit, you\ncan’t use it again until the start of your next turn.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-combat-prowess-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex",
            "srd:ability:con",
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex",
        "srd:ability:con",
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  },
  {
    "id": "srd:feat:boon-of-dimensional-travel",
    "name": "Boon of Dimensional Travel",
    "description": "Epic Boon Feat (Prerequisite: Level 19+)\n\nYou gain the following benefits.\nAbility Score Increase. Increase one ability score\nof your choice by 1, to a maximum of 30.\nBlink Steps. Immediately after you take the Attack action or the Magic action, you can teleport up\nto 30 feet to an unoccupied space you can see.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-dimensional-travel-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex",
            "srd:ability:con",
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex",
        "srd:ability:con",
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  },
  {
    "id": "srd:feat:boon-of-fate",
    "name": "Boon of Fate",
    "description": "Epic Boon Feat (Prerequisite: Level 19+)\n\nYou gain the following benefits.\nAbility Score Increase. Increase one ability score\nof your choice by 1, to a maximum of 30.\nImprove Fate. When you or another creature\nwithin 60 feet of you succeeds on or fails a D20\nTest, you can roll 2d4 and apply the total rolled as a\n\nbonus or penalty to the d20 roll. Once you use this\nbenefit, you can’t use it again until you roll Initiative\nor finish a Short or Long Rest.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-fate-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex",
            "srd:ability:con",
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex",
        "srd:ability:con",
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  },
  {
    "id": "srd:feat:boon-of-irresistible-offense",
    "name": "Boon of Irresistible Offense",
    "description": "Epic Boon Feat (Prerequisite: Level 19+)\n\nYou gain the following benefits.\nAbility Score Increase. Increase your Strength or\nDexterity score by 1, to a maximum of 30.\nOvercome Defenses. The Bludgeoning, Piercing, and Slashing damage you deal always ignores\nResistance.\nOverwhelming Strike. When you roll a 20 on the\nd20 for an attack roll, you can deal extra damage\nto the target equal to the ability score increased by\nthis feat. The extra damage’s type is the same as the\nattack’s type.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-irresistible-offense-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  },
  {
    "id": "srd:feat:boon-of-spell-recall",
    "name": "Boon of Spell Recall",
    "description": "Epic Boon Feat (Prerequisite: Level 19+, Spellcasting\nFeature)\n\nYou gain the following benefits.\nAbility Score Increase. Increase your Intelligence,\nWisdom, or Charisma score by 1, to a maximum of\n30.\nFree Casting. Whenever you cast a spell with a\nlevel 1–4 spell slot, roll 1d4. If the number you roll is\nthe same as the slot’s level, the slot isn’t expended.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-spell-recall-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      },
      {
        "kind": "option",
        "targetId": "srd:feature:spellcasting"
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  },
  {
    "id": "srd:feat:boon-of-the-night-spirit",
    "name": "Boon of the Night Spirit",
    "description": "Epic Boon Feat (Prerequisite: Level 19+)\n\nYou gain the following benefits.\nAbility Score Increase. Increase one ability score\nof your choice by 1, to a maximum of 30.\nMerge with Shadows. While within Dim Light or\nDarkness, you can give yourself the Invisible condition as a Bonus Action. The condition ends on you\nimmediately after you take an action, a Bonus Action, or a Reaction.\nShadowy Form. While within Dim Light or Darkness, you have Resistance to all damage except Psychic and Radiant.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-the-night-spirit-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex",
            "srd:ability:con",
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex",
        "srd:ability:con",
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  },
  {
    "id": "srd:feat:boon-of-truesight",
    "name": "Boon of Truesight",
    "description": "Epic Boon Feat (Prerequisite: Level 19+)\n\nYou gain the following benefits.\nAbility Score Increase. Increase one ability score\nof your choice by 1, to a maximum of 30.\nTruesight. You have Truesight with a range of 60\nfeet.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 88"
    },
    "grants": [
      {
        "id": "srd:grant:boon-of-truesight-abilityincrease-none-0",
        "kind": "abilityIncrease",
        "targetId": null,
        "value": {
          "abilities": [
            "srd:ability:str",
            "srd:ability:dex",
            "srd:ability:con",
            "srd:ability:int",
            "srd:ability:wis",
            "srd:ability:cha"
          ],
          "patterns": [
            [
              1
            ]
          ],
          "maximum": 30
        }
      }
    ],
    "choices": [],
    "category": "Epic Boon",
    "prerequisites": [
      {
        "kind": "level",
        "minimum": 19
      }
    ],
    "repeatable": false,
    "abilityIncrease": {
      "abilities": [
        "srd:ability:str",
        "srd:ability:dex",
        "srd:ability:con",
        "srd:ability:int",
        "srd:ability:wis",
        "srd:ability:cha"
      ],
      "patterns": [
        [
          1
        ]
      ],
      "maximum": 30
    }
  }
];
