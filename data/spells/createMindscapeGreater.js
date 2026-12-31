// Создание пространства разума, высшее (Create Mindscape, Greater) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 раунд",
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
      "alias": "mesmerist",
      "level": 6,
      "name": "Гипнотизёр"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 6,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/createMindscape|создание пространства разума]], за исключением того, что оно может воздействовать на большее количество существ, длится дольше и вы можете выбрать магический штрих пространства разума. Вы также можете управлять количеством правдоподобных существ одновременно, равным вашему уровню заклинателя.\nВеликое создание пространства разума может быть сделано постоянным с помощью заклинания [[/spell/permanency|постоянство]] заклинателем 15-го уровня или выше за 17 500 зм. Вы и другие существа, знающие о постоянном пространстве разума, можете приходить и уходить, используя заклинание [[/spell/mindscapeDoor|дверь разума]].",
  "duration": "1 день/УЗ",
  "kind": "spell",
  "nameEn": "Create Mindscape, Greater",
  "nameRu": "Создание пространства разума, высшее",
  "range": "дальняя (400 футов + 40 футов/1 УЗ)",
  "savingThrow": "Воли разоблачает; см. текст",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Как создание пространства разума, но действует на большее количество существ, имеет большую продолжительность и позволяет изменять магию.",
  "slug": "createMindscapeGreater",
  "spellResistance": 1,
  "subSchool": "фантазм,разум",
  "target": "одно существо/УЗ"
});
