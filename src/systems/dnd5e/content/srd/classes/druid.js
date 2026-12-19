module.exports = {
  "id": "srd:class:druid",
  "name": "Druid",
  "hitDie": 8,
  "primary": [
    "WIS"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "INT",
    "WIS"
  ],
  "minStats": {
    "WIS": 13
  },
  "desc": "Guardians of the natural world who command the forces of nature.",
  "description": "As a Druid, you gain the following class features when you reach the specified Druid levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 41–46"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:circle-of-the-land"
  ],
  "choices": [
    {
      "id": "srd:choice:druid-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:skill:animal-handling",
        "srd:skill:arcana",
        "srd:skill:insight",
        "srd:skill:medicine",
        "srd:skill:nature",
        "srd:skill:perception",
        "srd:skill:religion",
        "srd:skill:survival"
      ]
    }
  ],
  "grants": [
    {
      "id": "srd:grant:druid-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:druid-armor-shields",
      "kind": "armor",
      "targetId": null,
      "value": "Shields"
    },
    {
      "id": "srd:grant:druid-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:druid-save-int",
      "kind": "save",
      "targetId": null,
      "value": "INT"
    },
    {
      "id": "srd:grant:druid-save-wis",
      "kind": "save",
      "targetId": null,
      "value": "WIS"
    },
    {
      "id": "srd:grant:druid-herbalism-kit",
      "kind": "tool",
      "targetId": "srd:tool:herbalism-kit",
      "value": null
    },
    {
      "id": "srd:grant:druid-druidic",
      "kind": "language",
      "targetId": "srd:language:druidic",
      "value": null
    }
  ],
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:druid-1-spellcasting",
          "name": "Spellcasting",
          "description": "You have learned to cast spells through studying the mystical forces of nature. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Druid spells, which appear on the Druid spell list later in the class’s description. Cantrips. You know two cantrips of your choice from the Druid spell list. Druidcraft and Produce Flame are recommended. Whenever you gain a Druid level, you can replace one of your cantrips with another cantrip of your choice from the Druid spell list. When you reach Druid levels 4 and 10, you learn another cantrip of your choice from the Druid spell list, as shown in the Cantrips column of the Druid Features table. Spell Slots. The Druid Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose four level 1 spells from the Druid spell list. Animal Friendship, Cure Wounds, Faerie Fire, and Thunderwave are recommended. The number of spells on your list increases as you gain Druid levels, as shown in the Prepared Spells column of the Druid Features table. Whenever that number increases, choose additional spells from the Druid spell list until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you’re a level 3 Druid, your list of prepared spells can include six spells of levels 1 and 2 in any combination. If another Druid feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Druid spells for you. Changing Your Prepared Spells. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells with other Druid spells for which you have spell slots. Spellcasting Ability. Wisdom is your spellcasting ability for your Druid spells. Spellcasting Focus. You can use a Druidic Focus as a Spellcasting Focus for your Druid spells."
        },
        {
          "id": "srd:feature:druid-1-druidic",
          "name": "Druidic",
          "description": "You know Druidic, the secret language of Druids. While learning this ancient tongue, you also unlocked the magic of communicating with animals; you always have the Speak with Animals spell prepared. You can use Druidic to leave hidden messages. You and others who know Druidic automatically spot such a message. Others spot the message’s presence with a successful DC 15 Intelligence (Investigation) check but can’t decipher it without magic."
        },
        {
          "id": "srd:feature:druid-1-primal-order",
          "name": "Primal Order",
          "description": "You have dedicated yourself to one of the following sacred roles of your choice. Magician. You know one extra cantrip from the Druid spell list. In addition, your mystical connection to nature gives you a bonus to your Intelligence (Arcana or Nature) checks. The bonus equals your Wisdom modifier (minimum bonus of +1). Warden. Trained for battle, you gain proficiency with Martial weapons and training with Medium armor."
        }
      ],
      "columns": {
        "wildShape": 0,
        "cantrips": 2,
        "preparedSpells": 4,
        "spellSlots": {
          "1": 2,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-1-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:druid-1-primal-order",
          "label": "Primal Order",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:option:druid-magician",
            "srd:option:druid-warden"
          ]
        }
      ],
      "cantrips": 2,
      "preparedSpells": 4,
      "spellSlots": {
        "1": 2,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "grants": [
        {
          "id": "srd:grant:druid-speak-with-animals",
          "kind": "spell",
          "targetId": "srd:spell:speak-with-animals",
          "value": {
            "name": "Speak with Animals",
            "availableAtLevel": 1,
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
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:druid-2-wild-shape",
          "name": "Wild Shape",
          "description": "The power of nature allows you to assume the form of an animal. As a Bonus Action, you shape-shift into a Beast form that you have learned for this feature (see “Known Forms” below). You stay in that form for a number of hours equal to half your Druid level or until you use Wild Shape again, have the Incapacitated condition, or die. You can also leave the form early as a Bonus Action. Number of Uses. You can use Wild Shape twice. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. You gain additional uses when you reach certain Druid levels, as shown in the Wild Shape column of the Druid Features table. Known Forms. You know four Beast forms for this feature, chosen from among Beast stat blocks that have a maximum Challenge Rating of 1/4 and that lack a Fly Speed (see “Animals” in “Monsters” for stat block options). The Rat, Riding Horse, Spider, and Wolf are recommended. Whenever you finish a Long Rest, you can replace one of your known forms with another eligible form. When you reach certain Druid levels, your number of known forms and the maximum Challenge Rating for those forms increases, as shown in the Beast Shapes table. In addition, starting at level 8, you can adopt a form that has a Fly Speed. When choosing known forms, you may look in other sources for eligible Beasts if the Game Master permits you to do so. Beast Shapes Druid Level Known Forms Max CR Fly Speed 1/4 No 1/2 No Yes Rules While Shape-Shifted. While in a form, you retain your personality, memories, and ability to speak, and the following rules apply: Temporary Hit Points. When you assume a Wild Shape form, you gain a number of Temporary Hit Points equal to your Druid level. Game Statistics. Your game statistics are replaced by the Beast’s stat block, but you retain your creature type; Hit Points; Hit Point Dice; Intelligence, Wisdom, and Charisma scores; class features; languages; and feats. You also retain your skill and saving throw proficiencies and use your Proficiency Bonus for them, in addition to gaining the proficiencies of the creature. If a skill or saving throw modifier in the Beast’s stat block is higher than yours, use the one in the stat block. No Spellcasting. You can’t cast spells, but shapeshifting doesn’t break your Concentration or otherwise interfere with a spell you’ve already cast. Objects. Your ability to handle objects is determined by the form’s limbs rather than your own. In addition, you choose whether your equipment falls in your space, merges into your new form, or is worn by it. Worn equipment functions as normal, but the GM decides whether it’s practical for the new form to wear a piece of equipment based on the creature’s size and shape. Your equipment doesn’t change size or shape to match the new form, and any equipment that the new form can’t wear must either fall to the ground or merge with the form. Equipment that merges with the form has no effect while you’re in that form."
        },
        {
          "id": "srd:feature:druid-2-wild-companion",
          "name": "Wild Companion",
          "description": "You can summon a nature spirit that assumes an animal form to aid you. As a Magic action, you can expend a spell slot or a use of Wild Shape to cast the Find Familiar spell without Material components. When you cast the spell in this way, the familiar is Fey and disappears when you finish a Long Rest."
        }
      ],
      "columns": {
        "wildShape": 2,
        "cantrips": 2,
        "preparedSpells": 5,
        "spellSlots": {
          "1": 3,
          "2": 0,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-2-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 4,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 0.25,
          "allowFlySpeed": false
        }
      ],
      "cantrips": 2,
      "preparedSpells": 5,
      "spellSlots": {
        "1": 3,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      },
      "grants": [
        {
          "id": "srd:grant:druid-find-familiar",
          "kind": "spell",
          "targetId": "srd:spell:find-familiar",
          "value": {
            "name": "Find Familiar",
            "availableAtLevel": 2,
            "castingAbility": "WIS",
            "alwaysPrepared": false,
            "countsAgainstPreparedSpells": false,
            "canUseSpellSlots": true,
            "castingAction": "Magic",
            "alternativeResource": "wildShape",
            "materialComponentsRequired": false,
            "familiarCreatureType": "Fey",
            "duration": "untilLongRest"
          },
          "deferredUntil": "slice3"
        }
      ]
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:druid-3-druid-subclass",
          "name": "Druid Subclass",
          "description": "You gain a Druid subclass of your choice. The Circle of the Land subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Druid levels. For the rest of your career, you gain each of your subclass’s features that are of your Druid level or lower."
        }
      ],
      "columns": {
        "wildShape": 2,
        "cantrips": 2,
        "preparedSpells": 6,
        "spellSlots": {
          "1": 4,
          "2": 2,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-3-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 4,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 0.25,
          "allowFlySpeed": false
        }
      ],
      "cantrips": 2,
      "preparedSpells": 6,
      "spellSlots": {
        "1": 4,
        "2": 2,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:druid-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Druid levels 8, 12, and 16."
        }
      ],
      "columns": {
        "wildShape": 2,
        "cantrips": 3,
        "preparedSpells": 7,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 0,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-4-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:druid-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-4-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:druid-4-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 6,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 0.5,
          "allowFlySpeed": false
        }
      ],
      "cantrips": 3,
      "preparedSpells": 7,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:druid-5-wild-resurgence",
          "name": "Wild Resurgence",
          "description": "Once on each of your turns, if you have no uses of Wild Shape left, you can give yourself one use by expending a spell slot (no action required). In addition, you can expend one use of Wild Shape (no action required) to give yourself a level 1 spell slot, but you can’t do so again until you finish a Long Rest."
        }
      ],
      "columns": {
        "wildShape": 2,
        "cantrips": 3,
        "preparedSpells": 9,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 2,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-5-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 6,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 0.5,
          "allowFlySpeed": false
        }
      ],
      "cantrips": 3,
      "preparedSpells": 9,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 2,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:druid-6-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Druid subclass of your choice. The Circle of the Land subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Druid levels. For the rest of your career, you gain each of your subclass’s features that are of your Druid level or lower."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 3,
        "preparedSpells": 10,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 0,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-6-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 6,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 0.5,
          "allowFlySpeed": false
        }
      ],
      "cantrips": 3,
      "preparedSpells": 10,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 0,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:druid-7-elemental-fury",
          "name": "Elemental Fury",
          "description": "The might of the elements flows through you. You gain one of the following options of your choice. Potent Spellcasting. Add your Wisdom modifier to the damage you deal with any Druid cantrip. Primal Strike. Once on each of your turns when you hit a creature with an attack roll using a weapon or a Beast form’s attack in Wild Shape, you can cause the target to take an extra 1d8 Cold, Fire, Lightning, or Thunder damage (choose when you hit)."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 3,
        "preparedSpells": 11,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 1,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-7-elemental-fury",
          "label": "Elemental Fury",
          "kind": "feature",
          "count": 1,
          "optionIds": [
            "srd:option:druid-potent-spellcasting",
            "srd:option:druid-primal-strike"
          ]
        },
        {
          "id": "srd:choice:druid-7-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 6,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 0.5,
          "allowFlySpeed": false
        }
      ],
      "cantrips": 3,
      "preparedSpells": 11,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 1,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:druid-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Druid levels 8, 12, and 16."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 3,
        "preparedSpells": 12,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 2,
          "5": 0,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-8-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:druid-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-8-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 3,
      "preparedSpells": 12,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 2,
        "5": 0,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "wildShape": 3,
        "cantrips": 3,
        "preparedSpells": 14,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 1,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-9-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 3,
      "preparedSpells": 14,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 1,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:druid-10-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Druid subclass of your choice. The Circle of the Land subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Druid levels. For the rest of your career, you gain each of your subclass’s features that are of your Druid level or lower."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 15,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 0,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-10-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude"
        },
        {
          "id": "srd:choice:druid-10-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 15,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 0,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 16,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-11-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 16,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:druid-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Druid levels 8, 12, and 16."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 16,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 0,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-12-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:druid-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 16,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 6,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-12-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 16,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 0,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 17,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-13-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 17,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:druid-14-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a Druid subclass of your choice. The Circle of the Land subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Druid levels. For the rest of your career, you gain each of your subclass’s features that are of your Druid level or lower."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 17,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 0,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 17,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 7,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-14-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 17,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 0,
        "9": 0
      }
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:druid-15-improved-elemental-fury",
          "name": "Improved Elemental Fury",
          "description": "The option you chose for Elemental Fury grows more powerful, as detailed below. Potent Spellcasting. When you cast a Druid cantrip with a range of 10 feet or greater, the spell’s range increases by 300 feet. Primal Strike. The extra damage of your Primal Strike increases to 2d8."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 18,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-15-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 18,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 0
      }
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:druid-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat (see “Feats”) or another feat of your choice for which you qualify. You gain this feature again at Druid levels 8, 12, and 16."
        }
      ],
      "columns": {
        "wildShape": 3,
        "cantrips": 4,
        "preparedSpells": 18,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 0
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-16-feat",
          "label": "Ability Score Improvement",
          "kind": "feat",
          "count": 1,
          "category": "General",
          "optionIds": [
            "srd:feat:ability-score-improvement",
            "srd:feat:grappler"
          ]
        },
        {
          "id": "srd:choice:druid-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 18,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 8,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-16-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 18,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 0
      }
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [],
      "columns": {
        "wildShape": 4,
        "cantrips": 4,
        "preparedSpells": 19,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 2,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 19,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-17-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 19,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 2,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 1
      }
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:druid-18-beast-spells",
          "name": "Beast Spells",
          "description": "While using Wild Shape, you can cast spells in Beast form, except for any spell that has a Material component with a cost specified or that consumes its Material component."
        }
      ],
      "columns": {
        "wildShape": 4,
        "cantrips": 4,
        "preparedSpells": 20,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 3,
          "6": 1,
          "7": 1,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 20,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-18-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 20,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 1,
        "7": 1,
        "8": 1,
        "9": 1
      }
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:druid-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Dimensional Travel is recommended."
        }
      ],
      "columns": {
        "wildShape": 4,
        "cantrips": 4,
        "preparedSpells": 21,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 3,
          "6": 2,
          "7": 1,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-19-feat",
          "label": "Epic Boon",
          "kind": "feat",
          "count": 1,
          "category": "Epic Boon",
          "optionIds": [
            "srd:feat:boon-of-combat-prowess",
            "srd:feat:boon-of-dimensional-travel",
            "srd:feat:boon-of-fate",
            "srd:feat:boon-of-irresistible-offense",
            "srd:feat:boon-of-spell-recall",
            "srd:feat:boon-of-the-night-spirit",
            "srd:feat:boon-of-truesight"
          ]
        },
        {
          "id": "srd:choice:druid-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 21,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-19-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 21,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 2,
        "7": 1,
        "8": 1,
        "9": 1
      }
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:druid-20-archdruid",
          "name": "Archdruid",
          "description": "The vitality of nature constantly blooms within you, granting you the following benefits. Evergreen Wild Shape. Whenever you roll Initiative and have no uses of Wild Shape left, you regain one expended use of it. Nature Magician. You can convert uses of Wild Shape into a spell slot (no action required). Choose a number of your unexpended uses of Wild Shape and convert them into a single spell slot, with each use contributing 2 spell levels. For example, if you convert two uses of Wild Shape, you produce a level 4 spell slot. Once you use this benefit, you can’t do so again until you finish a Long Rest. Longevity. The primal magic that you wield causes you to age more slowly. For every ten years that pass, your body ages only one year."
        }
      ],
      "columns": {
        "wildShape": 4,
        "cantrips": 4,
        "preparedSpells": 22,
        "spellSlots": {
          "1": 4,
          "2": 3,
          "3": 3,
          "4": 3,
          "5": 3,
          "6": 2,
          "7": 2,
          "8": 1,
          "9": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:druid-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 22,
          "spellListId": "srd:spell-list:druid",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 9,
          "deferredUntil": "slice3",
          "duplicatePolicy": "exclude",
          "selectionMode": "total"
        },
        {
          "id": "srd:choice:druid-20-known-forms",
          "label": "Wild Shape Known Forms",
          "kind": "feature",
          "count": 8,
          "pendingOptions": "beastForms",
          "selectionMode": "total",
          "replacement": "oneOnLongRest",
          "creatureType": "Beast",
          "maximumChallengeRating": 1,
          "allowFlySpeed": true
        }
      ],
      "cantrips": 4,
      "preparedSpells": 22,
      "spellSlots": {
        "1": 4,
        "2": 3,
        "3": 3,
        "4": 3,
        "5": 3,
        "6": 2,
        "7": 2,
        "8": 1,
        "9": 1
      }
    }
  ],
  "spellcasting": {
    "ability": "WIS",
    "spellListId": "srd:spell-list:druid",
    "focus": "Druidic Focus",
    "preparation": "Prepare Druid spells of levels for which you have spell slots, up to the preparedSpells total. Replace any prepared spells on a Long Rest. Always-prepared feature spells do not count toward this total.",
    "knownSpells": 0,
    "bookSpells": 0,
    "deferredSpellChoices": true,
    "slotRecovery": "longRest",
    "cantripReplacement": "oneOnClassLevelGain"
  }
};
