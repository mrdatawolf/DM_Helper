module.exports = {
  "id": "srd:subclass:fiend-patron",
  "classId": "srd:class:warlock",
  "name": "Fiend Patron",
  "description": "Make a Deal with the Lower Planes Your pact draws on the Lower Planes, the realms of perdition. You might forge a bargain with a demon lord, an archdevil, or another fiend that is especially mighty. That patron’s aims are evil—the corruption or destruction of all things, ultimately including you—and your path is defined by the extent to which you strive against those aims.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 76"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:fiend-patron-3-dark-ones-blessing",
          "name": "Dark One’s Blessing",
          "description": "When you reduce an enemy to 0 Hit Points, you gain Temporary Hit Points equal to your Charisma modifier plus your Warlock level (minimum of 1 Temporary Hit Point). You also gain this benefit if someone else reduces an enemy within 10 feet of you to 0 Hit Points."
        },
        {
          "id": "srd:feature:fiend-patron-3-fiend-spells",
          "name": "Fiend Spells",
          "description": "The magic of your patron ensures you always have certain spells ready; when you reach a Warlock level specified in the Fiend Spells table, you thereafter always have the listed spells prepared."
        }
      ],
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:fiend-patron-burning-hands",
          "kind": "spell",
          "targetId": "srd:spell:burning-hands",
          "value": {
            "name": "Burning Hands",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:fiend-patron-command",
          "kind": "spell",
          "targetId": "srd:spell:command",
          "value": {
            "name": "Command",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:fiend-patron-scorching-ray",
          "kind": "spell",
          "targetId": "srd:spell:scorching-ray",
          "value": {
            "name": "Scorching Ray",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:fiend-patron-suggestion",
          "kind": "spell",
          "targetId": "srd:spell:suggestion",
          "value": {
            "name": "Suggestion",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 5,
      "features": [],
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:fiend-patron-fireball",
          "kind": "spell",
          "targetId": "srd:spell:fireball",
          "value": {
            "name": "Fireball",
            "availableAtLevel": 5,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:fiend-patron-stinking-cloud",
          "kind": "spell",
          "targetId": "srd:spell:stinking-cloud",
          "value": {
            "name": "Stinking Cloud",
            "availableAtLevel": 5,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 6,
      "features": [
        {
          "id": "srd:feature:fiend-patron-6-dark-ones-own-luck",
          "name": "Dark One’s Own Luck",
          "description": "You can call on your fiendish patron to alter fate in your favor. When you make an ability check or a saving throw, you can use this feature to add 1d10 to your roll. You can do so after seeing the roll but before any of the roll’s effects occur. You can use this feature a number of times equal to your Charisma modifier (minimum of once), but you can use it no more than once per roll. You regain all expended uses when you finish a Long Rest."
        }
      ],
      "choices": [],
      "grants": []
    },
    {
      "level": 7,
      "features": [],
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:fiend-patron-fire-shield",
          "kind": "spell",
          "targetId": "srd:spell:fire-shield",
          "value": {
            "name": "Fire Shield",
            "availableAtLevel": 7,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:fiend-patron-wall-of-fire",
          "kind": "spell",
          "targetId": "srd:spell:wall-of-fire",
          "value": {
            "name": "Wall of Fire",
            "availableAtLevel": 7,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 9,
      "features": [],
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:fiend-patron-geas",
          "kind": "spell",
          "targetId": "srd:spell:geas",
          "value": {
            "name": "Geas",
            "availableAtLevel": 9,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:fiend-patron-insect-plague",
          "kind": "spell",
          "targetId": "srd:spell:insect-plague",
          "value": {
            "name": "Insect Plague",
            "availableAtLevel": 9,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 10,
      "features": [
        {
          "id": "srd:feature:fiend-patron-10-fiendish-resilience",
          "name": "Fiendish Resilience",
          "description": "Choose one damage type, other than Force, whenever you finish a Short or Long Rest. You have Resistance to that damage type until you choose a different one with this feature."
        }
      ],
      "choices": [],
      "grants": []
    },
    {
      "level": 14,
      "features": [
        {
          "id": "srd:feature:fiend-patron-14-hurl-through-hell",
          "name": "Hurl Through Hell",
          "description": "Once per turn when you hit a creature with an attack roll, you can try to instantly transport the target through the Lower Planes. The target must succeed on a Charisma saving throw against your spell save DC, or the target disappears and hurtles through a nightmare landscape. The target takes 8d10 Psychic damage if it isn’t a Fiend, and it has the Incapacitated condition until the end of your next turn, when it returns to the space it previously occupied or the nearest unoccupied space. Once you use this feature, you can’t use it again until you finish a Long Rest unless you expend a Pact Magic spell slot (no action required) to restore your use of it."
        }
      ],
      "choices": [],
      "grants": []
    }
  ]
};
