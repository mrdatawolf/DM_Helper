module.exports = {
  "id": "srd:subclass:college-of-lore",
  "classId": "srd:class:bard",
  "name": "College of Lore",
  "description": "Plumb the Depths of Magical Knowledge Bards of the College of Lore collect spells and secrets from diverse sources, such as scholarly tomes, mystical rites, and peasant tales. The college’s members gather in libraries and universities to share their lore with one another. They also meet at festivals or affairs of state, where they can expose corruption, unravel lies, and poke fun at self-important figures of authority.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 35"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:college-of-lore-3-bonus-proficiencies",
          "name": "Bonus Proficiencies",
          "description": "You gain proficiency with three skills of your choice."
        },
        {
          "id": "srd:feature:college-of-lore-3-cutting-words",
          "name": "Cutting Words",
          "description": "You learn to use your wit to supernaturally distract, confuse, and otherwise sap the confidence and competence of others. When a creature that you can see within 60 feet of yourself makes a damage roll or succeeds on an ability check or attack roll, you can take a Reaction to expend one use of your Bardic Inspiration; roll your Bardic Inspiration die, and subtract the number rolled from the creature’s roll, reducing the damage or potentially turning the success into a failure."
        }
      ],
      "choices": [
        {
          "id": "srd:choice:college-of-lore-3-bonus-proficiencies",
          "label": "Bonus Proficiencies",
          "kind": "skill",
          "count": 3,
          "duplicatePolicy": "exclude",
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
          ]
        }
      ],
      "grants": []
    },
    {
      "level": 6,
      "features": [
        {
          "id": "srd:feature:college-of-lore-6-magical-discoveries",
          "name": "Magical Discoveries",
          "description": "You learn two spells of your choice. These spells can come from the Cleric, Druid, or Wizard spell list or any combination thereof (see a class’s section for its spell list). A spell you choose must be a cantrip or a spell for which you have spell slots, as shown in the Bard Features table. You always have the chosen spells prepared, and whenever you gain a Bard level, you can replace one of the spells with another spell that meets these requirements."
        }
      ],
      "choices": [
        {
          "id": "srd:choice:college-of-lore-6-magical-discoveries",
          "label": "Magical Discoveries",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:cleric",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "spellListIds": [
            "srd:spell-list:cleric",
            "srd:spell-list:druid",
            "srd:spell-list:wizard"
          ],
          "spellLevelMaximumRule": "highestBardSlotLevel",
          "alwaysPrepared": true
        }
      ],
      "grants": []
    },
    {
      "level": 14,
      "features": [
        {
          "id": "srd:feature:college-of-lore-14-peerless-skill",
          "name": "Peerless Skill",
          "description": "When you make an ability check or attack roll and fail, you can expend one use of Bardic Inspiration; roll the Bardic Inspiration die, and add the number rolled to the d20, potentially turning a failure into a success. On a failure, the Bardic Inspiration isn’t expended."
        }
      ],
      "choices": [],
      "grants": []
    }
  ]
};
