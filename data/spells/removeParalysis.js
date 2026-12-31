// Снятие паралича (Remove Paralysis) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 2,
      "name": "Паладин"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы можете освободить одно или нескольких существ от эффектов временного паралича и схожей магии, включая ту, что делает персонажа ошеломленным. Если заклинание применяется к одному существу, паралич снимается. Если к двум, то каждое получает возможность повторно пройти испытание с бонусом +4 (сопротивляемость). Если к трем или четырем существам, то каждое получает шанс повторно пройти испытание с бонусом +2 (сопротивляемость). Это заклинание не восстанавливает пункты характеристик (потерянные постоянно или в качестве временного урона), связанные с парализующими эффектами.",
  "duration": "мгновенно",
  "kind": "spell",
  "nameEn": "Remove Paralysis",
  "nameRu": "Снятие паралича",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Избавляет одно или несколько существ от паралича или замедления.",
  "slug": "removeParalysis",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "до четырех существ, все в пределах 30 футов друг от друга"
});
