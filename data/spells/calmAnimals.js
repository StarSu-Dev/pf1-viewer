// Усмирение животных (Calm Animals) — spells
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
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "С помощью этого заклинания вы успокаиваете животных, делая их смирными.\nЭто работает только с обычными животными с Интеллектом 1 или 2. Они все должны принадлежать к одному виду и находиться в пределах 30 футов друг от друга. Вы можете повлиять максимум на 2d4 КЗ + свой УЗ.\nУсмиренные животные остаются на месте, не атакуют и не убегают, но они не беспомощны и могут нормально защищаться от нападения. Любая угроза с вашей стороны прекращает действие заклинания.",
  "duration": "1 мин./1 У3",
  "kind": "spell",
  "nameEn": "Calm Animals",
  "nameRu": "Усмирение животных",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Успокаивает (2d4 + УЗ) КЗ животных.",
  "slug": "calmAnimals",
  "spellResistance": 1,
  "subSchool": "принуждение,разум",
  "target": "животные, все в пределах 30 футов друг от друга"
});
