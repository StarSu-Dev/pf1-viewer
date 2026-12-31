// Нанесение легких ранений (Inflict Light Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой существа, вы направляете на него негативную энергию, нанося 1d8 урона + 1 за единицу УЗ (максимум +5). Поскольку нежити негативная энергия придает силу, это заклинание исцеляет нежить от соответствующего количества урона, вместо того чтобы причинять вред.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Light Wounds",
  "nameRu": "Нанесение легких ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Атака касанием в ближнем бою, урон 1d8 + 1/У3 (макс. +5).",
  "slug": "inflictLightWounds",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
