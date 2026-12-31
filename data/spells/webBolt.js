// Удар паутины (Web Bolt) — spells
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
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы запускаете шар из паутины в цель, которая должна пройти испытание, иначе на нее действует заклинание [[/spell/web|паутина]], занимающее только пространство существа. Если существо проходит испытание или вырывается из паутины, оставшиеся паутины растворяются, и квадрат не считается труднопроходимой местностью. Заклинание не действует, если цель не находится на твердой поверхности, которая может поддерживать паутину, или не прилегает к ней.",
  "duration": "1 мин./1 УЗ",
  "effect": "капля паутины размером с кулак",
  "kind": "spell",
  "nameEn": "Web Bolt",
  "nameRu": "Удар паутины",
  "races": [
    {
      "alias": "drow",
      "name": "Дроу"
    }
  ],
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Реакции отменяет; см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Шар из паутины мешает двигаться существу.",
  "slug": "webBolt",
  "spellResistance": 0,
  "subSchool": "созидание"
});
