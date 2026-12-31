// Щит От Пуль (Bullet Shield) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (пуля)",
  "description": "Защищенное существо получает +4 бонус отражения к КБ против огнестрельного оружия и дальних атак, с дополнительным +1 к бонусу за каждые пять уровней заклинателя, которые у вас есть (максимум +8 на 20-м уровне). Хотя заклинание называется щит от пуль, оно также обеспечивает защиту от атак из огнестрельного оружия с качеством оружия - рассеивающееся.",
  "duration": "10 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Bullet Shield",
  "nameRu": "Щит От Пуль",
  "range": "касание",
  "savingThrow": "Воля отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Вы получаете +4 Бонус отражения к КБ против огнестрельных атак.",
  "slug": "bulletShield",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
