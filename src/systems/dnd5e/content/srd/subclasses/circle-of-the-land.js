module.exports = {
  "id": "srd:subclass:circle-of-the-land",
  "classId": "srd:class:druid",
  "name": "Circle of the Land",
  "description": "The Circle of the Land comprises mystics and sages who safeguard ancient knowledge and rites. These Druids meet within sacred circles of trees or standing stones to whisper primal secrets in Druidic. The circle’s wisest members preside as the chief priests of their communities.",
  "source": {
    "kind": "srd",
    "label": "SRD 5.2.1",
    "reference": "p. 46"
  },
  "progression": [
    {
      "level": 3,
      "features": [
        {
          "id": "srd:feature:circle-of-the-land-3-circle-of-the-land-spells",
          "name": "Circle of the Land Spells",
          "description": "Whenever you finish a Long Rest, choose one type of land: arid, polar, temperate, or tropical. Consult the table below that corresponds to the chosen type; you have the spells listed for your Druid level and lower prepared."
        },
        {
          "id": "srd:feature:circle-of-the-land-3-lands-aid",
          "name": "Land’s Aid",
          "description": "As a Magic action, you can expend a use of your Wild Shape and choose a point within 60 feet of yourself. Vitality-giving flowers and life-draining thorns appear for a moment in a 10-foot-radius Sphere centered on that point. Each creature of your choice in the Sphere must make a Constitution saving throw against your spell save DC, taking 2d6 Necrotic damage on a failed save or half as much damage on a successful one. One creature of your choice in that area regains 2d6 Hit Points. The damage and healing increase by 1d6 when you reach Druid levels 10 (3d6) and 14 (4d6)."
        }
      ],
      "choices": [
        {
          "id": "srd:choice:circle-of-the-land-3-land",
          "label": "Circle of the Land Spells",
          "kind": "feature",
          "count": 1,
          "replacement": "longRest",
          "optionIds": [
            "srd:option:circle-of-the-land-arid",
            "srd:option:circle-of-the-land-polar",
            "srd:option:circle-of-the-land-temperate",
            "srd:option:circle-of-the-land-tropical"
          ]
        }
      ]
    },
    {
      "level": 6,
      "features": [
        {
          "id": "srd:feature:circle-of-the-land-6-natural-recovery",
          "name": "Natural Recovery",
          "description": "You can cast one of the level 1+ spells that you have prepared from your Circle Spells feature without expending a spell slot, and you must finish a Long Rest before you do so again. In addition, when you finish a Short Rest, you can choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your Druid level (round up), and none of them can be level 6+. For example, if you’re a level 6 Druid, you can recover up to three levels’ worth of spell slots. You can recover a level 3 spell slot, a level 2 and a level 1 spell slot, or three level 1 spell slots. Once you recover spell slots with this feature, you can’t do so again until you finish a Long Rest."
        }
      ]
    },
    {
      "level": 10,
      "features": [
        {
          "id": "srd:feature:circle-of-the-land-10-natures-ward",
          "name": "Nature’s Ward",
          "description": "You are immune to the Poisoned condition, and you have Resistance to a damage type associated with your current land choice in the Circle Spells feature, as shown in the Nature’s Ward table."
        }
      ]
    },
    {
      "level": 14,
      "features": [
        {
          "id": "srd:feature:circle-of-the-land-14-natures-sanctuary",
          "name": "Nature’s Sanctuary",
          "description": "As a Magic action, you can expend a use of your Wild Shape and cause spectral trees and vines to appear in a 15-foot Cube on the ground within 120 feet of yourself. They last there for 1 minute or until you have the Incapacitated condition or die. You and your allies have Half Cover while in that area, and your allies gain the current Resistance of your Nature’s Ward while there. As a Bonus Action, you can move the Cube up to 60 feet to ground within 120 feet of yourself."
        }
      ]
    }
  ]
};
