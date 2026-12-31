// Освящение воды (Bless Water) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 минута",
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
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж, Р (5 фунтов серебряного порошка стоимостью 25 эм)",
  "description": "Это заклинание наполняет склянку (1 пинту) позитивной энергией, делая содержащуюся в ней обычную воду святой.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Bless Water",
  "nameRu": "Освящение воды",
  "range": "касание",
  "savingThrow": "Воли отменяет (предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Создает святую воду.",
  "slug": "blessWater",
  "spellResistance": 1,
  "subSchool": "добро",
  "target": "склянка с водой (которой коснулись)"
});
