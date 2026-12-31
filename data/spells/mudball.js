// Грязевой шар (Mudball) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Когда вы накладываете это заклинание, вы вызываете один шар липкой грязи и запускаете его в лицо врагу как дальнюю атаку касанием. Если шар попадает, цель ослепляется. Каждый раунд в начале своего хода существо, ослепленное этим заклинанием, может пройти испытание Реакции, чтобы стряхнуть грязь, заканчивая эффект. Грязевой шар также может быть стёрт затронутым им существом или существом, стоящим рядом с существом, на которое он действует, как стандартное действие.",
  "duration": "мгновенное",
  "effect": "одна капля липкой грязи размером с кулак",
  "kind": "spell",
  "nameEn": "Mudball",
  "nameRu": "Грязевой шар",
  "races": [
    {
      "alias": "goblin",
      "name": "Гоблин"
    }
  ],
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Реакции отменяет; см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Ослепляет существо грязевым шаром.",
  "slug": "mudball",
  "spellResistance": 0,
  "subSchool": "созидание,земля"
});
