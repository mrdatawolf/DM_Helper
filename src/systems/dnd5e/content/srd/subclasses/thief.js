module.exports = {
  "id": "srd:subclass:thief",
  "classId": "srd:class:rogue",
  "name": "Thief",
  "description": "Hunt for Treasure as a Classic Adventurer A mix of burglar, treasure hunter, and explorer, you are the epitome of an adventurer. In addition to improving your agility and stealth, you gain abilities useful for delving into ruins and getting maximum benefit from the magic items you find there.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 64"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:thief-3-fast-hands",
          "name": "Fast Hands",
          "description": "As a Bonus Action, you can do one of the following. Sleight of Hand. Make a Dexterity (Sleight of Hand) check to pick a lock or disarm a trap with Thieves’ Tools or to pick a pocket. Use an Object. Take the Utilize action, or take the Magic action to use a magic item that requires that action."
        },
        {
          "id": "srd:feature:thief-3-second-story-work",
          "name": "Second-Story Work",
          "description": "You’ve trained to get into especially hard-to-reach places, granting you these benefits. Climber. You gain a Climb Speed equal to your Speed. Jumper. You can determine your jump distance using your Dexterity rather than your Strength."
        }
      ]
    },
    {
      "level": 9,
      "features": [
        {
          "id": "srd:feature:thief-9-supreme-sneak",
          "name": "Supreme Sneak",
          "description": "You gain the following Cunning Strike option. Stealth Attack (Cost: 1d6). If you have the Hide action’s Invisible condition, this attack doesn’t end that condition on you if you end the turn behind Three-Quarters Cover or Total Cover."
        }
      ]
    },
    {
      "level": 13,
      "features": [
        {
          "id": "srd:feature:thief-13-use-magic-device",
          "name": "Use Magic Device",
          "description": "You’ve learned how to maximize use of magic items, granting you the following benefits. Attunement. You can attune to up to four magic items at once. Charges. Whenever you use a magic item property that expends charges, roll 1d6. On a roll of 6, you use the property without expending the charges. Scrolls. You can use any Spell Scroll, using Intelligence as your spellcasting ability for the spell. If the spell is a cantrip or a level 1 spell, you can cast it reliably. If the scroll contains a higher-level spell, you must first succeed on an Intelligence (Arcana) check (DC 10 plus the spell’s level). On a successful check, you cast the spell from the scroll. On a failed check, the scroll disintegrates."
        }
      ]
    },
    {
      "level": 17,
      "features": [
        {
          "id": "srd:feature:thief-17-thief-s-reflexes",
          "name": "Thief’s Reflexes",
          "description": "You are adept at laying ambushes and quickly escaping danger. You can take two turns during the first round of any combat. You take your first turn at your normal Initiative and your second turn at your Initiative minus 10."
        }
      ]
    }
  ]
};
