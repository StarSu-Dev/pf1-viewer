// Слово силы: слепота (Power Word Blind) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 6,
      "name": "Гипнотизёр"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 7,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Вы произносите слово, от которого существо слепнет, даже если оно не может вас слышать. Длительность заклинания зависит от текущих ПЗ жертвы; если у жертвы 201 ПЗ или более, заклинание на нее не действует.\n{{TABLE:0}}",
  "duration": "см. текст",
  "kind": "spell",
  "nameEn": "Power Word Blind",
  "nameRu": "Слово силы: слепота",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Ослепляет существо с 200 ПЗ или менее.",
  "slug": "powerWordBlind",
  "spellResistance": 1,
  "subSchool": "принуждение,разум",
  "tables": [
    {
      "headers": [
        "ПЗ",
        "Длительность"
      ],
      "rows": [
        [
          "50 или меньше",
          "Постоянное"
        ],
        [
          "51-100",
          "1d4+1 минут"
        ],
        [
          "101-200",
          "1d4+1 раундов"
        ]
      ]
    }
  ],
  "target": "одно существо с 200 ПЗ или меньше"
});
