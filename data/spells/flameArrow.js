// Огненные стрелы (Flame Arrow) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 3,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (капля масла и маленький кусочек кремня)",
  "description": "Это заклинание позволяет сделать некоторое количество снарядов, например стрел, арбалетных болтов, сюрикенов или камней для пращи, огненными. Каждая такая стрела или камень наносит дополнительно 1d6 урона огнем любой цели, в которую попадает. Огненный снаряд легко поджигает горючие материалы и предметы, но не существ.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Flame Arrow",
  "nameRu": "Огненные стрелы",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дает стрелам +1d6 урона огнем.",
  "slug": "flameArrow",
  "spellResistance": 0,
  "subSchool": "огонь",
  "target": "пятьдесят единиц боеприпасов, кучно собранных на момент сотворения заклинания"
});
