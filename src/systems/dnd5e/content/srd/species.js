module.exports = [
  {
    "id": "srd:species:dragonborn",
    "name": "Dragonborn",
    "description": "Creature Type: Humanoid\nSize: Medium (about 5–7 feet tall)\nSpeed: 30 feet\nAs a Dragonborn, you have these special traits.\nDraconic Ancestry. Your lineage stems from a\ndragon progenitor. Choose the kind of dragon from\nthe Draconic Ancestors table. Your choice affects\nyour Breath Weapon and Damage Resistance traits\nas well as your appearance.\n\nDraconic Ancestors\n\nDragon Damage Type\n\nDragon Damage Type\n\nBlack\n\nAcid\n\nGold\n\nFire\n\nBlue\n\nLightning\n\nGreen\n\nPoison\n\nBrass\n\nFire\n\nRed\n\nFire\n\nBronze\n\nLightning\n\nSilver\n\nCold\n\nWhite\n\nCold\n\nCopper Acid\n\nBreath Weapon. When you take the Attack action\non your turn, you can replace one of your attacks\nwith an exhalation of magical energy in either a\n15-foot Cone or a 30-foot Line that is 5 feet wide\n(choose the shape each time). Each creature in that\narea must make a Dexterity saving throw (DC 8 plus\nyour Constitution modifier and Proficiency Bonus).\nOn a failed save, a creature takes 1d10 damage of\nthe type determined by your Draconic Ancestry\ntrait. On a successful save, a creature takes half as\nmuch damage. This damage increases by 1d10 when\nyou reach character levels 5 (2d10), 11 (3d10), and\n17 (4d10).\nYou can use this Breath Weapon a number of\ntimes equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.\nDamage Resistance. You have Resistance to the\ndamage type determined by your Draconic Ancestry trait.\n\nDarkvision. You have Darkvision with a range of\n60 feet.\nDraconic Flight. When you reach character level\n5, you can channel draconic magic to give yourself\ntemporary flight. As a Bonus Action, you sprout\nspectral wings on your back that last for 10 minutes\nor until you retract the wings (no action required)\nor have the Incapacitated condition. During that\ntime, you have a Fly Speed equal to your Speed. Your\nwings appear to be made of the same energy as your\nBreath Weapon. Once you use this trait, you can’t\nuse it again until you finish a Long Rest.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 84"
    },
    "grants": [
      {
        "id": "srd:grant:dragonborn-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": "Draconic Ancestry"
      },
      {
        "id": "srd:grant:dragonborn-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Breath Weapon"
      },
      {
        "id": "srd:grant:dragonborn-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Damage Resistance"
      },
      {
        "id": "srd:grant:dragonborn-feature-none-3",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "darkvision",
          "range": 60,
          "unit": "feet"
        }
      },
      {
        "id": "srd:grant:dragonborn-feature-none-4",
        "kind": "feature",
        "targetId": null,
        "value": "Draconic Flight"
      },
      {
        "id": "srd:grant:dragonborn-speed-none-5",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:dragonborn-size-6",
        "kind": "size",
        "targetId": null,
        "value": "Medium"
      }
    ],
    "choices": [
      {
        "id": "srd:choice:dragonborn-draconic-ancestry",
        "label": "Draconic Ancestry",
        "kind": "feature",
        "count": 1,
        "optionIds": [
          "srd:feature:black",
          "srd:feature:blue",
          "srd:feature:brass",
          "srd:feature:bronze",
          "srd:feature:copper",
          "srd:feature:gold",
          "srd:feature:green",
          "srd:feature:red",
          "srd:feature:silver",
          "srd:feature:white"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      }
    ],
    "sizeOptions": [
      "Medium"
    ],
    "speed": 30,
    "traits": [
      "Draconic Ancestry",
      "Breath Weapon",
      "Damage Resistance",
      "Darkvision",
      "Draconic Flight"
    ]
  },
  {
    "id": "srd:species:dwarf",
    "name": "Dwarf",
    "description": "Creature Type: Humanoid\nSize: Medium (about 4–5 feet tall)\nSpeed: 30 feet\n\nAs a Dwarf, you have these special traits.\nDarkvision. You have Darkvision with a range of\n120 feet.\nDwarven Resilience. You have Resistance to\nPoison damage. You also have Advantage on saving throws you make to avoid or end the Poisoned\ncondition.\nDwarven Toughness. Your Hit Point maximum\nincreases by 1, and it increases by 1 again whenever\nyou gain a level.\nStonecunning. As a Bonus Action, you gain Tremorsense with a range of 60 feet for 10 minutes. You\nmust be on a stone surface or touching a stone surface to use this Tremorsense. The stone can be natural or worked.\nYou can use this Bonus Action a number of times\nequal to your Proficiency Bonus, and you regain all\nexpended uses when you finish a Long Rest.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 84"
    },
    "grants": [
      {
        "id": "srd:grant:dwarf-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "darkvision",
          "range": 120,
          "unit": "feet"
        }
      },
      {
        "id": "srd:grant:dwarf-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Dwarven Resilience"
      },
      {
        "id": "srd:grant:dwarf-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Dwarven Toughness"
      },
      {
        "id": "srd:grant:dwarf-feature-none-3",
        "kind": "feature",
        "targetId": null,
        "value": "Stonecunning"
      },
      {
        "id": "srd:grant:dwarf-speed-none-4",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:dwarf-size-5",
        "kind": "size",
        "targetId": null,
        "value": "Medium"
      },
      {
        "id": "srd:grant:dwarf-feature-6",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "damageResistance",
          "damageType": "Poison"
        }
      }
    ],
    "choices": [],
    "sizeOptions": [
      "Medium"
    ],
    "speed": 30,
    "traits": [
      "Darkvision",
      "Dwarven Resilience",
      "Dwarven Toughness",
      "Stonecunning"
    ]
  },
  {
    "id": "srd:species:elf",
    "name": "Elf",
    "description": "Creature Type: Humanoid\nSize: Medium (about 5–6 feet tall)\nSpeed: 30 feet\n\nAs an Elf, you have these special traits.\nDarkvision. You have Darkvision with a range of\n60 feet.\nElven Lineage. You are part of a lineage that\ngrants you supernatural abilities. Choose a lineage\nfrom the Elven Lineages table. You gain the level 1\nbenefit of that lineage.\nWhen you reach character levels 3 and 5, you\nlearn a higher-level spell, as shown on the table.\nYou always have that spell prepared. You can cast it\nonce without a spell slot, and you regain the ability\nto cast it in that way when you finish a Long Rest.\nYou can also cast the spell using any spell slots you\nhave of the appropriate level.\n\nElven Lineages\nLineage\n\nLevel 1\n\nLevel 3\n\nLevel 5\n\nDrow\n\nThe range of your Darkvision increases to 120 feet. \nYou also know the Dancing Lights cantrip.\n\nFaerie Fire\n\nDarkness\n\nHigh Elf\n\nYou know the Prestidigitation cantrip. Whenever you finish\na Long Rest, you can replace that cantrip with a different\ncantrip from the Wizard spell list.\n\nDetect Magic\n\nMisty Step\n\nWood Elf\n\nYour Speed increases to 35 feet. You also know the\nDruidcraft cantrip.\n\nLongstrider\n\nPass without Trace\n\nIntelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait\n(choose the ability when you select the lineage).\nFey Ancestry. You have Advantage on saving\nthrows you make to avoid or end the Charmed\ncondition.\nKeen Senses. You have proficiency in the Insight,\nPerception, or Survival skill.\nTrance. You don’t need to sleep, and magic can’t\nput you to sleep. You can finish a Long Rest in 4\nhours if you spend those hours in a trancelike meditation, during which you retain consciousness.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 84–85"
    },
    "grants": [
      {
        "id": "srd:grant:elf-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "darkvision",
          "range": 60,
          "unit": "feet"
        }
      },
      {
        "id": "srd:grant:elf-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Elven Lineage"
      },
      {
        "id": "srd:grant:elf-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Fey Ancestry"
      },
      {
        "id": "srd:grant:elf-feature-none-3",
        "kind": "feature",
        "targetId": null,
        "value": "Keen Senses"
      },
      {
        "id": "srd:grant:elf-feature-none-4",
        "kind": "feature",
        "targetId": null,
        "value": "Trance"
      },
      {
        "id": "srd:grant:elf-speed-none-5",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:elf-size-6",
        "kind": "size",
        "targetId": null,
        "value": "Medium"
      }
    ],
    "choices": [
      {
        "id": "srd:choice:elf-keen-senses",
        "label": "Keen Senses",
        "kind": "skill",
        "count": 1,
        "optionIds": [
          "srd:skill:insight",
          "srd:skill:perception",
          "srd:skill:survival"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:elf-elven-lineage",
        "label": "Elven Lineage",
        "kind": "feature",
        "count": 1,
        "optionIds": [
          "srd:feature:drow",
          "srd:feature:high-elf",
          "srd:feature:wood-elf"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:elf-casting-ability",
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
      }
    ],
    "sizeOptions": [
      "Medium"
    ],
    "speed": 30,
    "traits": [
      "Darkvision",
      "Elven Lineage",
      "Fey Ancestry",
      "Keen Senses",
      "Trance"
    ]
  },
  {
    "id": "srd:species:gnome",
    "name": "Gnome",
    "description": "Creature Type: Humanoid\nSize: Small (about 3–4 feet tall)\nSpeed: 30 feet\n\nAs a Gnome, you have these special traits.\nDarkvision. You have Darkvision with a range of\n60 feet.\nGnomish Cunning. You have Advantage on Intelligence, Wisdom, and Charisma saving throws.\nGnomish Lineage. You are part of a lineage that\ngrants you supernatural abilities. Choose one of the\nfollowing options; whichever one you choose, Intelligence, Wisdom, or Charisma is your spellcasting\nability for the spells you cast with this trait (choose\nthe ability when you select the lineage):\nForest Gnome. You know the Minor Illusion cantrip.\nYou also always have the Speak with Animals spell\nprepared. You can cast it without a spell slot a\nnumber of times equal to your Proficiency Bonus,\nand you regain all expended uses when you finish\na Long Rest. You can also use any spell slots you\nhave to cast the spell.\nRock Gnome. You know the Mending and Prestidigitation cantrips. In addition, you can spend 10\nminutes casting Prestidigitation to create a Tiny\nclockwork device (AC 5, 1 HP), such as a toy, fire\nstarter, or music box. When you create the device,\nyou determine its function by choosing one effect\nfrom Prestidigitation; the device produces that\n\neffect whenever you or another creature takes a\nBonus Action to activate it with a touch. If the chosen effect has options within it, you choose one of\nthose options for the device when you create it.\nFor example, if you choose the spell’s ignite-extinguish effect, you determine whether the device\nignites or extinguishes fire; the device doesn’t do\nboth. You can have three such devices in existence\nat a time, and each falls apart 8 hours after its\ncreation or when you dismantle it with a touch as\na Utilize action.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 85"
    },
    "grants": [
      {
        "id": "srd:grant:gnome-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "darkvision",
          "range": 60,
          "unit": "feet"
        }
      },
      {
        "id": "srd:grant:gnome-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Gnomish Cunning"
      },
      {
        "id": "srd:grant:gnome-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Gnomish Lineage"
      },
      {
        "id": "srd:grant:gnome-speed-none-3",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:gnome-size-4",
        "kind": "size",
        "targetId": null,
        "value": "Small"
      }
    ],
    "choices": [
      {
        "id": "srd:choice:gnome-gnomish-lineage",
        "label": "Gnomish Lineage",
        "kind": "feature",
        "count": 1,
        "optionIds": [
          "srd:feature:forest-gnome",
          "srd:feature:rock-gnome"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:gnome-casting-ability",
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
      }
    ],
    "sizeOptions": [
      "Small"
    ],
    "speed": 30,
    "traits": [
      "Darkvision",
      "Gnomish Cunning",
      "Gnomish Lineage"
    ]
  },
  {
    "id": "srd:species:goliath",
    "name": "Goliath",
    "description": "Creature Type: Humanoid\nSize: Medium (about 7–8 feet tall)\nSpeed: 35 feet\n\nAs a Goliath, you have these special traits.\nGiant Ancestry. You are descended from Giants.\nChoose one of the following benefits—a supernatural boon from your ancestry; you can use the chosen\nbenefit a number of times equal to your Proficiency\nBonus, and you regain all expended uses when you\nfinish a Long Rest:\nCloud’s Jaunt (Cloud Giant). As a Bonus Action, you\nmagically teleport up to 30 feet to an unoccupied\nspace you can see.\nFire’s Burn (Fire Giant). When you hit a target\nwith an attack roll and deal damage to it, you can\nalso deal 1d10 Fire damage to that target.\nFrost’s Chill (Frost Giant). When you hit a target\nwith an attack roll and deal damage to it, you\ncan also deal 1d6 Cold damage to that target and\nreduce its Speed by 10 feet until the start of your\nnext turn.\nHill’s Tumble (Hill Giant). When you hit a Large\nor smaller creature with an attack roll and deal\ndamage to it, you can give that target the Prone\ncondition.\nStone’s Endurance (Stone Giant). When you take\ndamage, you can take a Reaction to roll 1d12. Add\nyour Constitution modifier to the number rolled\nand reduce the damage by that total.\n\nStorm’s Thunder (Storm Giant). When you take\ndamage from a creature within 60 feet of you, you\ncan take a Reaction to deal 1d8 Thunder damage\nto that creature.\n\nLarge Form. Starting at character level 5, you can\nchange your size to Large as a Bonus Action if you’re\nin a big enough space. This transformation lasts for\n10 minutes or until you end it (no action required).\nFor that duration, you have Advantage on Strength\nchecks, and your Speed increases by 10 feet. Once\nyou use this trait, you can’t use it again until you\nfinish a Long Rest.\nPowerful Build. You have Advantage on any ability check you make to end the Grappled condition.\nYou also count as one size larger when determining\nyour carrying capacity.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 85–86"
    },
    "grants": [
      {
        "id": "srd:grant:goliath-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": "Giant Ancestry"
      },
      {
        "id": "srd:grant:goliath-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Large Form"
      },
      {
        "id": "srd:grant:goliath-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Powerful Build"
      },
      {
        "id": "srd:grant:goliath-speed-none-3",
        "kind": "speed",
        "targetId": null,
        "value": 35
      },
      {
        "id": "srd:grant:goliath-size-4",
        "kind": "size",
        "targetId": null,
        "value": "Medium"
      }
    ],
    "choices": [
      {
        "id": "srd:choice:goliath-giant-ancestry",
        "label": "Giant Ancestry",
        "kind": "feature",
        "count": 1,
        "optionIds": [
          "srd:feature:cloud-s-jaunt",
          "srd:feature:fire-s-burn",
          "srd:feature:frost-s-chill",
          "srd:feature:hill-s-tumble",
          "srd:feature:stone-s-endurance",
          "srd:feature:storm-s-thunder"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      }
    ],
    "sizeOptions": [
      "Medium"
    ],
    "speed": 35,
    "traits": [
      "Giant Ancestry",
      "Large Form",
      "Powerful Build"
    ]
  },
  {
    "id": "srd:species:halfling",
    "name": "Halfling",
    "description": "Creature Type: Humanoid\nSize: Small (about 2–3 feet tall)\nSpeed: 30 feet\n\nAs a Halfling, you have these special traits.\nBrave. You have Advantage on saving throws you\nmake to avoid or end the Frightened condition.\nHalfling Nimbleness. You can move through the\nspace of any creature that is a size larger than you,\nbut you can’t stop in the same space.\nLuck. When you roll a 1 on the d20 of a D20 Test,\nyou can reroll the die, and you must use the new\nroll.\nNaturally Stealthy. You can take the Hide action\neven when you are obscured only by a creature that\nis at least one size larger than you.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 86"
    },
    "grants": [
      {
        "id": "srd:grant:halfling-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": "Brave"
      },
      {
        "id": "srd:grant:halfling-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Halfling Nimbleness"
      },
      {
        "id": "srd:grant:halfling-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Luck"
      },
      {
        "id": "srd:grant:halfling-feature-none-3",
        "kind": "feature",
        "targetId": null,
        "value": "Naturally Stealthy"
      },
      {
        "id": "srd:grant:halfling-speed-none-4",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:halfling-size-5",
        "kind": "size",
        "targetId": null,
        "value": "Small"
      }
    ],
    "choices": [],
    "sizeOptions": [
      "Small"
    ],
    "speed": 30,
    "traits": [
      "Brave",
      "Halfling Nimbleness",
      "Luck",
      "Naturally Stealthy"
    ]
  },
  {
    "id": "srd:species:human",
    "name": "Human",
    "description": "Creature Type: Humanoid\nSize: Medium (about 4–7 feet tall) or Small (about 2–4\nfeet tall), chosen when you select this species\nSpeed: 30 feet\nAs a Human, you have these special traits.\nResourceful. You gain Heroic Inspiration whenever you finish a Long Rest.\nSkillful. You gain proficiency in one skill of your\nchoice.\nVersatile. You gain an Origin feat of your choice\n(see “Feats”). Skilled is recommended.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 86"
    },
    "grants": [
      {
        "id": "srd:grant:human-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": "Resourceful"
      },
      {
        "id": "srd:grant:human-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Skillful"
      },
      {
        "id": "srd:grant:human-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Versatile"
      },
      {
        "id": "srd:grant:human-speed-none-3",
        "kind": "speed",
        "targetId": null,
        "value": 30
      }
    ],
    "choices": [
      {
        "id": "srd:choice:human-size",
        "label": "Size",
        "kind": "size",
        "count": 1,
        "optionIds": [
          "srd:size:medium",
          "srd:size:small"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:human-skillful",
        "label": "Skillful",
        "kind": "skill",
        "count": 1,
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
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:human-versatile",
        "label": "Versatile",
        "kind": "feat",
        "count": 1,
        "optionIds": [
          "srd:feat:alert",
          "srd:feat:magic-initiate",
          "srd:feat:savage-attacker",
          "srd:feat:skilled"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      }
    ],
    "sizeOptions": [
      "Medium",
      "Small"
    ],
    "speed": 30,
    "traits": [
      "Resourceful",
      "Skillful",
      "Versatile"
    ]
  },
  {
    "id": "srd:species:orc",
    "name": "Orc",
    "description": "Creature Type: Humanoid\nSize: Medium (about 6–7 feet tall)\nSpeed: 30 feet\nAs an Orc, you have these special traits.\nAdrenaline Rush. You can take the Dash action as\na Bonus Action. When you do so, you gain a number\nof Temporary Hit Points equal to your Proficiency\nBonus.\nYou can use this trait a number of times equal\nto your Proficiency Bonus, and you regain all expended uses when you finish a Short or Long Rest.\nDarkvision. You have Darkvision with a range of\n120 feet.\nRelentless Endurance. When you are reduced to\n0 Hit Points but not killed outright, you can drop to\n1 Hit Point instead. Once you use this trait, you can’t\ndo so again until you finish a Long Rest.",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 86"
    },
    "grants": [
      {
        "id": "srd:grant:orc-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": "Adrenaline Rush"
      },
      {
        "id": "srd:grant:orc-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "darkvision",
          "range": 120,
          "unit": "feet"
        }
      },
      {
        "id": "srd:grant:orc-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Relentless Endurance"
      },
      {
        "id": "srd:grant:orc-speed-none-3",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:orc-size-4",
        "kind": "size",
        "targetId": null,
        "value": "Medium"
      }
    ],
    "choices": [],
    "sizeOptions": [
      "Medium"
    ],
    "speed": 30,
    "traits": [
      "Adrenaline Rush",
      "Darkvision",
      "Relentless Endurance"
    ]
  },
  {
    "id": "srd:species:tiefling",
    "name": "Tiefling",
    "description": "Creature Type: Humanoid\nSize: Medium (about 4–7 feet tall) or Small (about 3–4\nfeet tall), chosen when you select this species\nSpeed: 30 feet\nAs a Tiefling, you have the following special traits.\nDarkvision. You have Darkvision with a range of\n60 feet.\nFiendish Legacy. You are the recipient of a legacy\nthat grants you supernatural abilities. Choose a legacy from the Fiendish Legacies table. You gain the\nlevel 1 benefit of the chosen legacy.\nWhen you reach character levels 3 and 5, you\nlearn a higher-level spell, as shown on the table.\nYou always have that spell prepared. You can cast it\nonce without a spell slot, and you regain the ability\nto cast it in that way when you finish a Long Rest.\nYou can also cast the spell using any spell slots you\nhave of the appropriate level.\nIntelligence, Wisdom, or Charisma is your spellcasting ability for the spells you cast with this trait\n(choose the ability when you select the legacy).\nOtherworldly Presence. You know the Thaumaturgy cantrip. When you cast it with this trait, the\nspell uses the same spellcasting ability you use for\nyour Fiendish Legacy trait.\n\nFiendish Legacies\n\nLegacy\n\nLevel 1\n\nLevel 3\n\nLevel 5\n\nAbyssal\n\nYou have Resistance to Poison damage.\nYou also know the Poison Spray cantrip.\n\nRay of Sickness\n\nHold Person\n\nChthonic\n\nYou have Resistance to Necrotic damage.\nYou also know the Chill Touch cantrip.\n\nFalse Life\n\nRay of Enfeeblement\n\nInfernal\n\nYou have Resistance to Fire damage.\nYou also know the Fire Bolt cantrip.\n\nHellish Rebuke\n\nDarkness",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 86"
    },
    "grants": [
      {
        "id": "srd:grant:tiefling-feature-none-0",
        "kind": "feature",
        "targetId": null,
        "value": {
          "feature": "darkvision",
          "range": 60,
          "unit": "feet"
        }
      },
      {
        "id": "srd:grant:tiefling-feature-none-1",
        "kind": "feature",
        "targetId": null,
        "value": "Fiendish Legacy"
      },
      {
        "id": "srd:grant:tiefling-feature-none-2",
        "kind": "feature",
        "targetId": null,
        "value": "Otherworldly Presence"
      },
      {
        "id": "srd:grant:tiefling-speed-none-3",
        "kind": "speed",
        "targetId": null,
        "value": 30
      },
      {
        "id": "srd:grant:tiefling-spell-4",
        "kind": "spell",
        "targetId": "srd:spell:thaumaturgy",
        "value": {
          "name": "Thaumaturgy",
          "availableAtLevel": 1,
          "castingAbility": "selectedSpeciesAbility",
          "alwaysPrepared": false,
          "cantrip": true
        },
        "deferredUntil": "slice3"
      }
    ],
    "choices": [
      {
        "id": "srd:choice:tiefling-size",
        "label": "Size",
        "kind": "size",
        "count": 1,
        "optionIds": [
          "srd:size:medium",
          "srd:size:small"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:tiefling-fiendish-legacy",
        "label": "Fiendish Legacy",
        "kind": "feature",
        "count": 1,
        "optionIds": [
          "srd:feature:abyssal",
          "srd:feature:chthonic",
          "srd:feature:infernal"
        ],
        "prerequisites": [],
        "duplicatePolicy": "exclude",
        "replacementPoolIds": []
      },
      {
        "id": "srd:choice:tiefling-casting-ability",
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
      }
    ],
    "sizeOptions": [
      "Medium",
      "Small"
    ],
    "speed": 30,
    "traits": [
      "Darkvision",
      "Fiendish Legacy",
      "Otherworldly Presence"
    ]
  }
];
