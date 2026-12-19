module.exports = {
  "id": "srd:pack:5.2.1",
  "revision": "5.2.1-slice2",
  "rulesEdition": "2024",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "license": "CC-BY-4.0",
    "attribution": "This work includes material from the System Reference Document 5.2.1 (\"SRD 5.2.1\") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.",
    "reference": "Barbarian pp. 28–30; Cleric pp. 36–40; Druid pp. 41–46; Fighter pp. 47–49; Monk pp. 49–52; Paladin pp. 53–57; Ranger pp. 57–61; Rogue pp. 61–64; Bard pp. 31–35; Sorcerer pp. 65–69; Warlock pp. 70–76; Wizard pp. 77–82; Character Origins pp. 83–86; Feats pp. 87–88"
  },
  // Weapon options, beast forms and spell definitions are still deferred.
  "incompleteSlices": [
    "weapons",
    "beasts",
    "spells"
  ],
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
    }
  }
};
