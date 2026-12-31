// Каменный кулак (Stone Fist) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 1,
      "name": "Алхимик"
    },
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
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 1,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (обломок гранита)",
  "description": "Это заклинание превращает ваши руки в живой камень. Пока это заклинание действует, ваши невооруженные удары не провоцируют внеочередные атаки и наносят 1d6 пунктов смертельного дробящего урона (1d4, если вы небольшой). Кроме того, ваши безоружные удары игнорируют твердость любого объекта с твердостью менее 8.\nПревращение камня в плоть сразу рассеивает каменный кулак. Если вы стали целью превращения камня в грязь, это заклинание немедленно заканчивается, и вы получаете 4d6 пунктов урона.",
  "duration": "1 минута/уровень (П)",
  "kind": "spell",
  "nameEn": "Stone Fist",
  "nameRu": "Каменный кулак",
  "range": "на себя",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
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
  "shortDescription": "Ваши безоружные удары наносят смертельный урон.",
  "slug": "stoneFist",
  "spellResistance": 3,
  "subSchool": "земля",
  "target": "вы сами"
});
