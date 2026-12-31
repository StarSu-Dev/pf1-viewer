// Нанесение тяжелых ранений (Inflict Serious Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 4,
      "name": "Антипаладин"
    },
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой существа, вы направляете на него негативную энергию, нанося 3d8 урона + 1 за единицу УЗ (максимум +15). Поскольку нежити негативная энергия придает силу, это заклинание исцеляет нежить от соответствующего количества урона, вместо того чтобы причинять вред.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Serious Wounds",
  "nameRu": "Нанесение тяжелых ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Атака касанием в ближнем бою, урон 3d8 + 1/У3 (макс. +15).",
  "slug": "inflictSeriousWounds",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
