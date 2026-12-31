// Ледяная буря (Ice Storm) — spells
addEntry("spells", {
  "area": "цилиндр радиусом 20 футов, высотой 40 футов",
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
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 4,
      "name": "Друид"
    },
    {
      "alias": "magus",
      "level": 4,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р/СФ (пыль и вода)",
  "description": "В области действия этого заклинания выпадает магический град, нанося всем попавшим под него 3d6 дробящего урона и 2d6 урона от холода. Урон наносится только один раз, в момент сотворения заклинания. В течение всего оставшегося времени заклинания в области его действия идет снег с дождем; существа в ней получают штраф -4 к проверкам Внимания, а вся область считается участком пересеченной местности. Когда заклинание прекращает действовать, снег и град пропадают без следа (нанесенный урон не исчезает).",
  "duration": "1 раунд/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Ice Storm",
  "nameRu": "Ледяная буря",
  "range": "дальняя (400 футов + 40 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "water",
      "name": "Школа воды",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingWater",
      "name": "Школа воды",
      "type": "У-син"
    }
  ],
  "shortDescription": "Вызывает град, наносящий 5d6 урона всем существам в цилиндре диаметром 40 футов.",
  "slug": "iceStorm",
  "spellResistance": 1,
  "subSchool": "холод"
});
