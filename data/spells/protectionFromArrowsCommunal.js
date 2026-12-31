// Защита От Стрел, Общая (Protection From Arrows, Communal) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "unchainedSummoner",
      "level": 3,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 3,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф (кусок черепашьего панциря)",
  "description": "Это заклинание защищает от дистанционного оружия, давая существу против него СУ 10/магия. Это заклинание не дает способности наносить урон существам с аналогичным СУ.\nВы делите длительность с интервалом в 1 час между существами, которых коснулись. Как только заклинание поглощает 10 пунктов урона за уровень заклинателя (максимум 100 очков) для существа, эффекты заклинания заканчиваются для этого существа.",
  "duration": "1 час/1 УЗ или пока не будет исчерпано",
  "kind": "spell",
  "nameEn": "Protection From Arrows, Communal",
  "nameRu": "Защита От Стрел, Общая",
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
  "shortDescription": "Дает СУ 10/магия от дистанционных атак существам, которых коснулись.",
  "slug": "protectionFromArrowsCommunal",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
