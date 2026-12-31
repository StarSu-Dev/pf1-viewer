// Нанесение серьезных ранений (Inflict Moderate Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 3,
      "name": "Антипаладин"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой существа, вы направляете на него негативную энергию, нанося 2d8 урона + 1 за единицу УЗ (максимум +10). Поскольку нежити негативная энергия придает силу, это заклинание исцеляет нежить от соответствующего количества урона, вместо того чтобы причинять вред.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Moderate Wounds",
  "nameRu": "Нанесение серьезных ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Атака касанием в ближнем бою, урон 2d8 +1/У3 (макс. +10).",
  "slug": "inflictModerateWounds",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
