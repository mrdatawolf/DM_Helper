module.exports = [
  {
    "id": "srd:background:acolyte",
    "name": "Acolyte",
    "description": "Ability Scores: Intelligence, Wisdom, Charisma\nFeat: Magic Initiate (Cleric) (see “Feats”)\nSkill Proficiencies: Insight and Religion\nTool Proficiency: Calligrapher’s Supplies\nEquipment: Choose A or B: (A) Calligrapher’s Supplies,\nBook (prayers), Holy Symbol, Parchment (10 sheets),\nRobe, 8 GP; or (B) 50 GP",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 83"
    },
    "grants": [
      {
        "id": "srd:grant:acolyte-skill-srd-skill-insight",
        "kind": "skill",
        "targetId": "srd:skill:insight",
        "value": null
      },
      {
        "id": "srd:grant:acolyte-skill-srd-skill-religion",
        "kind": "skill",
        "targetId": "srd:skill:religion",
        "value": null
      },
      {
        "id": "srd:grant:acolyte-feat-srd-feat-magic-initiate",
        "kind": "feat",
        "targetId": "srd:feat:magic-initiate",
        "value": {
          "spellListId": "srd:spell-list:cleric"
        }
      },
      {
        "id": "srd:grant:acolyte-tool-srd-tool-calligrapher-s-supplies",
        "kind": "tool",
        "targetId": "srd:tool:calligrapher-s-supplies",
        "value": null
      }
    ],
    "choices": [],
    "abilities": [
      "INT",
      "WIS",
      "CHA"
    ],
    "increasePatterns": [
      [
        2,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "maximum": 20,
    "originFeatId": "srd:feat:magic-initiate"
  },
  {
    "id": "srd:background:criminal",
    "name": "Criminal",
    "description": "Ability Scores: Dexterity, Constitution, Intelligence\nFeat: Alert (see “Feats”)\nSkill Proficiencies: Sleight of Hand and Stealth\nTool Proficiency: Thieves’ Tools\nEquipment: Choose A or B: (A) 2 Daggers, Thieves’\nTools, Crowbar, 2 Pouches, Traveler’s Clothes,\n16 GP; or (B) 50 GP",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 83"
    },
    "grants": [
      {
        "id": "srd:grant:criminal-skill-srd-skill-sleight-of-hand",
        "kind": "skill",
        "targetId": "srd:skill:sleight-of-hand",
        "value": null
      },
      {
        "id": "srd:grant:criminal-skill-srd-skill-stealth",
        "kind": "skill",
        "targetId": "srd:skill:stealth",
        "value": null
      },
      {
        "id": "srd:grant:criminal-feat-srd-feat-alert",
        "kind": "feat",
        "targetId": "srd:feat:alert",
        "value": null
      },
      {
        "id": "srd:grant:criminal-tool-srd-tool-thieves-tools",
        "kind": "tool",
        "targetId": "srd:tool:thieves-tools",
        "value": null
      }
    ],
    "choices": [],
    "abilities": [
      "DEX",
      "CON",
      "INT"
    ],
    "increasePatterns": [
      [
        2,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "maximum": 20,
    "originFeatId": "srd:feat:alert"
  },
  {
    "id": "srd:background:sage",
    "name": "Sage",
    "description": "Ability Scores: Constitution, Intelligence, Wisdom\nFeat: Magic Initiate (Wizard) (see “Feats”)\nSkill Proficiencies: Arcana and History\nTool Proficiency: Calligrapher’s Supplies\nEquipment: Choose A or B: (A) Quarterstaff, Calligrapher’s Supplies, Book (history), Parchment (8\nsheets), Robe, 8 GP; or (B) 50 GP",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 83"
    },
    "grants": [
      {
        "id": "srd:grant:sage-skill-srd-skill-arcana",
        "kind": "skill",
        "targetId": "srd:skill:arcana",
        "value": null
      },
      {
        "id": "srd:grant:sage-skill-srd-skill-history",
        "kind": "skill",
        "targetId": "srd:skill:history",
        "value": null
      },
      {
        "id": "srd:grant:sage-feat-srd-feat-magic-initiate",
        "kind": "feat",
        "targetId": "srd:feat:magic-initiate",
        "value": {
          "spellListId": "srd:spell-list:wizard"
        }
      },
      {
        "id": "srd:grant:sage-tool-srd-tool-calligrapher-s-supplies",
        "kind": "tool",
        "targetId": "srd:tool:calligrapher-s-supplies",
        "value": null
      }
    ],
    "choices": [],
    "abilities": [
      "CON",
      "INT",
      "WIS"
    ],
    "increasePatterns": [
      [
        2,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "maximum": 20,
    "originFeatId": "srd:feat:magic-initiate"
  },
  {
    "id": "srd:background:soldier",
    "name": "Soldier",
    "description": "Ability Scores: Strength, Dexterity, Constitution\nFeat: Savage Attacker (see “Feats”)\nSkill Proficiencies: Athletics and Intimidation\nTool Proficiency: Choose one kind of Gaming Set (see\n“Equipment”)\nEquipment: Choose A or B: (A) Spear, Shortbow, 20\nArrows, Gaming Set (same as above), Healer’s Kit,\nQuiver, Traveler’s Clothes, 14 GP; or (B) 50 GP",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "p. 83"
    },
    "grants": [
      {
        "id": "srd:grant:soldier-skill-srd-skill-athletics",
        "kind": "skill",
        "targetId": "srd:skill:athletics",
        "value": null
      },
      {
        "id": "srd:grant:soldier-skill-srd-skill-intimidation",
        "kind": "skill",
        "targetId": "srd:skill:intimidation",
        "value": null
      },
      {
        "id": "srd:grant:soldier-feat-srd-feat-savage-attacker",
        "kind": "feat",
        "targetId": "srd:feat:savage-attacker",
        "value": null
      }
    ],
    "choices": [
      {
        "id": "srd:choice:soldier-gaming-set",
        "label": "Gaming set",
        "kind": "tool",
        "count": 1,
        "optionIds": [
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
    "abilities": [
      "STR",
      "DEX",
      "CON"
    ],
    "increasePatterns": [
      [
        2,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "maximum": 20,
    "originFeatId": "srd:feat:savage-attacker"
  }
];
