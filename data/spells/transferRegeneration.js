// Передача регенерации (Transfer Regeneration) — spells
addEntry("spells", {
  "book": "Monster Codex",
  "bookAbbreviation": "MC",
  "bookAlias": "monsterCodex",
  "bookOrder": 100,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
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
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы наделяете цель своими способностями к регенерации. Ваша регенерация перестает действовать на время действия заклинания, и цель получает вашу регенерацию. Например, если у вас регенерация 5 (кислота или огонь), ваша цель получает регенерацию 5 (кислота или огонь). Эта регенерация перекрывается (не суммируется) с любой регенерацией, уже имеющейся у существа, включая другие применения этого заклинания. Это заклинание не действует, если у вас нет способности к регенерации или ваша регенерация не работает, когда вы накладываете заклинание.",
  "duration": "1 минута",
  "kind": "spell",
  "nameEn": "Transfer Regeneration",
  "nameRu": "Передача регенерации",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Вы наделяете цель своими способностями к регенерации.",
  "slug": "transferRegeneration",
  "spellResistance": 0,
  "target": "1 существо-доброволец"
});
