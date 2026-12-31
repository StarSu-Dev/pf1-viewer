// Преображение камня (Stone Shape) — spells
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
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р/СФ (мягкая глина)",
  "description": "Это заклинание позволяет вам изменять форму камня, которого вы коснулись. Таким образом можно создавать примитивные шкатулки, двери и иные предметы, но не что-то тонкое и ювелирное. Если предмет - механизм с подвижными частями, то в 30% случаев он не работает совсем.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Stone Shape",
  "nameRu": "Преображение камня",
  "range": "касание",
  "savingThrow": "нет",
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
  "shortDescription": "Меняет форму камня.",
  "slug": "stoneShape",
  "spellResistance": 0,
  "subSchool": "земля",
  "target": "камень или каменный предмет, которого коснулись, до 10 куб. футов +1 куб. фут/1 УЗ"
});
