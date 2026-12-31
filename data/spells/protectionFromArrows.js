// Защита от стрел (Protection from Arrows) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "unchainedSummoner",
      "level": 2,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 2,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф (кусок черепашьего панциря)",
  "description": "Это заклинание защищает от дистанционного оружия, давая существу против него СУ 10/магия. Это заклинание не дает способности наносить урон существам с аналогичным СУ. Предотвратив 10 урона за УЗ (максимум 100 урона), это заклинание прекращает работать.",
  "duration": "1 час/1 УЗ или пока не будет исчерпано",
  "kind": "spell",
  "nameEn": "Protection from Arrows",
  "nameRu": "Защита от стрел",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "schools": [
    {
      "alias": "wuXingWood",
      "name": "Школа дерева",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дает СУ 10/магия от дистанционных атак.",
  "slug": "protectionFromArrows",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
