// Украсть силу (Steal Power) — spells
addEntry("spells", {
  "book": "Mythic Adventures",
  "bookAbbreviation": "MA",
  "bookAlias": "mythicAdventures",
  "bookOrder": 100,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 4,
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
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы истощаете силу мифического существа, используя ее, чтобы восстановить свою собственную. Цель теряет 1d4 использования мифической силы. Если у вас есть способность расходовать мифическую силу, вы восстанавливаете одно использование за каждое использование, которое потеряла цель.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Steal Power",
  "nameRu": "Украсть силу",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Восстановите свою мифическую силу за счет другого существа.",
  "slug": "stealPower",
  "spellResistance": 1,
  "target": "одно мифическое существо"
});
