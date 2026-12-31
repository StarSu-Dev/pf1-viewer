// Удержание нежити (Halt Undead) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (щепотка серы и толченый чеснок)",
  "description": "Это заклинание заставляет замереть до трех представителей нежити. Неразумная нежить не имеет шанса пройти испытание, разумная - имеет.\nПроваливших испытание заклинание удерживает в течение времени действия, оказывая такой же эффект, как паралич (гуманоид) на живых существ.\nЭффект сразу прерывается, если замершую нежить атакуют или она получает какой-либо урон.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Halt Undead",
  "nameRu": "Удержание нежити",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Воли отменяет (см. текст)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Обездвиживает нежить на 1 раунд/УЗ.",
  "slug": "haltUndead",
  "spellResistance": 1,
  "target": "до трех представителей нежити; все в пределах 30 футов друг от друга"
});
