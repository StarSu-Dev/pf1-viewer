// Невидимость для животных (Hide from Animals) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "Ж, СФ",
  "description": "Животные не могут обнаружить существ, защищенных этим заклинанием. Экстраординарные и сверхьестественные чувства, включая слепое чутье, слепозрение, нюх и виброчувствительность, также не помогают: животные ведут себя так, словно заколдованных существ просто нет. Если одно из этих существ прикасается к животному или нападает на кого угодно, в том числе с помощью чар, заклинание прекращает действовать для всех заколдованных.",
  "duration": "10 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Hide from Animals",
  "nameRu": "Невидимость для животных",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Делает одно существо/УЗ невидимым для животных.",
  "slug": "hideFromAnimals",
  "spellResistance": 1,
  "target": "одно существо (которого коснулись)/1 УЗ"
});
