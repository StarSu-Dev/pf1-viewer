// Проклятие Магического Отрицания (Curse Of Magic Negation) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 раунд",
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
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (порошковый свинец и платина стоимостью 250 зм)",
  "description": "Вы нарушаете способность существа использовать магические энергии. За время действия заклинания оно получает отрицательную порчу. Проверка рассеивания, чтобы удалить порчу, получает штраф -5 из-за вмешательства этого заклинания с магическими энергиями.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Curse Of Magic Negation",
  "nameRu": "Проклятие Магического Отрицания",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Цель получает отрицательную порчу.",
  "slug": "curseOfMagicNegation",
  "spellResistance": 0,
  "subSchool": "проклятие",
  "target": "одно существо"
});
