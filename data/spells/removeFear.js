// Умиротворение (Remove Fear) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 1,
      "name": "Медиум"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы делаете существо храбрее, давая ему бонус +4 (боевой дух) к испытаниям против ужаса на 10 минут. Если в этот момент существо уже в ужасе, ужас подавляется на время действия заклинания.\nУмиротворение нейтрализует и рассеивает устрашение.",
  "duration": "10 минут; см. текст",
  "kind": "spell",
  "nameEn": "Remove Fear",
  "nameRu": "Умиротворение",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Избавляет от страха или дает бонус +4 к испытаниям против ужаса одному существу + одно существо/4 УЗ.",
  "slug": "removeFear",
  "spellResistance": 2,
  "target": "одно существо + 1 существо за 4 УЗ, все в пределах 30 футов друг от друга"
});
