module.exports = {
  "id": "srd:subclass:draconic-sorcery",
  "classId": "srd:class:sorcerer",
  "name": "Draconic Sorcery",
  "description": "Sorcery Breathe the Magic of Dragons Your innate magic comes from the gift of a dragon. Perhaps an ancient dragon facing death bequeathed some of its magical power to you or your ancestor. You might have absorbed magic from a site infused with dragons’ power. Or perhaps you handled a treasure taken from a dragon’s hoard that was steeped in draconic power. Or you might have a dragon for an ancestor.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 69"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:draconic-sorcery-3-draconic-resilience",
          "name": "Draconic Resilience",
          "description": "The magic in your body manifests physical traits of your draconic gift. Your Hit Point maximum increases by 3, and it increases by 1 whenever you gain another Sorcerer level. Parts of you are also covered by dragon-like scales. While you aren’t wearing armor, your base Armor Class equals 10 plus your Dexterity and Charisma modifiers."
        },
        {
          "id": "srd:feature:draconic-sorcery-3-draconic-spells",
          "name": "Draconic Spells",
          "description": "When you reach a Sorcerer level specified in the Draconic Spells table, you thereafter always have the listed spells prepared."
        }
      ],
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:draconic-sorcery-alter-self",
          "kind": "spell",
          "targetId": "srd:spell:alter-self",
          "value": {
            "name": "Alter Self",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:draconic-sorcery-chromatic-orb",
          "kind": "spell",
          "targetId": "srd:spell:chromatic-orb",
          "value": {
            "name": "Chromatic Orb",
            "availableAtLevel": 3,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:draconic-sorcery-command",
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
          "id": "srd:grant:draconic-sorcery-dragons-breath",
          "kind": "spell",
          "targetId": "srd:spell:dragons-breath",
          "value": {
            "name": "Dragon’s Breath",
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
          "id": "srd:grant:draconic-sorcery-fear",
          "kind": "spell",
          "targetId": "srd:spell:fear",
          "value": {
            "name": "Fear",
            "availableAtLevel": 5,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:draconic-sorcery-fly",
          "kind": "spell",
          "targetId": "srd:spell:fly",
          "value": {
            "name": "Fly",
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
          "id": "srd:feature:draconic-sorcery-6-elemental-affinity",
          "name": "Elemental Affinity",
          "description": "Your draconic magic has an affinity with a damage type associated with dragons. Choose one of those types: Acid, Cold, Fire, Lightning, or Poison. You have Resistance to that damage type, and when you cast a spell that deals damage of that type, you can add your Charisma modifier to one damage roll of that spell."
        }
      ],
      "choices": [
        {
          "id": "srd:choice:draconic-sorcery-6-elemental-affinity",
          "label": "Elemental Affinity",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:option:elemental-affinity-acid",
            "srd:option:elemental-affinity-cold",
            "srd:option:elemental-affinity-fire",
            "srd:option:elemental-affinity-lightning",
            "srd:option:elemental-affinity-poison"
          ]
        }
      ],
      "grants": []
    },
    {
      "level": 7,
      "features": [],
      "choices": [],
      "grants": [
        {
          "id": "srd:grant:draconic-sorcery-arcane-eye",
          "kind": "spell",
          "targetId": "srd:spell:arcane-eye",
          "value": {
            "name": "Arcane Eye",
            "availableAtLevel": 7,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:draconic-sorcery-charm-monster",
          "kind": "spell",
          "targetId": "srd:spell:charm-monster",
          "value": {
            "name": "Charm Monster",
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
          "id": "srd:grant:draconic-sorcery-legend-lore",
          "kind": "spell",
          "targetId": "srd:spell:legend-lore",
          "value": {
            "name": "Legend Lore",
            "availableAtLevel": 9,
            "castingAbility": "CHA",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:draconic-sorcery-summon-dragon",
          "kind": "spell",
          "targetId": "srd:spell:summon-dragon",
          "value": {
            "name": "Summon Dragon",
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
      "level": 14,
      "features": [
        {
          "id": "srd:feature:draconic-sorcery-14-dragon-wings",
          "name": "Dragon Wings",
          "description": "As a Bonus Action, you can cause draconic wings to appear on your back. The wings last for 1 hour or until you dismiss them (no action required). For the duration, you have a Fly Speed of 60 feet. Once you use this feature, you can’t use it again until you finish a Long Rest unless you spend 3 Sorcery Points (no action required) to restore your use of it."
        }
      ],
      "choices": [],
      "grants": []
    },
    {
      "level": 18,
      "features": [
        {
          "id": "srd:feature:draconic-sorcery-18-dragon-companion",
          "name": "Dragon Companion",
          "description": "You can cast Summon Dragon without a Material component. You can also cast it once without a spell slot, and you regain the ability to cast it in this way when you finish a Long Rest. Whenever you start casting the spell, you can modify it so that it doesn’t require Concentration. If you do so, the spell’s duration becomes 1 minute for that casting."
        }
      ],
      "choices": [],
      "grants": []
    }
  ]
};
