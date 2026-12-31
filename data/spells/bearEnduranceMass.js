// Медвежья стойкость, массовая (Bear's Endurance, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 6,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "magus",
      "level": 6,
      "name": "Колдун"
    },
    {
      "alias": "unchainedSummoner",
      "level": 6,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 6,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 4,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 6,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 6,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р/СФ (несколько волосков или щепотка помета медведя)",
  "description": "Это заклинание временно придает нескольким существам живучести и стойкости, добавляя +4 (усиление) к его Выносливосги. Это по обычным правилам увеличивает их ПЗ, шансы пройти испытания Стойкости, проверки Выносливости и т. д. Полученные таким образом ПЗ не считаются временными: они не теряются раньше других и исчезают, когда Выносливость существа возвращается к исходному значению.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Bear's Endurance, Mass",
  "nameRu": "Медвежья стойкость, массовая",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "+4 Вын на 1 мин./УЗ на 1 цель/УЗ.",
  "slug": "bearEnduranceMass",
  "spellResistance": 1,
  "target": "одно существо/1 УЗ; все в пределах 30 футов друг от друга"
});
