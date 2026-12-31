// Бушующий щебень (Raging Rubble) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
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
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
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
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы оживляете область из щебня, гравия или других мелких камней, создавая опасную катящуюся область из мусора. Оживленный рой камней занимает пространство 10 футов и действует как рой, повреждая (1d6 ПЗ) и вызывая [[/bestiary/appendix/universalMonsterRules?scroll=distraction|тошнотворность]] (СЛ 12) у всего, что находится внутри него. В качестве сопутствующего действия вы можете переместить обломки на расстояние до 10 футов. Если обломки атакованы, считайте их средним [[/bestiary/beast/animatedObject|живым предметом]] с шаблоном [[/bestiary/appendix/simpleTemplates?menu=young|молодого]] существа и подтипом роя.",
  "duration": "концентрация + 2 раунда",
  "effect": "один рой камней",
  "kind": "spell",
  "nameEn": "Raging Rubble",
  "nameRu": "Бушующий щебень",
  "races": [
    {
      "alias": "oread",
      "name": "Ореад"
    }
  ],
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Рой щебня атакует и отвлекает.",
  "slug": "ragingRubble",
  "spellResistance": 1,
  "subSchool": "земля"
});
