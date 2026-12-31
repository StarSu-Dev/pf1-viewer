// Щит веры (Shield of Faith) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    }
  ],
  "components": "С, Ж, Р (пергамент со священным текстом)",
  "description": "Это заклинание создает вокруг цели мерцающее магическое поле, отражающее атаки. Оно дает бонус +2 (отражение) к КБ и еще +1 за каждые 6 УЗ (максимум +5 на 18 уровне).",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Shield of Faith",
  "nameRu": "Щит веры",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "+2 (отражение) или больше к КБ.",
  "slug": "shieldOfFaith",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
