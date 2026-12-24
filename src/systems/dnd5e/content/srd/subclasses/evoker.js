module.exports = {
  "id": "srd:subclass:evoker",
  "classId": "srd:class:wizard",
  "name": "Evoker",
  "description": "Create Explosive Elemental Effects Your studies focus on magic that creates powerful elemental effects such as bitter cold, searing flame, rolling thunder, crackling lightning, and burning acid. Some Evokers find employment in military forces, serving as artillery to blast armies from afar. Others use their power to protect others, while some seek their own gain.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 82"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:evoker-3-evocation-savant",
          "name": "Evocation Savant",
          "description": "Choose two Wizard spells from the Evocation school, each of which must be no higher than level 2, and add them to your spellbook for free. In addition, whenever you gain access to a new level of spell slots in this class, you can add one Wizard spell from the Evocation school to your spellbook for free. The chosen spell must be of a level for which you have spell slots."
        },
        {
          "id": "srd:feature:evoker-3-potent-cantrip",
          "name": "Potent Cantrip",
          "description": "Your damaging cantrips affect even creatures that avoid the brunt of the effect. When you cast a cantrip at a creature and you miss with the attack roll or the target succeeds on a saving throw against the cantrip, the target takes half the cantrip’s damage (if any) but suffers no additional effect from the cantrip."
        }
      ],
      "choices": [
        {
          "id": "srd:choice:evoker-3-evocation-savant",
          "label": "Evocation Savant",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:burning-hands",
            "srd:spell:chromatic-orb",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:gust-of-wind",
            "srd:spell:magic-missile",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:thunderwave"
          ]
        }
      ],
      "grants": []
    },
    {
      "level": 5,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-5-evocation-savant",
          "label": "Evocation Savant (new level 3 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:burning-hands",
            "srd:spell:chromatic-orb",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:fireball",
            "srd:spell:gust-of-wind",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut"
          ]
        }
      ]
    },
    {
      "level": 6,
      "features": [
        {
          "id": "srd:feature:evoker-6-sculpt-spells",
          "name": "Sculpt Spells",
          "description": "You can create pockets of relative safety within the effects of your evocations. When you cast an Evocation spell that affects other creatures that you can see, you can choose a number of them equal to 1 plus the spell’s level. The chosen creatures automatically succeed on their saving throws against the spell, and they take no damage if they would normally take half damage on a successful save."
        }
      ],
      "choices": [],
      "grants": []
    },
    {
      "level": 7,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-7-evocation-savant",
          "label": "Evocation Savant (new level 4 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:burning-hands",
            "srd:spell:chromatic-orb",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:fireball",
            "srd:spell:fire-shield",
            "srd:spell:gust-of-wind",
            "srd:spell:ice-storm",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut",
            "srd:spell:vitriolic-sphere",
            "srd:spell:wall-of-fire"
          ]
        }
      ]
    },
    {
      "level": 9,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-9-evocation-savant",
          "label": "Evocation Savant (new level 5 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:arcane-hand",
            "srd:spell:burning-hands",
            "srd:spell:chromatic-orb",
            "srd:spell:cone-of-cold",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:fireball",
            "srd:spell:fire-shield",
            "srd:spell:gust-of-wind",
            "srd:spell:ice-storm",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut",
            "srd:spell:vitriolic-sphere",
            "srd:spell:wall-of-fire",
            "srd:spell:wall-of-force",
            "srd:spell:wall-of-stone"
          ]
        }
      ]
    },
    {
      "level": 10,
      "features": [
        {
          "id": "srd:feature:evoker-10-empowered-evocation",
          "name": "Empowered Evocation",
          "description": "Whenever you cast a Wizard spell from the Evocation school, you can add your Intelligence modifier to one damage roll of that spell."
        }
      ],
      "choices": [],
      "grants": []
    },
    {
      "level": 11,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-11-evocation-savant",
          "label": "Evocation Savant (new level 6 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:arcane-hand",
            "srd:spell:burning-hands",
            "srd:spell:chain-lightning",
            "srd:spell:chromatic-orb",
            "srd:spell:cone-of-cold",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:fireball",
            "srd:spell:fire-shield",
            "srd:spell:freezing-sphere",
            "srd:spell:gust-of-wind",
            "srd:spell:ice-storm",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:sunbeam",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut",
            "srd:spell:vitriolic-sphere",
            "srd:spell:wall-of-fire",
            "srd:spell:wall-of-force",
            "srd:spell:wall-of-ice",
            "srd:spell:wall-of-stone"
          ]
        }
      ]
    },
    {
      "level": 13,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-13-evocation-savant",
          "label": "Evocation Savant (new level 7 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:arcane-hand",
            "srd:spell:arcane-sword",
            "srd:spell:burning-hands",
            "srd:spell:chain-lightning",
            "srd:spell:chromatic-orb",
            "srd:spell:cone-of-cold",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:delayed-blast-fireball",
            "srd:spell:fireball",
            "srd:spell:fire-shield",
            "srd:spell:forcecage",
            "srd:spell:freezing-sphere",
            "srd:spell:gust-of-wind",
            "srd:spell:ice-storm",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:prismatic-spray",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:sunbeam",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut",
            "srd:spell:vitriolic-sphere",
            "srd:spell:wall-of-fire",
            "srd:spell:wall-of-force",
            "srd:spell:wall-of-ice",
            "srd:spell:wall-of-stone"
          ]
        }
      ]
    },
    {
      "level": 14,
      "features": [
        {
          "id": "srd:feature:evoker-14-overchannel",
          "name": "Overchannel",
          "description": "You can increase the power of your spells. When you cast a Wizard spell with a spell slot of levels 1–5 that deals damage, you can deal maximum damage with that spell on the turn you cast it. The first time you do so, you suffer no adverse effect. If you use this feature again before you finish a Long Rest, you take 2d12 Necrotic damage for each level of the spell slot immediately after you cast it. This damage ignores Resistance and Immunity. Each time you use this feature again before finishing a Long Rest, the Necrotic damage per spell level increases by 1d12."
        }
      ],
      "choices": [],
      "grants": []
    },
    {
      "level": 15,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-15-evocation-savant",
          "label": "Evocation Savant (new level 8 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:arcane-hand",
            "srd:spell:arcane-sword",
            "srd:spell:burning-hands",
            "srd:spell:chain-lightning",
            "srd:spell:chromatic-orb",
            "srd:spell:cone-of-cold",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:delayed-blast-fireball",
            "srd:spell:fireball",
            "srd:spell:fire-shield",
            "srd:spell:forcecage",
            "srd:spell:freezing-sphere",
            "srd:spell:gust-of-wind",
            "srd:spell:ice-storm",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:prismatic-spray",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:sunbeam",
            "srd:spell:sunburst",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut",
            "srd:spell:vitriolic-sphere",
            "srd:spell:wall-of-fire",
            "srd:spell:wall-of-force",
            "srd:spell:wall-of-ice",
            "srd:spell:wall-of-stone"
          ]
        }
      ]
    },
    {
      "level": 17,
      "features": [],
      "choices": [
        {
          "id": "srd:choice:evoker-17-evocation-savant",
          "label": "Evocation Savant (new level 9 slots)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:wizard",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "duplicatePolicy": "exclude",
          "selectionMode": "book",
          "school": "Evocation",
          "optionIds": [
            "srd:spell:acid-arrow",
            "srd:spell:arcane-hand",
            "srd:spell:arcane-sword",
            "srd:spell:burning-hands",
            "srd:spell:chain-lightning",
            "srd:spell:chromatic-orb",
            "srd:spell:cone-of-cold",
            "srd:spell:continual-flame",
            "srd:spell:darkness",
            "srd:spell:delayed-blast-fireball",
            "srd:spell:fireball",
            "srd:spell:fire-shield",
            "srd:spell:forcecage",
            "srd:spell:freezing-sphere",
            "srd:spell:gust-of-wind",
            "srd:spell:ice-storm",
            "srd:spell:lightning-bolt",
            "srd:spell:magic-missile",
            "srd:spell:meteor-swarm",
            "srd:spell:prismatic-spray",
            "srd:spell:scorching-ray",
            "srd:spell:shatter",
            "srd:spell:sunbeam",
            "srd:spell:sunburst",
            "srd:spell:thunderwave",
            "srd:spell:tiny-hut",
            "srd:spell:vitriolic-sphere",
            "srd:spell:wall-of-fire",
            "srd:spell:wall-of-force",
            "srd:spell:wall-of-ice",
            "srd:spell:wall-of-stone"
          ]
        }
      ]
    }
  ]
};
