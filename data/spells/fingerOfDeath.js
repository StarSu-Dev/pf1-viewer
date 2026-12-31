// Палец смерти (Finger of Death) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 8,
      "name": "Друид"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 7,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание мгновенно наносит 10 урона за единицу вашего УЗ. Если жертва успешно проходит испытание Стойкости, то вместо этого получает только 3d6 урона +1 за единицу УЗ. Это означает, что жертва может умереть от полученных ранений, даже если пройдет испытание.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Finger of Death",
  "nameRu": "Палец смерти",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости ослабляет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит 10 урона/У3.",
  "slug": "fingerOfDeath",
  "spellResistance": 1,
  "subSchool": "смерть",
  "target": "существо"
});
