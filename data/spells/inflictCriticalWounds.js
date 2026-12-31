// Нанесение критических ранений (Inflict Critical Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 4,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой существа, вы направляете на него негативную энергию, нанося 4d8 урона + 1 за единицу УЗ (максимум +20). Поскольку нежити негативная энергия придает силу, это заклинание исцеляет нежить от соответствующего количества урона, вместо того чтобы причинять вред.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Critical Wounds",
  "nameRu": "Нанесение критических ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Атака касанием в ближнем бою, урон 4d8 + 1/У3 (макс. +20).",
  "slug": "inflictCriticalWounds",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
