// Защита от чар (Protection from Spells) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 8,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 8,
      "name": "Волшебник"
    },
    {
      "alias": "summoner",
      "level": 6,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 8,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 8,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (алмаз стоимостью 500 зм), Ф (один алмаз стоимостью 1 000 зм на каждую цель; цель должна носить алмаз при себе, пока заклинание действует. Если его лишиться, защита прекратит работать)",
  "description": "Существо получает +8 (сопротивляемость) к испытаниям против заклинаний и псевдозаклинаний (но не сверхъестественных или экстраординарных способностей).",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Protection from Spells",
  "nameRu": "Защита от чар",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Дает бонус +8 к испытаниям.",
  "slug": "protectionFromSpells",
  "spellResistance": 2,
  "target": "одно существо, которого коснулись/4 УЗ"
});
