// Превращение плоти в камень (Flesh to Stone) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 6,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 6,
      "name": "Колдун"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 6,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р (известь, вода и земля)",
  "description": "Существо вместе со всеми своими вещами превращается в неподвижную и неживую статую. Если статую повредить, то такие же повреждения будут у существа, если оно когда-либо вернется к своему изначальному состоянию. В каменном виде оно не считается мертвым, но и не определяется как живое, если смотреть на него с помощью заклинаний вроде зрения некроманта. Это заклинание действует только на существ, состоящих из плоти.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Flesh to Stone",
  "nameRu": "Превращение плоти в камень",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    }
  ],
  "shortDescription": "Превращает цель в статую.",
  "slug": "fleshToStone",
  "spellResistance": 1,
  "target": "одно существо"
});
