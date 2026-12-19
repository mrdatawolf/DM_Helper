module.exports = {
  "id": "srd:subclass:champion",
  "classId": "srd:class:fighter",
  "name": "Champion",
  "description": "Pursue Physical Excellence in Combat A Champion focuses on the development of martial prowess in a relentless pursuit of victory. Champions combine rigorous training with physical excellence to deal devastating blows, withstand peril, and garner glory. Whether in athletic contests or bloody battle, Champions strive for the crown of the victor.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 49"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:champion-3-improved-critical",
          "name": "Improved Critical",
          "description": "Your attack rolls with weapons and Unarmed Strikes can score a Critical Hit on a roll of 19 or 20 on the d20."
        },
        {
          "id": "srd:feature:champion-3-remarkable-athlete",
          "name": "Remarkable Athlete",
          "description": "Thanks to your athleticism, you have Advantage on Initiative rolls and Strength (Athletics) checks. In addition, immediately after you score a Critical Hit, you can move up to half your Speed without provoking Opportunity Attacks."
        }
      ]
    },
    {
      "level": 7,
      "features": [
        {
          "id": "srd:feature:champion-7-additional-fighting-style",
          "name": "Additional Fighting Style",
          "description": "You gain another Fighting Style feat of your choice."
        }
      ],
      "choices": [
        {
          "id": "srd:choice:champion-7-additional-fighting-style",
          "label": "Additional Fighting Style",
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
      "level": 10,
      "features": [
        {
          "id": "srd:feature:champion-10-heroic-warrior",
          "name": "Heroic Warrior",
          "description": "The thrill of battle drives you toward victory. During combat, you can give yourself Heroic Inspiration whenever you start your turn without it."
        }
      ]
    },
    {
      "level": 15,
      "features": [
        {
          "id": "srd:feature:champion-15-superior-critical",
          "name": "Superior Critical",
          "description": "Your attack rolls with weapons and Unarmed Strikes can now score a Critical Hit on a roll of 18–20 on the d20."
        }
      ]
    },
    {
      "level": 18,
      "features": [
        {
          "id": "srd:feature:champion-18-survivor",
          "name": "Survivor",
          "description": "You attain the pinnacle of resilience in battle, giving you these benefits. Defy Death. You have Advantage on Death Saving Throws. Moreover, when you roll 18–20 on a Death Saving Throw, you gain the benefit of rolling a 20 on it. Heroic Rally. At the start of each of your turns, you regain Hit Points equal to 5 plus your Constitution modifier if you are Bloodied and have at least 1 Hit Point."
        }
      ]
    }
  ]
};
