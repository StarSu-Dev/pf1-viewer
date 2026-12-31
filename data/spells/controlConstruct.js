// Контроль Конструкции (Control Construct) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "occultist",
      "level": 6,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы вырываете контроль над конструкциями у его хозяина. Пока вы концентрируетесь, вы можете контролировать конструкции, как будто вы были их хозяином. Вы должны делать проверку [[/skill/spellcraft|Колдовства]] каждый раунд, чтобы сохранить контроль. СЛ проверки [[/skill/spellcraft|Колдовства]] равно (10 + КЗ конструкции). Если создатель или мастер конструкций присутствует и пытается контролировать конструкции, вы оба должны делать противоположные проверки [[/skill/spellcraft|Колдовства]] в каждом раунде, чтобы контролировать конструкции.",
  "duration": "концентрация",
  "kind": "spell",
  "nameEn": "Control Construct",
  "nameRu": "Контроль Конструкции",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет (см. текст)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Взять под контроль конструкции.",
  "slug": "controlConstruct",
  "spellResistance": 0,
  "target": "одна конструкция"
});
