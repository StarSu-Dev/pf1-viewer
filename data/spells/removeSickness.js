// Удалить Болезнь (Remove Sickness) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж",
  "description": "Вы подавляете чувство болезни и тошноты у цели, давая ей +4 бонус боевого духа на спасброски против болезней, тошноты и эффектов дезориентации. Если субъект уже находится под воздействием одного из этих эффектов при получении заклинания, этот эффект подавляется на время действия заклинания.",
  "duration": "10 минут/1 УЗ; см. текст",
  "kind": "spell",
  "nameEn": "Remove Sickness",
  "nameRu": "Удалить Болезнь",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкость отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Подавить болезнь, тошноту и состояние дезориентации.",
  "slug": "removeSickness",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "одно существо"
});
