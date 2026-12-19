module.exports = {
  "id": "srd:class:monk",
  "name": "Monk",
  "hitDie": 8,
  "primary": [
    "DEX",
    "WIS"
  ],
  "secondary": [],
  "saves": [
    "STR",
    "DEX"
  ],
  "minStats": {
    "DEX": 13,
    "WIS": 13
  },
  "desc": "Disciplined martial artists who harness ki to perform extraordinary feats.",
  "description": "As a Monk, you gain the following class features when you reach the specified Monk levels. These features are listed in the Monk Features table.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 49–52"
  },
  "choices": [
    {
      "id": "srd:choice:monk-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "optionIds": [
        "srd:skill:acrobatics",
        "srd:skill:athletics",
        "srd:skill:history",
        "srd:skill:insight",
        "srd:skill:religion",
        "srd:skill:stealth"
      ],
      "duplicatePolicy": "exclude"
    },
    {
      "id": "srd:choice:monk-tool-proficiencies",
      "label": "Tool Proficiencies",
      "kind": "tool",
      "count": 1,
      "optionIds": [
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
      ],
      "duplicatePolicy": "exclude"
    }
  ],
  "grants": [
    {
      "id": "srd:grant:monk-save-str",
      "kind": "save",
      "targetId": null,
      "value": "STR"
    },
    {
      "id": "srd:grant:monk-save-dex",
      "kind": "save",
      "targetId": null,
      "value": "DEX"
    },
    {
      "id": "srd:grant:monk-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:monk-weapon-martial-weapons-that-have-the-light-property",
      "kind": "weapon",
      "targetId": null,
      "value": "Martial weapons that have the Light property"
    }
  ],
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:warrior-of-the-open-hand"
  ],
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:monk-1-martial-arts",
          "name": "Martial Arts",
          "description": "Your practice of martial arts gives you mastery of combat styles that use your Unarmed Strike and Monk weapons, which are the following: • Simple Melee weapons • Martial Melee weapons that have the Light property You gain the following benefits while you are unarmed or wielding only Monk weapons and you aren’t wearing armor or wielding a Shield. Bonus Unarmed Strike. You can make an Unarmed Strike as a Bonus Action. Martial Arts Die. You can roll 1d6 in place of the normal damage of your Unarmed Strike or Monk weapons. This die changes as you gain Monk levels, as shown in the Martial Arts column of the Monk Features table. Dexterous Attacks. You can use your Dexterity modifier instead of your Strength modifier for the attack and damage rolls of your Unarmed Strikes and Monk weapons. In addition, when you use the Grapple or Shove option of your Unarmed Strike, you can use your Dexterity modifier instead of your Strength modifier to determine the save DC."
        },
        {
          "id": "srd:feature:monk-1-unarmored-defense",
          "name": "Unarmored Defense",
          "description": "While you aren’t wearing armor or wielding a Shield, your base Armor Class equals 10 plus your Dexterity and Wisdom modifiers."
        }
      ],
      "columns": {
        "martialArts": "1d6",
        "focusPoints": 0,
        "unarmoredMovement": 0
      },
      "choices": []
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:monk-2-monk-s-focus",
          "name": "Monk’s Focus",
          "description": "Your focus and martial training allow you to harness a well of extraordinary energy within yourself. This energy is represented by Focus Points. Your Monk level determines the number of points you have, as shown in the Focus Points column of the Monk Features table. You can expend these points to enhance or fuel certain Monk features. You start knowing three such features: Flurry of Blows, Patient Defense, and Step of the Wind, each of which is detailed below. When you expend a Focus Point, it is unavailable until you finish a Short or Long Rest, at the end of which you regain all your expended points. Some features that use Focus Points require your target to make a saving throw. The save DC equals 8 plus your Wisdom modifier and Proficiency Bonus. Flurry of Blows. You can expend 1 Focus Point to make two Unarmed Strikes as a Bonus Action. Patient Defense. You can take the Disengage action as a Bonus Action. Alternatively, you can expend 1 Focus Point to take both the Disengage and the Dodge actions as a Bonus Action. Step of the Wind. You can take the Dash action as a Bonus Action. Alternatively, you can expend 1 Focus Point to take both the Disengage and Dash actions as a Bonus Action, and your jump distance is doubled for the turn."
        },
        {
          "id": "srd:feature:monk-2-unarmored-movement",
          "name": "Unarmored Movement",
          "description": "Your speed increases by 10 feet while you aren’t wearing armor or wielding a Shield. This bonus increases when you reach certain Monk levels, as shown on the Monk Features table."
        },
        {
          "id": "srd:feature:monk-2-uncanny-metabolism",
          "name": "Uncanny Metabolism",
          "description": "When you roll Initiative, you can regain all expended Focus Points. When you do so, roll your Martial Arts die, and regain a number of Hit Points equal to your Monk level plus the number rolled. Once you use this feature, you can’t use it again until you finish a Long Rest."
        }
      ],
      "columns": {
        "martialArts": "1d6",
        "focusPoints": 2,
        "unarmoredMovement": 10
      },
      "choices": []
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:monk-3-deflect-attacks",
          "name": "Deflect Attacks",
          "description": "When an attack roll hits you and its damage includes Bludgeoning, Piercing, or Slashing damage, you can take a Reaction to reduce the attack’s total damage against you. The reduction equals 1d10 plus your Dexterity modifier and Monk level. If you reduce the damage to 0, you can expend 1 Focus Point to redirect some of the attack’s force. If you do so, choose a creature you can see within 5 feet of yourself if the attack was a melee attack or a creature you can see within 60 feet of yourself that isn’t behind Total Cover if the attack was a ranged attack. That creature must succeed on a Dexterity saving throw or take damage equal to two rolls of your Martial Arts die plus your Dexterity modifier. The damage is the same type dealt by the attack."
        },
        {
          "id": "srd:feature:monk-3-monk-subclass",
          "name": "Monk Subclass",
          "description": "You gain a Monk subclass of your choice. The Warrior of the Open Hand subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Monk levels. For the rest of your career, you gain each of your subclass’s features that are of your Monk level or lower."
        }
      ],
      "columns": {
        "martialArts": "1d6",
        "focusPoints": 3,
        "unarmoredMovement": 10
      },
      "choices": [
        {
          "id": "srd:choice:monk-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:warrior-of-the-open-hand"
          ]
        }
      ]
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:monk-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Monk levels 8, 12, and 16."
        },
        {
          "id": "srd:feature:monk-4-slow-fall",
          "name": "Slow Fall",
          "description": "You can take a Reaction when you fall to reduce any damage you take from the fall by an amount equal to five times your Monk level."
        }
      ],
      "columns": {
        "martialArts": "1d6",
        "focusPoints": 4,
        "unarmoredMovement": 10
      },
      "choices": [
        {
          "id": "srd:choice:monk-4-ability-score-improvement",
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
          "id": "srd:feature:monk-5-extra-attack",
          "name": "Extra Attack",
          "description": "You can attack twice instead of once whenever you take the Attack action on your turn."
        },
        {
          "id": "srd:feature:monk-5-stunning-strike",
          "name": "Stunning Strike",
          "description": "Once per turn when you hit a creature with a Monk weapon or an Unarmed Strike, you can expend 1 Focus Point to attempt a stunning strike. The target must make a Constitution saving throw. On a failed save, the target has the Stunned condition until the start of your next turn. On a successful save, the target’s Speed is halved until the start of your next turn, and the next attack roll made against the target before then has Advantage."
        }
      ],
      "columns": {
        "martialArts": "1d8",
        "focusPoints": 5,
        "unarmoredMovement": 10
      },
      "choices": []
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:monk-6-empowered-strikes",
          "name": "Empowered Strikes",
          "description": "Whenever you deal damage with your Unarmed Strike, it can deal your choice of Force damage or its normal damage type."
        },
        {
          "id": "srd:feature:monk-6-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Monk subclass of your choice. The Warrior of the Open Hand subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Monk levels. For the rest of your career, you gain each of your subclass’s features that are of your Monk level or lower."
        }
      ],
      "columns": {
        "martialArts": "1d8",
        "focusPoints": 6,
        "unarmoredMovement": 15
      },
      "choices": []
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:monk-7-evasion",
          "name": "Evasion",
          "description": "When you’re subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw and only half damage if you fail. You don’t benefit from this feature if you have the Incapacitated condition."
        }
      ],
      "columns": {
        "martialArts": "1d8",
        "focusPoints": 7,
        "unarmoredMovement": 15
      },
      "choices": []
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:monk-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Monk levels 8, 12, and 16."
        }
      ],
      "columns": {
        "martialArts": "1d8",
        "focusPoints": 8,
        "unarmoredMovement": 15
      },
      "choices": [
        {
          "id": "srd:choice:monk-8-ability-score-improvement",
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
          "id": "srd:feature:monk-9-acrobatic-movement",
          "name": "Acrobatic Movement",
          "description": "While you aren’t wearing armor or wielding a Shield, you gain the ability to move along vertical surfaces and across liquids on your turn without falling during the movement."
        }
      ],
      "columns": {
        "martialArts": "1d8",
        "focusPoints": 9,
        "unarmoredMovement": 15
      },
      "choices": []
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:monk-10-heightened-focus",
          "name": "Heightened Focus",
          "description": "Your Flurry of Blows, Patient Defense, and Step of the Wind gain the following benefits. Flurry of Blows. You can expend 1 Focus Point to use Flurry of Blows and make three Unarmed Strikes with it instead of two. Patient Defense. When you expend a Focus Point to use Patient Defense, you gain a number of Temporary Hit Points equal to two rolls of your Martial Arts die. Step of the Wind. When you expend a Focus Point to use Step of the Wind, you can choose a willing creature within 5 feet of yourself that is Large or smaller. You move the creature with you until the end of your turn. The creature’s movement doesn’t provoke Opportunity Attacks."
        },
        {
          "id": "srd:feature:monk-10-self-restoration",
          "name": "Self-Restoration",
          "description": "Through sheer force of will, you can remove one of the following conditions from yourself at the end of each of your turns: Charmed, Frightened, or Poisoned. In addition, forgoing food and drink doesn’t give you levels of Exhaustion."
        }
      ],
      "columns": {
        "martialArts": "1d8",
        "focusPoints": 10,
        "unarmoredMovement": 20
      },
      "choices": []
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:monk-11-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Monk subclass of your choice. The Warrior of the Open Hand subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Monk levels. For the rest of your career, you gain each of your subclass’s features that are of your Monk level or lower."
        }
      ],
      "columns": {
        "martialArts": "1d10",
        "focusPoints": 11,
        "unarmoredMovement": 20
      },
      "choices": []
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:monk-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Monk levels 8, 12, and 16."
        }
      ],
      "columns": {
        "martialArts": "1d10",
        "focusPoints": 12,
        "unarmoredMovement": 20
      },
      "choices": [
        {
          "id": "srd:choice:monk-12-ability-score-improvement",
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
          "id": "srd:feature:monk-13-deflect-energy",
          "name": "Deflect Energy",
          "description": "You can now use your Deflect Attacks feature against attacks that deal any damage type, not just Bludgeoning, Piercing, or Slashing."
        }
      ],
      "columns": {
        "martialArts": "1d10",
        "focusPoints": 13,
        "unarmoredMovement": 20
      },
      "choices": []
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:monk-14-disciplined-survivor",
          "name": "Disciplined Survivor",
          "description": "Your physical and mental discipline grant you proficiency in all saving throws. Additionally, whenever you make a saving throw and fail, you can expend 1 Focus Point to reroll it, and you must use the new roll."
        }
      ],
      "columns": {
        "martialArts": "1d10",
        "focusPoints": 14,
        "unarmoredMovement": 25
      },
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:monk-14-save-con",
          "kind": "save",
          "targetId": null,
          "value": "CON"
        },
        {
          "id": "srd:grant:monk-14-save-int",
          "kind": "save",
          "targetId": null,
          "value": "INT"
        },
        {
          "id": "srd:grant:monk-14-save-wis",
          "kind": "save",
          "targetId": null,
          "value": "WIS"
        },
        {
          "id": "srd:grant:monk-14-save-cha",
          "kind": "save",
          "targetId": null,
          "value": "CHA"
        }
      ]
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:monk-15-perfect-focus",
          "name": "Perfect Focus",
          "description": "When you roll Initiative and don’t use Uncanny Metabolism, you regain expended Focus Points until you have 4 if you have 3 or fewer."
        }
      ],
      "columns": {
        "martialArts": "1d10",
        "focusPoints": 15,
        "unarmoredMovement": 25
      },
      "choices": []
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:monk-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Monk levels 8, 12, and 16."
        }
      ],
      "columns": {
        "martialArts": "1d10",
        "focusPoints": 16,
        "unarmoredMovement": 25
      },
      "choices": [
        {
          "id": "srd:choice:monk-16-ability-score-improvement",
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
          "id": "srd:feature:monk-17-subclass-feature",
          "name": "Subclass Feature",
          "description": "You gain a Monk subclass of your choice. The Warrior of the Open Hand subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Monk levels. For the rest of your career, you gain each of your subclass’s features that are of your Monk level or lower."
        }
      ],
      "columns": {
        "martialArts": "1d12",
        "focusPoints": 17,
        "unarmoredMovement": 25
      },
      "choices": []
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:monk-18-superior-defense",
          "name": "Superior Defense",
          "description": "At the start of your turn, you can expend 3 Focus Points to bolster yourself against harm for 1 minute or until you have the Incapacitated condition. During that time, you have Resistance to all damage except Force damage."
        }
      ],
      "columns": {
        "martialArts": "1d12",
        "focusPoints": 18,
        "unarmoredMovement": 30
      },
      "choices": []
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:monk-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Irresistible Offense is recommended."
        }
      ],
      "columns": {
        "martialArts": "1d12",
        "focusPoints": 19,
        "unarmoredMovement": 30
      },
      "choices": [
        {
          "id": "srd:choice:monk-19-epic-boon",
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
          "id": "srd:feature:monk-20-body-and-mind",
          "name": "Body and Mind",
          "description": "You have developed your body and mind to new heights. Your Dexterity and Wisdom scores increase by 4, to a maximum of 25."
        }
      ],
      "columns": {
        "martialArts": "1d12",
        "focusPoints": 20,
        "unarmoredMovement": 30
      },
      "choices": []
    }
  ]
};
