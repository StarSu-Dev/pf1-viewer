// Слово силы: шок (Power Word Stun) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 8,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 8,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 8,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 8,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 8,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Вы произносите слово силы, которое мгновенно ввергает в шок одно существо по вашему выбору, даже если оно не может вас слышать. Длительность заклинания зависит от текущих П3 жертвы. Если у нее 151 ПЗ или более, то заклинание на нее не действует.\n{{TABLE:0}}",
  "duration": "см. текст",
  "kind": "spell",
  "nameEn": "Power Word Stun",
  "nameRu": "Слово силы: шок",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Повергает в шок существо со 150 П3 или менее.",
  "slug": "powerWordStun",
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
          "4d4 раунда"
        ],
        [
          "51-100",
          "2d4 раунда"
        ],
        [
          "101-150",
          "1d4 раунда"
        ]
      ]
    }
  ],
  "target": "одно существо со 150 ПЗ или меньше"
});
