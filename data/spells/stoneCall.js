// Каменный Зов (Stone Call) — spells
addEntry("spells", {
  "area": "цилиндр (радиус 40 футов, высота 20 футов)",
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "druid",
      "level": 2,
      "name": "Друид"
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
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Дождь из грязи, гравия и мелкой гальки заполняет область, нанося 2d6 пунктов дробящего урона каждому существу в этой области. Этот урон происходит только один раз, когда заклинание прочитано.\nВ течение оставшейся продолжительности заклинания этот мусор покрывает землю, делая всю область труднопроходимой. В конце периода камни исчезают, не оставляя после себя никаких последствий (кроме нанесенного урона).",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Stone Call",
  "nameRu": "Каменный Зов",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "schools": [
    {
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    }
  ],
  "shortDescription": "2d6 урона всем существам в области.",
  "slug": "stoneCall",
  "spellResistance": 0,
  "subSchool": "созидание,земля"
});
