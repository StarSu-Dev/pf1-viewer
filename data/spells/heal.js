// Излечение (Heal) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 5,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 6,
      "name": "Алхимик"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 7,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 6,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 6,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "investigator",
      "level": 6,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 6,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 7,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Излечение позволяет вам направить позитивную энергию на существо и исцелить его от болезней и ран. Это заклинание избавляет существо от всех перечисленных далее состояний: безумие, болезни, глухота, дезориентация, замешательство, бессилие, ослепление, отравление, растерянность, слабоумие, ступор, тошнота, урон характеристикам, утомление и шок. Оно также восстанавливает 10 П3 за единицу УЗ до максимума в 150 на 15 уровне. Излечение не убирает отрицательные уровни и не восстанавливает потерянные единицы характеристик. Против нежити излечение работает как повреждение.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Heal",
  "nameRu": "Излечение",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 10 ПЗ/УЗ, лечит от недугов.",
  "slug": "heal",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "существо (которого коснулись)"
});
