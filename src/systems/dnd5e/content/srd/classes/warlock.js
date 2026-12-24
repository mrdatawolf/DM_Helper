module.exports = {
  "id": "srd:class:warlock",
  "name": "Warlock",
  "hitDie": 8,
  "primary": [
    "CHA"
  ],
  "secondary": [
    "CON"
  ],
  "saves": [
    "WIS",
    "CHA"
  ],
  "minStats": {
    "CHA": 13
  },
  "desc": "Pact-bound spellcasters who draw power from a powerful patron.",
  "description": "As a Warlock, you gain the following class features when you reach the specified Warlock levels.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "pp. 70–76"
  },
  "subclassLevel": 3,
  "subclassIds": [
    "srd:subclass:fiend-patron"
  ],
  "choices": [
    {
      "id": "srd:choice:warlock-skill-proficiencies",
      "label": "Skill Proficiencies",
      "kind": "skill",
      "count": 2,
      "duplicatePolicy": "exclude",
      "optionIds": [
        "srd:skill:arcana",
        "srd:skill:deception",
        "srd:skill:history",
        "srd:skill:intimidation",
        "srd:skill:investigation",
        "srd:skill:nature",
        "srd:skill:religion"
      ]
    }
  ],
  "grants": [
    {
      "id": "srd:grant:warlock-armor-light",
      "kind": "armor",
      "targetId": null,
      "value": "Light"
    },
    {
      "id": "srd:grant:warlock-weapon-simple",
      "kind": "weapon",
      "targetId": null,
      "value": "Simple"
    },
    {
      "id": "srd:grant:warlock-save-wis",
      "kind": "save",
      "targetId": null,
      "value": "WIS"
    },
    {
      "id": "srd:grant:warlock-save-cha",
      "kind": "save",
      "targetId": null,
      "value": "CHA"
    }
  ],
  "spellcasting": {
    "ability": "CHA",
    "spellListId": "srd:spell-list:warlock",
    "focus": "Arcane Focus",
    "preparation": "Prepare Warlock spells of a level no higher than your Pact Magic slot level, up to the preparedSpells total. Whenever you gain a Warlock level, you can replace one prepared spell with another eligible Warlock spell.",
    "knownSpells": 0,
    "bookSpells": 0,
    "slotRecovery": "shortRest",
    "cantripReplacement": "oneOnClassLevelGain",
    "type": "pactMagic"
  },
  "progression": [
    {
      "level": 1,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:warlock-1-eldritch-invocations",
          "name": "Eldritch Invocations",
          "description": "You have unearthed Eldritch Invocations, pieces of forbidden knowledge that imbue you with an abiding magical ability or other lessons. You gain one invocation of your choice, such as Pact of the Tome. Invocations are described in the “Eldritch Invocation Options” section later in this class’s description. Prerequisites. If an invocation has a prerequisite, you must meet it to learn that invocation. For example, if an invocation requires you to be a level 5+ Warlock, you can select the invocation once you reach Warlock level 5. Replacing and Gaining Invocations. Whenever you gain a Warlock level, you can replace one of your invocations with another one for which you Warlock Features Proficiency Level Bonus Class Features 1 +2 Eldritch Invocations, Pact Magic 2 +2 Magical Cunning 3 +2 Warlock Subclass 4 +2 Ability Score Improvement 5 +3 — 6 +3 Subclass feature 7 +3 — 8 +3 Ability Score Improvement 9 +4 Contact Patron 10 +4 Subclass feature 11 +4 Mystic Arcanum (level 6 spell) 12 +4 Ability Score Improvement 13 +5 Mystic Arcanum (level 7 spell) 14 +5 Subclass feature 15 +5 Mystic Arcanum (level 8 spell) 16 +5 Ability Score Improvement 17 +6 Mystic Arcanum (level 9 spell) 18 +6 — 19 +6 Epic Boon 20 +6 Eldritch Master qualify. You can’t replace an invocation if it’s a prerequisite for another invocation that you have. When you gain certain Warlock levels, you gain more invocations of your choice, as shown in the Invocations column of the Warlock Features table. You can’t pick the same invocation more than once unless its description says otherwise."
        },
        {
          "id": "srd:feature:warlock-1-pact-magic",
          "name": "Pact Magic",
          "description": "Through occult ceremony, you have formed a pact with a mysterious entity to gain magical powers. The entity is a voice in the shadows—its identity unclear—but its boon to you is concrete: the ability to cast spells. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Warlock spells, which appear in the Warlock spell list later in the class’s description. Cantrips. You know two Warlock cantrips of your choice. Eldritch Blast and Prestidigitation are recommended. Whenever you gain a Warlock level, you can replace one of your cantrips from this feature with another Warlock cantrip of your choice. When you reach Warlock levels 4 and 10, you learn another Warlock cantrip of your choice, as shown in the Cantrips column of the Warlock Features table. Eldritch Prepared Spell Slot Invocations Cantrips Spells Slots Level Slots. The Warlock Features table shows how many spell slots you have to cast your Warlock spells of levels 1–5. The table also shows the level of those slots, all of which are the same level. You regain all expended Pact Magic spell slots when you finish a Short or Long Rest. For example, when you’re a level 5 Warlock, you have two level 3 spell slots. To cast the level 1 spell Charm Person, you must spend one of those slots, and you cast it as a level 3 spell. Prepared Spells of Level 1+. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Warlock spells. Charm Person and Hex are recommended. The number of spells on your list increases as you gain Warlock levels, as shown in the Prepared Spells column of the Warlock Features table. Whenever that number increases, choose additional Warlock spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level no higher than what’s shown in the table’s Slot Level column for your level. When you reach level 6, for example, you learn a new Warlock spell, which can be of levels 1–3. If another Warlock feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Warlock spells for you. Changing Your Prepared Spells."
        }
      ],
      "columns": {
        "eldritchInvocations": 1,
        "cantrips": 2,
        "preparedSpells": 2,
        "pactMagic": {
          "slots": 1,
          "slotLevel": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-1-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 1,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-1-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:detect-magic",
            "srd:spell:expeditious-retreat",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:illusory-script",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:speak-with-animals",
            "srd:spell:unseen-servant"
          ]
        },
        {
          "id": "srd:choice:warlock-1-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 2,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:chill-touch",
            "srd:spell:eldritch-blast",
            "srd:spell:mage-hand",
            "srd:spell:minor-illusion",
            "srd:spell:poison-spray",
            "srd:spell:prestidigitation",
            "srd:spell:true-strike"
          ]
        }
      ],
      "pactMagic": {
        "slots": 1,
        "slotLevel": 1
      },
      "cantrips": 2,
      "preparedSpells": 2
    },
    {
      "level": 2,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:warlock-2-magical-cunning",
          "name": "Magical Cunning",
          "description": "You can perform an esoteric rite for 1 minute. At the end of it, you regain expended Pact Magic spell slots but no more than a number equal to half your maximum (round up). Once you use this feature, you can’t do so again until you finish a Long Rest."
        }
      ],
      "columns": {
        "eldritchInvocations": 3,
        "cantrips": 2,
        "preparedSpells": 3,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 1
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-2-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 2,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-2-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 3,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 1,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:detect-magic",
            "srd:spell:expeditious-retreat",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:illusory-script",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:speak-with-animals",
            "srd:spell:unseen-servant"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 1
      },
      "cantrips": 2,
      "preparedSpells": 3
    },
    {
      "level": 3,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:warlock-3-warlock-subclass",
          "name": "Warlock Subclass",
          "description": "You gain a Warlock subclass of your choice. The Fiend Patron subclass is detailed after this class’s description. A subclass is a specialization that grants you features at certain Warlock levels. For the rest of your career, you gain each of your subclass’s features that are of your Warlock level or lower."
        }
      ],
      "columns": {
        "eldritchInvocations": 3,
        "cantrips": 2,
        "preparedSpells": 4,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 2
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-3-subclass",
          "label": "Subclass",
          "kind": "subclass",
          "count": 1,
          "optionIds": [
            "srd:subclass:fiend-patron"
          ]
        },
        {
          "id": "srd:choice:warlock-3-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 4,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-person",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:misty-step",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:unseen-servant"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 2
      },
      "cantrips": 2,
      "preparedSpells": 4
    },
    {
      "level": 4,
      "proficiencyBonus": 2,
      "features": [
        {
          "id": "srd:feature:warlock-4-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "eldritchInvocations": 3,
        "cantrips": 3,
        "preparedSpells": 5,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 2
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-4-feat",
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
          "id": "srd:choice:warlock-4-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 5,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 2,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-person",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:misty-step",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:unseen-servant"
          ]
        },
        {
          "id": "srd:choice:warlock-4-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:chill-touch",
            "srd:spell:eldritch-blast",
            "srd:spell:mage-hand",
            "srd:spell:minor-illusion",
            "srd:spell:poison-spray",
            "srd:spell:prestidigitation",
            "srd:spell:true-strike"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 2
      },
      "cantrips": 3,
      "preparedSpells": 5
    },
    {
      "level": 5,
      "proficiencyBonus": 3,
      "features": [],
      "columns": {
        "eldritchInvocations": 5,
        "cantrips": 3,
        "preparedSpells": 6,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 3
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-5-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 2,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-5-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 6,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dispel-magic",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:misty-step",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 3
      },
      "cantrips": 3,
      "preparedSpells": 6
    },
    {
      "level": 6,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:warlock-6-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Warlock subclass."
        }
      ],
      "columns": {
        "eldritchInvocations": 5,
        "cantrips": 3,
        "preparedSpells": 7,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 3
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-6-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 7,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 3,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dispel-magic",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:misty-step",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 3
      },
      "cantrips": 3,
      "preparedSpells": 7
    },
    {
      "level": 7,
      "proficiencyBonus": 3,
      "features": [],
      "columns": {
        "eldritchInvocations": 6,
        "cantrips": 3,
        "preparedSpells": 8,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 4
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-7-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 1,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-7-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 8,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:misty-step",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 4
      },
      "cantrips": 3,
      "preparedSpells": 8
    },
    {
      "level": 8,
      "proficiencyBonus": 3,
      "features": [
        {
          "id": "srd:feature:warlock-8-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "eldritchInvocations": 6,
        "cantrips": 3,
        "preparedSpells": 9,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 4
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-8-feat",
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
          "id": "srd:choice:warlock-8-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 9,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 4,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:misty-step",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 4
      },
      "cantrips": 3,
      "preparedSpells": 9
    },
    {
      "level": 9,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:warlock-9-contact-patron",
          "name": "Contact Patron",
          "description": "In the past, you usually contacted your patron through intermediaries. Now you can communicate directly; you always have the Contact Other Plane spell prepared. With this feature, you can cast the spell without expending a spell slot to contact your patron, and you automatically succeed on the spell’s saving throw. Once you cast the spell with this feature, you can’t do so in this way again until you finish a Long Rest."
        }
      ],
      "columns": {
        "eldritchInvocations": 7,
        "cantrips": 3,
        "preparedSpells": 10,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-9-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 1,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-9-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 5
      },
      "cantrips": 3,
      "preparedSpells": 10
    },
    {
      "level": 10,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:warlock-10-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Warlock subclass."
        }
      ],
      "columns": {
        "eldritchInvocations": 7,
        "cantrips": 4,
        "preparedSpells": 10,
        "pactMagic": {
          "slots": 2,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-10-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 10,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        },
        {
          "id": "srd:choice:warlock-10-cantrips",
          "label": "Cantrips",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 0,
          "spellLevelMaximum": 0,
          "duplicatePolicy": "exclude",
          "optionIds": [
            "srd:spell:chill-touch",
            "srd:spell:eldritch-blast",
            "srd:spell:mage-hand",
            "srd:spell:minor-illusion",
            "srd:spell:poison-spray",
            "srd:spell:prestidigitation",
            "srd:spell:true-strike"
          ]
        }
      ],
      "pactMagic": {
        "slots": 2,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 10
    },
    {
      "level": 11,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:warlock-11-mystic-arcanum",
          "name": "Mystic Arcanum",
          "description": "Your patron grants you a magical secret called an arcanum. Choose one level 6 Warlock spell as this arcanum. You can cast your arcanum spell once without expending a spell slot, and you must finish a Long Rest before you can cast it in this way again. As shown in the Warlock Features table, you gain another Warlock spell of your choice that can be cast in this way when you reach Warlock levels 13 (level 7 spell), 15 (level 8 spell), and 17 (level 9 spell). You regain all uses of your Mystic Arcanum when you finish a Long Rest. Whenever you gain a Warlock level, you can replace one of your arcanum spells with another Warlock spell of the same level."
        }
      ],
      "columns": {
        "eldritchInvocations": 7,
        "cantrips": 4,
        "preparedSpells": 11,
        "pactMagic": {
          "slots": 3,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-11-mystic-arcanum",
          "label": "Mystic Arcanum (level 6 spell)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 6,
          "spellLevelMaximum": 6,
          "duplicatePolicy": "exclude",
          "castWithoutSlot": "oncePerLongRest",
          "optionIds": [
            "srd:spell:circle-of-death",
            "srd:spell:create-undead",
            "srd:spell:eyebite",
            "srd:spell:true-seeing"
          ]
        },
        {
          "id": "srd:choice:warlock-11-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 3,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 11
    },
    {
      "level": 12,
      "proficiencyBonus": 4,
      "features": [
        {
          "id": "srd:feature:warlock-12-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "eldritchInvocations": 8,
        "cantrips": 4,
        "preparedSpells": 11,
        "pactMagic": {
          "slots": 3,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-12-feat",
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
          "id": "srd:choice:warlock-12-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 1,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-12-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 11,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 3,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 11
    },
    {
      "level": 13,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:warlock-13-mystic-arcanum",
          "name": "Mystic Arcanum",
          "description": "You choose a level 7 Warlock spell as an additional Mystic Arcanum."
        }
      ],
      "columns": {
        "eldritchInvocations": 8,
        "cantrips": 4,
        "preparedSpells": 12,
        "pactMagic": {
          "slots": 3,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-13-mystic-arcanum",
          "label": "Mystic Arcanum (level 7 spell)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 7,
          "spellLevelMaximum": 7,
          "duplicatePolicy": "exclude",
          "castWithoutSlot": "oncePerLongRest",
          "optionIds": [
            "srd:spell:etherealness",
            "srd:spell:finger-of-death",
            "srd:spell:forcecage",
            "srd:spell:plane-shift"
          ]
        },
        {
          "id": "srd:choice:warlock-13-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 3,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 12
    },
    {
      "level": 14,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:warlock-14-subclass-feature",
          "name": "Subclass feature",
          "description": "You gain a feature from your Warlock subclass."
        }
      ],
      "columns": {
        "eldritchInvocations": 8,
        "cantrips": 4,
        "preparedSpells": 12,
        "pactMagic": {
          "slots": 3,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-14-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 12,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 3,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 12
    },
    {
      "level": 15,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:warlock-15-mystic-arcanum",
          "name": "Mystic Arcanum",
          "description": "You choose a level 8 Warlock spell as an additional Mystic Arcanum."
        }
      ],
      "columns": {
        "eldritchInvocations": 9,
        "cantrips": 4,
        "preparedSpells": 13,
        "pactMagic": {
          "slots": 3,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-15-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 1,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-15-mystic-arcanum",
          "label": "Mystic Arcanum (level 8 spell)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 8,
          "spellLevelMaximum": 8,
          "duplicatePolicy": "exclude",
          "castWithoutSlot": "oncePerLongRest",
          "optionIds": [
            "srd:spell:befuddlement",
            "srd:spell:demiplane",
            "srd:spell:dominate-monster",
            "srd:spell:glibness",
            "srd:spell:power-word-stun"
          ]
        },
        {
          "id": "srd:choice:warlock-15-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 13,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 3,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 13
    },
    {
      "level": 16,
      "proficiencyBonus": 5,
      "features": [
        {
          "id": "srd:feature:warlock-16-ability-score-improvement",
          "name": "Ability Score Improvement",
          "description": "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify."
        }
      ],
      "columns": {
        "eldritchInvocations": 9,
        "cantrips": 4,
        "preparedSpells": 13,
        "pactMagic": {
          "slots": 3,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-16-feat",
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
          "id": "srd:choice:warlock-16-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 13,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 3,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 13
    },
    {
      "level": 17,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:warlock-17-mystic-arcanum",
          "name": "Mystic Arcanum",
          "description": "You choose a level 9 Warlock spell as an additional Mystic Arcanum."
        }
      ],
      "columns": {
        "eldritchInvocations": 9,
        "cantrips": 4,
        "preparedSpells": 14,
        "pactMagic": {
          "slots": 4,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-17-mystic-arcanum",
          "label": "Mystic Arcanum (level 9 spell)",
          "kind": "spell",
          "count": 1,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 9,
          "spellLevelMaximum": 9,
          "duplicatePolicy": "exclude",
          "castWithoutSlot": "oncePerLongRest",
          "optionIds": [
            "srd:spell:astral-projection",
            "srd:spell:foresight",
            "srd:spell:gate",
            "srd:spell:imprisonment",
            "srd:spell:power-word-kill",
            "srd:spell:true-polymorph",
            "srd:spell:weird"
          ]
        },
        {
          "id": "srd:choice:warlock-17-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 4,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 14
    },
    {
      "level": 18,
      "proficiencyBonus": 6,
      "features": [],
      "columns": {
        "eldritchInvocations": 10,
        "cantrips": 4,
        "preparedSpells": 14,
        "pactMagic": {
          "slots": 4,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-18-eldritch-invocations",
          "label": "Eldritch Invocations",
          "kind": "feature",
          "count": 1,
          "duplicatePolicy": "exclude",
          "replacement": "oneOnClassLevelGain",
          "optionIds": [
            "srd:option:invocation-agonizing-blast",
            "srd:option:invocation-armor-of-shadows",
            "srd:option:invocation-ascendant-step",
            "srd:option:invocation-devils-sight",
            "srd:option:invocation-devouring-blade",
            "srd:option:invocation-eldritch-mind",
            "srd:option:invocation-eldritch-smite",
            "srd:option:invocation-eldritch-spear",
            "srd:option:invocation-fiendish-vigor",
            "srd:option:invocation-gaze-of-two-minds",
            "srd:option:invocation-gift-of-the-depths",
            "srd:option:invocation-gift-of-the-protectors",
            "srd:option:invocation-investment-of-the-chain-master",
            "srd:option:invocation-lessons-of-the-first-ones",
            "srd:option:invocation-lifedrinker",
            "srd:option:invocation-mask-of-many-faces",
            "srd:option:invocation-master-of-myriad-forms",
            "srd:option:invocation-misty-visions",
            "srd:option:invocation-one-with-shadows",
            "srd:option:invocation-otherworldly-leap",
            "srd:option:invocation-pact-of-the-blade",
            "srd:option:invocation-pact-of-the-chain",
            "srd:option:invocation-pact-of-the-tome",
            "srd:option:invocation-repelling-blast",
            "srd:option:invocation-thirsting-blade",
            "srd:option:invocation-visions-of-distant-realms",
            "srd:option:invocation-whispers-of-the-grave",
            "srd:option:invocation-witch-sight"
          ]
        },
        {
          "id": "srd:choice:warlock-18-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 14,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 4,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 14
    },
    {
      "level": 19,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:warlock-19-epic-boon",
          "name": "Epic Boon",
          "description": "You gain an Epic Boon feat (see “Feats”) or another feat of your choice for which you qualify. Boon of Fate is recommended."
        }
      ],
      "columns": {
        "eldritchInvocations": 10,
        "cantrips": 4,
        "preparedSpells": 15,
        "pactMagic": {
          "slots": 4,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-19-feat",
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
          "id": "srd:choice:warlock-19-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 4,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 15
    },
    {
      "level": 20,
      "proficiencyBonus": 6,
      "features": [
        {
          "id": "srd:feature:warlock-20-eldritch-master",
          "name": "Eldritch Master",
          "description": "When you use your Magical Cunning feature, you regain all your expended Pact Magic spell slots."
        }
      ],
      "columns": {
        "eldritchInvocations": 10,
        "cantrips": 4,
        "preparedSpells": 15,
        "pactMagic": {
          "slots": 4,
          "slotLevel": 5
        }
      },
      "choices": [
        {
          "id": "srd:choice:warlock-20-prepared-spells",
          "label": "Prepared Spells",
          "kind": "spell",
          "count": 15,
          "spellListId": "srd:spell-list:warlock",
          "spellLevelMinimum": 1,
          "spellLevelMaximum": 5,
          "duplicatePolicy": "exclude",
          "selectionMode": "total",
          "optionIds": [
            "srd:spell:bane",
            "srd:spell:banishment",
            "srd:spell:blight",
            "srd:spell:charm-monster",
            "srd:spell:charm-person",
            "srd:spell:comprehend-languages",
            "srd:spell:contact-other-plane",
            "srd:spell:counterspell",
            "srd:spell:darkness",
            "srd:spell:detect-magic",
            "srd:spell:dimension-door",
            "srd:spell:dispel-magic",
            "srd:spell:dream",
            "srd:spell:enthrall",
            "srd:spell:expeditious-retreat",
            "srd:spell:fear",
            "srd:spell:fly",
            "srd:spell:gaseous-form",
            "srd:spell:hallucinatory-terrain",
            "srd:spell:hellish-rebuke",
            "srd:spell:hex",
            "srd:spell:hideous-laughter",
            "srd:spell:hold-monster",
            "srd:spell:hold-person",
            "srd:spell:hypnotic-pattern",
            "srd:spell:illusory-script",
            "srd:spell:invisibility",
            "srd:spell:magic-circle",
            "srd:spell:major-image",
            "srd:spell:mind-spike",
            "srd:spell:mirror-image",
            "srd:spell:mislead",
            "srd:spell:misty-step",
            "srd:spell:planar-binding",
            "srd:spell:protection-from-evil-and-good",
            "srd:spell:ray-of-enfeeblement",
            "srd:spell:remove-curse",
            "srd:spell:scrying",
            "srd:spell:speak-with-animals",
            "srd:spell:spider-climb",
            "srd:spell:suggestion",
            "srd:spell:teleportation-circle",
            "srd:spell:tongues",
            "srd:spell:unseen-servant",
            "srd:spell:vampiric-touch"
          ]
        }
      ],
      "pactMagic": {
        "slots": 4,
        "slotLevel": 5
      },
      "cantrips": 4,
      "preparedSpells": 15
    }
  ]
};
