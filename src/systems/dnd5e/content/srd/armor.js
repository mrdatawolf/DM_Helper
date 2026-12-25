// SRD 5.2.1 Armor table (p. 92). dexCap: null = the full DEX modifier,
// 2 = at most +2 (Medium), 0 = no DEX, bonus or penalty (Heavy).
module.exports = [
  {
    "id": "srd:armor:padded-armor",
    "name": "Padded Armor",
    "description": "Padded Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Light",
    "baseAc": 11,
    "dexCap": null,
    "strengthRequirement": null,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 5,
      "currency": "GP"
    },
    "weight": {
      "amount": 8,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:leather-armor",
    "name": "Leather Armor",
    "description": "Leather Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Light",
    "baseAc": 11,
    "dexCap": null,
    "strengthRequirement": null,
    "stealthDisadvantage": false,
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 10,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:studded-leather-armor",
    "name": "Studded Leather Armor",
    "description": "Studded Leather Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Light",
    "baseAc": 12,
    "dexCap": null,
    "strengthRequirement": null,
    "stealthDisadvantage": false,
    "cost": {
      "amount": 45,
      "currency": "GP"
    },
    "weight": {
      "amount": 13,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:hide-armor",
    "name": "Hide Armor",
    "description": "Hide Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Medium",
    "baseAc": 12,
    "dexCap": 2,
    "strengthRequirement": null,
    "stealthDisadvantage": false,
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 12,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:chain-shirt",
    "name": "Chain Shirt",
    "description": "Chain Shirt",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Medium",
    "baseAc": 13,
    "dexCap": 2,
    "strengthRequirement": null,
    "stealthDisadvantage": false,
    "cost": {
      "amount": 50,
      "currency": "GP"
    },
    "weight": {
      "amount": 20,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:scale-mail",
    "name": "Scale Mail",
    "description": "Scale Mail",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Medium",
    "baseAc": 14,
    "dexCap": 2,
    "strengthRequirement": null,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 50,
      "currency": "GP"
    },
    "weight": {
      "amount": 45,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:breastplate",
    "name": "Breastplate",
    "description": "Breastplate",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Medium",
    "baseAc": 14,
    "dexCap": 2,
    "strengthRequirement": null,
    "stealthDisadvantage": false,
    "cost": {
      "amount": 400,
      "currency": "GP"
    },
    "weight": {
      "amount": 20,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:half-plate-armor",
    "name": "Half Plate Armor",
    "description": "Half Plate Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Medium",
    "baseAc": 15,
    "dexCap": 2,
    "strengthRequirement": null,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 750,
      "currency": "GP"
    },
    "weight": {
      "amount": 40,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:ring-mail",
    "name": "Ring Mail",
    "description": "Ring Mail",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Heavy",
    "baseAc": 14,
    "dexCap": 0,
    "strengthRequirement": null,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 30,
      "currency": "GP"
    },
    "weight": {
      "amount": 40,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:chain-mail",
    "name": "Chain Mail",
    "description": "Chain Mail",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Heavy",
    "baseAc": 16,
    "dexCap": 0,
    "strengthRequirement": 13,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 75,
      "currency": "GP"
    },
    "weight": {
      "amount": 55,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:splint-armor",
    "name": "Splint Armor",
    "description": "Splint Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Heavy",
    "baseAc": 17,
    "dexCap": 0,
    "strengthRequirement": 15,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 200,
      "currency": "GP"
    },
    "weight": {
      "amount": 60,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:plate-armor",
    "name": "Plate Armor",
    "description": "Plate Armor",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Heavy",
    "baseAc": 18,
    "dexCap": 0,
    "strengthRequirement": 15,
    "stealthDisadvantage": true,
    "cost": {
      "amount": 1500,
      "currency": "GP"
    },
    "weight": {
      "amount": 65,
      "unit": "lb"
    }
  },
  {
    "id": "srd:armor:shield",
    "name": "Shield",
    "description": "Shield",
    "source": {
      "kind": "srd",
      "label": "SRD 5.2.1",
      "reference": "Armor (p. 92)",
      "page": 92
    },
    "grants": [],
    "choices": [],
    "kind": "armor",
    "category": "Shield",
    "acBonus": 2,
    "strengthRequirement": null,
    "stealthDisadvantage": false,
    "cost": {
      "amount": 10,
      "currency": "GP"
    },
    "weight": {
      "amount": 6,
      "unit": "lb"
    }
  }
];
