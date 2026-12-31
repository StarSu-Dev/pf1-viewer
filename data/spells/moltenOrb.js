// Расплавленная сфера (Molten Orb) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы создаете раскаленный шар размером с кулак из расплавленного металла, который сразу же бросаете как жидкостное оружие. Прямое попадание наносит 2d6 пунктов огненного урона. Каждое существо в пределах 5 футов от места попадания шара получает 1d6 пунктов огненного урона от всплеска (Реакция 1/2 урона). Каждое из этих существ получает дополнительно 1d6 пунктов урона от огня в свой ход в течение следующих 1d3 раундов, если оно не охлаждается (водой, снегом или любым эффектом, наносящим 5 или более пунктов урона от холода).",
  "duration": "мгновенное",
  "effect": "дальняя атака",
  "kind": "spell",
  "nameEn": "Molten Orb",
  "nameRu": "Расплавленная сфера",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Жидкостное оружие из расплавленного металла наносит 2d6 урона огнем плюс постоянный урон.",
  "slug": "moltenOrb",
  "spellResistance": 1,
  "subSchool": "земля,огонь"
});
