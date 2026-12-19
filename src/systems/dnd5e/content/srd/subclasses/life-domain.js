module.exports = {
  "id": "srd:subclass:life-domain",
  "classId": "srd:class:cleric",
  "name": "Life Domain",
  "description": "Soothe the Hurts of the World The Life Domain focuses on the positive energy that helps sustain all life in the multiverse. Clerics who tap into this domain are masters of healing, using that life force to cure many hurts. Existence itself relies on the positive energy associated with this domain, so a Cleric of almost any religious tradition might choose it. This domain is particularly associated with agricultural deities, gods of healing or endurance, and gods of home and community. Religious orders of healing also seek the magic of this domain.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 40"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:life-domain-3-disciple-of-life",
          "name": "Disciple of Life",
          "description": "When a spell you cast with a spell slot restores Hit Points to a creature, that creature regains additional Hit Points on the turn you cast the spell. The additional Hit Points equal 2 plus the spell slot’s level."
        },
        {
          "id": "srd:feature:life-domain-3-life-domain-spells",
          "name": "Life Domain Spells",
          "description": "Your connection to this divine domain ensures you always have certain spells ready. When you reach a Cleric level specified in the Life Domain Spells table, you thereafter always have the listed spells prepared."
        },
        {
          "id": "srd:feature:life-domain-3-preserve-life",
          "name": "Preserve Life",
          "description": "As a Magic action, you present your Holy Symbol and expend a use of your Channel Divinity to evoke healing energy that can restore a number of Hit Points equal to five times your Cleric level. Choose Bloodied creatures within 30 feet of yourself (which can include you), and divide those Hit Points among them. This feature can restore a creature to no more than half its Hit Point maximum."
        }
      ],
      "grants": [
        {
          "id": "srd:grant:life-domain-aid",
          "kind": "spell",
          "targetId": "srd:spell:aid",
          "value": {
            "name": "Aid",
            "availableAtLevel": 3,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:life-domain-bless",
          "kind": "spell",
          "targetId": "srd:spell:bless",
          "value": {
            "name": "Bless",
            "availableAtLevel": 3,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:life-domain-cure-wounds",
          "kind": "spell",
          "targetId": "srd:spell:cure-wounds",
          "value": {
            "name": "Cure Wounds",
            "availableAtLevel": 3,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:life-domain-lesser-restoration",
          "kind": "spell",
          "targetId": "srd:spell:lesser-restoration",
          "value": {
            "name": "Lesser Restoration",
            "availableAtLevel": 3,
            "castingAbility": "WIS",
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
      "grants": [
        {
          "id": "srd:grant:life-domain-mass-healing-word",
          "kind": "spell",
          "targetId": "srd:spell:mass-healing-word",
          "value": {
            "name": "Mass Healing Word",
            "availableAtLevel": 5,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:life-domain-revivify",
          "kind": "spell",
          "targetId": "srd:spell:revivify",
          "value": {
            "name": "Revivify",
            "availableAtLevel": 5,
            "castingAbility": "WIS",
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
          "id": "srd:feature:life-domain-6-blessed-healer",
          "name": "Blessed Healer",
          "description": "The healing spells you cast on others heal you as well. Immediately after you cast a spell with a spell slot that restores Hit Points to one or more creatures other than yourself, you regain Hit Points equal to 2 plus the spell slot’s level."
        }
      ],
      "grants": []
    },
    {
      "level": 7,
      "features": [],
      "grants": [
        {
          "id": "srd:grant:life-domain-aura-of-life",
          "kind": "spell",
          "targetId": "srd:spell:aura-of-life",
          "value": {
            "name": "Aura of Life",
            "availableAtLevel": 7,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:life-domain-death-ward",
          "kind": "spell",
          "targetId": "srd:spell:death-ward",
          "value": {
            "name": "Death Ward",
            "availableAtLevel": 7,
            "castingAbility": "WIS",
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
      "grants": [
        {
          "id": "srd:grant:life-domain-greater-restoration",
          "kind": "spell",
          "targetId": "srd:spell:greater-restoration",
          "value": {
            "name": "Greater Restoration",
            "availableAtLevel": 9,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        },
        {
          "id": "srd:grant:life-domain-mass-cure-wounds",
          "kind": "spell",
          "targetId": "srd:spell:mass-cure-wounds",
          "value": {
            "name": "Mass Cure Wounds",
            "availableAtLevel": 9,
            "castingAbility": "WIS",
            "alwaysPrepared": true,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 17,
      "features": [
        {
          "id": "srd:feature:life-domain-17-supreme-healing",
          "name": "Supreme Healing",
          "description": "When you would normally roll one or more dice to restore Hit Points to a creature with a spell or Channel Divinity, don’t roll those dice for the healing; instead use the highest number possible for each die. For example, instead of restoring 2d6 Hit Points to a creature with a spell, you restore 12."
        }
      ],
      "grants": []
    }
  ]
};
