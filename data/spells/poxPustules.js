// Сыпь оспы (Pox Pustules) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    }
  ],
  "components": "С, Ж, Р (листья ядовитого растения)",
  "description": "Вы заражаете существо болезненной, зудящей сыпью. Цель заболевает и получает штраф -4 к Ловкости (этот штраф не может снизить Ловкость ниже 0). Цель может потратить действие перемещения, яростно царапая сыпь, чтобы снять болезненное состояние (но не штраф к Ловкости) до начала своего следующего хода.",
  "duration": "1 мин./уровень",
  "kind": "spell",
  "nameEn": "Pox Pustules",
  "nameRu": "Сыпь оспы",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Субъект болен и получает -4 к Ловкости.",
  "slug": "poxPustules",
  "spellResistance": 1,
  "target": "одно существо"
});
