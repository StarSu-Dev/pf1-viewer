// Проклятие Ремесленника (Crafter's Curse) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (сломанный инструмент)",
  "description": "Цель Проклятия Ремесленника получает штраф -5 за все проверки навыка [[/skill/craft|Ремесла]], пока длится заклинание.",
  "duration": "1 день/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Crafter's Curse",
  "nameRu": "Проклятие Ремесленника",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Субъект получает -5 на проверку навыка Ремесла.",
  "slug": "crafterCurse",
  "spellResistance": 1,
  "target": "одно существо"
});
