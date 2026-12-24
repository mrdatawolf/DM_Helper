module.exports = [
  {
    "id": "srd:weapon:club",
    "name": "Club",
    "description": "Club",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-club",
        "kind": "mastery",
        "targetId": "srd:weapon:club",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d4",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Light"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 1,
      "currency": "SP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:dagger",
    "name": "Dagger",
    "description": "Dagger",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-dagger",
        "kind": "mastery",
        "targetId": "srd:weapon:dagger",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d4",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Finesse"
      },
      {
        "name": "Light"
      },
      {
        "name": "Thrown",
        "range": {
          "normal": 20,
          "long": 60,
          "unit": "ft"
        }
      }
    ],
    "masteryPropertyId": "srd:mastery-property:nick",
    "cost": {
      "amount": 2,
      "currency": "GP"
    },
    "weight": {
      "amount": 1.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:greatclub",
    "name": "Greatclub",
    "description": "Greatclub",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-greatclub",
        "kind": "mastery",
        "targetId": "srd:weapon:greatclub",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:push",
    "cost": {
      "amount": 2,
      "currency": "SP"
    },
    "weight": {
      "amount": 10.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:handaxe",
    "name": "Handaxe",
    "description": "Handaxe",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-handaxe",
        "kind": "mastery",
        "targetId": "srd:weapon:handaxe",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Light"
      },
      {
        "name": "Thrown",
        "range": {
          "normal": 20,
          "long": 60,
          "unit": "ft"
        }
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 5,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:javelin",
    "name": "Javelin",
    "description": "Javelin",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-javelin",
        "kind": "mastery",
        "targetId": "srd:weapon:javelin",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Thrown",
        "range": {
          "normal": 30,
          "long": 120,
          "unit": "ft"
        }
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 5,
      "currency": "SP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:light-hammer",
    "name": "Light Hammer",
    "description": "Light Hammer",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-light-hammer",
        "kind": "mastery",
        "targetId": "srd:weapon:light-hammer",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d4",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Light"
      },
      {
        "name": "Thrown",
        "range": {
          "normal": 20,
          "long": 60,
          "unit": "ft"
        }
      }
    ],
    "masteryPropertyId": "srd:mastery-property:nick",
    "cost": {
      "amount": 2,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:mace",
    "name": "Mace",
    "description": "Mace",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-mace",
        "kind": "mastery",
        "targetId": "srd:weapon:mace",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Bludgeoning",
    "properties": [],
    "masteryPropertyId": "srd:mastery-property:sap",
    "cost": {
      "amount": 5,
      "currency": "GP"
    },
    "weight": {
      "amount": 4.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:quarterstaff",
    "name": "Quarterstaff",
    "description": "Quarterstaff",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-quarterstaff",
        "kind": "mastery",
        "targetId": "srd:weapon:quarterstaff",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Versatile",
        "damage": "1d8"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:topple",
    "cost": {
      "amount": 2,
      "currency": "SP"
    },
    "weight": {
      "amount": 4.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:sickle",
    "name": "Sickle",
    "description": "Sickle",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-sickle",
        "kind": "mastery",
        "targetId": "srd:weapon:sickle",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d4",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Light"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:nick",
    "cost": {
      "amount": 1,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:spear",
    "name": "Spear",
    "description": "Spear",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-spear",
        "kind": "mastery",
        "targetId": "srd:weapon:spear",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Thrown",
        "range": {
          "normal": 20,
          "long": 60,
          "unit": "ft"
        }
      },
      {
        "name": "Versatile",
        "damage": "1d8"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:sap",
    "cost": {
      "amount": 1,
      "currency": "GP"
    },
    "weight": {
      "amount": 3.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:dart",
    "name": "Dart",
    "description": "Dart",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-dart",
        "kind": "mastery",
        "targetId": "srd:weapon:dart",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Ranged",
    "damage": "1d4",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Finesse"
      },
      {
        "name": "Thrown",
        "range": {
          "normal": 20,
          "long": 60,
          "unit": "ft"
        }
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 5,
      "currency": "CP"
    },
    "weight": {
      "amount": 0.25,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:light-crossbow",
    "name": "Light Crossbow",
    "description": "Light Crossbow",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-light-crossbow",
        "kind": "mastery",
        "targetId": "srd:weapon:light-crossbow",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Ranged",
    "damage": "1d8",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 80,
          "long": 320,
          "unit": "ft"
        },
        "ammunition": "Bolt"
      },
      {
        "name": "Loading"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 25,
      "currency": "GP"
    },
    "weight": {
      "amount": 5.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:shortbow",
    "name": "Shortbow",
    "description": "Shortbow",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-shortbow",
        "kind": "mastery",
        "targetId": "srd:weapon:shortbow",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Ranged",
    "damage": "1d6",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 80,
          "long": 320,
          "unit": "ft"
        },
        "ammunition": "Arrow"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 25,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:sling",
    "name": "Sling",
    "description": "Sling",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-sling",
        "kind": "mastery",
        "targetId": "srd:weapon:sling",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Simple",
    "weaponType": "Ranged",
    "damage": "1d4",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 30,
          "long": 120,
          "unit": "ft"
        },
        "ammunition": "Bullet"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 1,
      "currency": "SP"
    },
    "weight": {
      "amount": 0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:battleaxe",
    "name": "Battleaxe",
    "description": "Battleaxe",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-battleaxe",
        "kind": "mastery",
        "targetId": "srd:weapon:battleaxe",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Versatile",
        "damage": "1d10"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:topple",
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 4.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:flail",
    "name": "Flail",
    "description": "Flail",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-flail",
        "kind": "mastery",
        "targetId": "srd:weapon:flail",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Bludgeoning",
    "properties": [],
    "masteryPropertyId": "srd:mastery-property:sap",
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:glaive",
    "name": "Glaive",
    "description": "Glaive",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-glaive",
        "kind": "mastery",
        "targetId": "srd:weapon:glaive",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d10",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Reach"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:graze",
    "cost": {
      "amount": 20,
      "currency": "GP"
    },
    "weight": {
      "amount": 6.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:greataxe",
    "name": "Greataxe",
    "description": "Greataxe",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-greataxe",
        "kind": "mastery",
        "targetId": "srd:weapon:greataxe",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d12",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:cleave",
    "cost": {
      "amount": 30,
      "currency": "GP"
    },
    "weight": {
      "amount": 7.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:greatsword",
    "name": "Greatsword",
    "description": "Greatsword",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-greatsword",
        "kind": "mastery",
        "targetId": "srd:weapon:greatsword",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "2d6",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:graze",
    "cost": {
      "amount": 50,
      "currency": "GP"
    },
    "weight": {
      "amount": 6.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:halberd",
    "name": "Halberd",
    "description": "Halberd",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-halberd",
        "kind": "mastery",
        "targetId": "srd:weapon:halberd",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d10",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Reach"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:cleave",
    "cost": {
      "amount": 20,
      "currency": "GP"
    },
    "weight": {
      "amount": 6.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:lance",
    "name": "Lance",
    "description": "Lance",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-lance",
        "kind": "mastery",
        "targetId": "srd:weapon:lance",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d10",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Reach"
      },
      {
        "name": "Two-Handed",
        "unlessMounted": true
      }
    ],
    "masteryPropertyId": "srd:mastery-property:topple",
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 6.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:longsword",
    "name": "Longsword",
    "description": "Longsword",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-longsword",
        "kind": "mastery",
        "targetId": "srd:weapon:longsword",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Versatile",
        "damage": "1d10"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:sap",
    "cost": {
      "amount": 15,
      "currency": "GP"
    },
    "weight": {
      "amount": 3.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:maul",
    "name": "Maul",
    "description": "Maul",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-maul",
        "kind": "mastery",
        "targetId": "srd:weapon:maul",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "2d6",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:topple",
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 10.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:morningstar",
    "name": "Morningstar",
    "description": "Morningstar",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-morningstar",
        "kind": "mastery",
        "targetId": "srd:weapon:morningstar",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Piercing",
    "properties": [],
    "masteryPropertyId": "srd:mastery-property:sap",
    "cost": {
      "amount": 15,
      "currency": "GP"
    },
    "weight": {
      "amount": 4.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:pike",
    "name": "Pike",
    "description": "Pike",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-pike",
        "kind": "mastery",
        "targetId": "srd:weapon:pike",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d10",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Heavy"
      },
      {
        "name": "Reach"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:push",
    "cost": {
      "amount": 5,
      "currency": "GP"
    },
    "weight": {
      "amount": 18.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:rapier",
    "name": "Rapier",
    "description": "Rapier",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-rapier",
        "kind": "mastery",
        "targetId": "srd:weapon:rapier",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Finesse"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 25,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:scimitar",
    "name": "Scimitar",
    "description": "Scimitar",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-scimitar",
        "kind": "mastery",
        "targetId": "srd:weapon:scimitar",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Finesse"
      },
      {
        "name": "Light"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:nick",
    "cost": {
      "amount": 25,
      "currency": "GP"
    },
    "weight": {
      "amount": 3.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:shortsword",
    "name": "Shortsword",
    "description": "Shortsword",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-shortsword",
        "kind": "mastery",
        "targetId": "srd:weapon:shortsword",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d6",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Finesse"
      },
      {
        "name": "Light"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:trident",
    "name": "Trident",
    "description": "Trident",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-trident",
        "kind": "mastery",
        "targetId": "srd:weapon:trident",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Thrown",
        "range": {
          "normal": 20,
          "long": 60,
          "unit": "ft"
        }
      },
      {
        "name": "Versatile",
        "damage": "1d10"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:topple",
    "cost": {
      "amount": 5,
      "currency": "GP"
    },
    "weight": {
      "amount": 4.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:warhammer",
    "name": "Warhammer",
    "description": "Warhammer",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-warhammer",
        "kind": "mastery",
        "targetId": "srd:weapon:warhammer",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Bludgeoning",
    "properties": [
      {
        "name": "Versatile",
        "damage": "1d10"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:push",
    "cost": {
      "amount": 15,
      "currency": "GP"
    },
    "weight": {
      "amount": 5.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:war-pick",
    "name": "War Pick",
    "description": "War Pick",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-war-pick",
        "kind": "mastery",
        "targetId": "srd:weapon:war-pick",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d8",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Versatile",
        "damage": "1d10"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:sap",
    "cost": {
      "amount": 5,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:whip",
    "name": "Whip",
    "description": "Whip",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-whip",
        "kind": "mastery",
        "targetId": "srd:weapon:whip",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Melee",
    "damage": "1d4",
    "damageType": "Slashing",
    "properties": [
      {
        "name": "Finesse"
      },
      {
        "name": "Reach"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 2,
      "currency": "GP"
    },
    "weight": {
      "amount": 3.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:blowgun",
    "name": "Blowgun",
    "description": "Blowgun",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-blowgun",
        "kind": "mastery",
        "targetId": "srd:weapon:blowgun",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Ranged",
    "damage": "1",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 25,
          "long": 100,
          "unit": "ft"
        },
        "ammunition": "Needle"
      },
      {
        "name": "Loading"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 1.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:hand-crossbow",
    "name": "Hand Crossbow",
    "description": "Hand Crossbow",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-hand-crossbow",
        "kind": "mastery",
        "targetId": "srd:weapon:hand-crossbow",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Ranged",
    "damage": "1d6",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 30,
          "long": 120,
          "unit": "ft"
        },
        "ammunition": "Bolt"
      },
      {
        "name": "Light"
      },
      {
        "name": "Loading"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 75,
      "currency": "GP"
    },
    "weight": {
      "amount": 3.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:heavy-crossbow",
    "name": "Heavy Crossbow",
    "description": "Heavy Crossbow",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-heavy-crossbow",
        "kind": "mastery",
        "targetId": "srd:weapon:heavy-crossbow",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Ranged",
    "damage": "1d10",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 100,
          "long": 400,
          "unit": "ft"
        },
        "ammunition": "Bolt"
      },
      {
        "name": "Heavy"
      },
      {
        "name": "Loading"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:push",
    "cost": {
      "amount": 50,
      "currency": "GP"
    },
    "weight": {
      "amount": 18.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:longbow",
    "name": "Longbow",
    "description": "Longbow",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-longbow",
        "kind": "mastery",
        "targetId": "srd:weapon:longbow",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Ranged",
    "damage": "1d8",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 150,
          "long": 600,
          "unit": "ft"
        },
        "ammunition": "Arrow"
      },
      {
        "name": "Heavy"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 50,
      "currency": "GP"
    },
    "weight": {
      "amount": 2.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:musket",
    "name": "Musket",
    "description": "Musket",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-musket",
        "kind": "mastery",
        "targetId": "srd:weapon:musket",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Ranged",
    "damage": "1d12",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 40,
          "long": 120,
          "unit": "ft"
        },
        "ammunition": "Bullet"
      },
      {
        "name": "Loading"
      },
      {
        "name": "Two-Handed"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:slow",
    "cost": {
      "amount": 500,
      "currency": "GP"
    },
    "weight": {
      "amount": 10.0,
      "unit": "lb"
    }
  },
  {
    "id": "srd:weapon:pistol",
    "name": "Pistol",
    "description": "Pistol",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Weapons (p. 91)",
      "page": 91
    },
    "grants": [
      {
        "id": "srd:grant:weapon-mastery-pistol",
        "kind": "mastery",
        "targetId": "srd:weapon:pistol",
        "value": true
      }
    ],
    "choices": [],
    "kind": "weapon",
    "category": "Martial",
    "weaponType": "Ranged",
    "damage": "1d10",
    "damageType": "Piercing",
    "properties": [
      {
        "name": "Ammunition",
        "range": {
          "normal": 30,
          "long": 90,
          "unit": "ft"
        },
        "ammunition": "Bullet"
      },
      {
        "name": "Loading"
      }
    ],
    "masteryPropertyId": "srd:mastery-property:vex",
    "cost": {
      "amount": 250,
      "currency": "GP"
    },
    "weight": {
      "amount": 3.0,
      "unit": "lb"
    }
  }
];
