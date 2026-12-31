// Силовая сфера (Resilient Sphere) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф (хрустальный шарик)",
  "description": "Сияющий шар силы окружает существо, если оно в него помещается. Сфера удерживает его внутри до конца действия заклинания; она работает как силовая стена, но на нее действует рассеивание магии. Существо в сфере может дышать обычным образом. Существо, находящееся внутри сферы, как впрочем и те, кто снаружи, не может физически сдвинуть сферу с места.",
  "duration": "1 мин./1 УЗ (П)",
  "effect": "сфера диаметром 1 фут/1 УЗ с существом в центре",
  "kind": "spell",
  "nameEn": "Resilient Sphere",
  "nameRu": "Силовая сфера",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Реакции отменяет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Создает сферу, которая защищает того, кто находится внутри, но не позволяет передвигаться.",
  "slug": "resilientSphere",
  "spellResistance": 1,
  "subSchool": "сила"
});
