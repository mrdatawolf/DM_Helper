module.exports = {
  "id": "srd:pack:5.2.1",
  "revision": "5.2.1-task065",
  "rulesEdition": "2024",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "license": "CC-BY-4.0",
    "attribution": "This work includes material from the System Reference Document 5.2.1 (\"SRD 5.2.1\") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.",
    "reference": "Barbarian pp. 28–30; Cleric pp. 36–40; Druid pp. 41–46; Fighter pp. 47–49; Monk pp. 49–52; Paladin pp. 53–57; Ranger pp. 57–61; Rogue pp. 61–64; Bard pp. 31–35; Sorcerer pp. 65–69; Warlock pp. 70–76; Wizard pp. 77–82; Character Origins pp. 83–86; Feats pp. 87–88; Spell Descriptions pp. 107–175; Weapons p. 91; Armor p. 92; Conditions pp. 177–191; Mastery Properties p. 90; Beast Shapes p. 42; Animals pp. 344–364; Giant Fly p. 222"
  },
  "incompleteSlices": [],
  "rules": {
    "duplicateProficiency": {
      "kind": "houseRule",
      "policy": "chooseReplacementSameKind",
      "appliesTo": [
        "skill",
        "tool"
      ],
      "trigger": "duplicateFixedGrant",
      "choicePolicy": "exclude"
    },
    "origin": {
      "name": "Character Origin",
      "source": {
        "kind": "srd",
        "label": "SRD 5.2.1",
        "reference": "p. 20 (Choose Languages)"
      },
      "grants": [
        {
          "id": "srd:grant:origin-language-common",
          "kind": "language",
          "targetId": "srd:language:common",
          "value": null
        }
      ],
      "choices": [
        {
          "id": "srd:choice:origin-languages",
          "label": "Languages",
          "kind": "language",
          "count": 2,
          "optionIds": [
            "srd:language:common-sign-language",
            "srd:language:draconic",
            "srd:language:dwarvish",
            "srd:language:elvish",
            "srd:language:giant",
            "srd:language:gnomish",
            "srd:language:goblin",
            "srd:language:halfling",
            "srd:language:orc"
          ],
          "prerequisites": [],
          "duplicatePolicy": "exclude",
          "replacementPoolIds": []
        }
      ]
    }
  }
};
