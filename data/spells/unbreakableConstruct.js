// Неломаемая Конструкция (Unbreakable Construct) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (растолченный адамантин стоимостью 100 зм)",
  "description": "Это заклинание увеличивает СУ/адамантин цели на 5 или ее твердость на 5. Если цель не имеет СУ/адамантин или твердости, это заклинание не действует.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Unbreakable Construct",
  "nameRu": "Неломаемая Конструкция",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Увеличить жесткость конструкции или СУ.",
  "slug": "unbreakableConstruct",
  "spellResistance": 0,
  "target": "одна конструкция"
});
