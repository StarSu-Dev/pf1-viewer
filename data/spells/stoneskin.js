// Каменная кожа (Stoneskin) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 4,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 4,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 5,
      "name": "Друид"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "magus",
      "level": 4,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "unchainedSummoner",
      "level": 4,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "summoner",
      "level": 3,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (гранит, алмазная пыль стоимостью 250 зм)",
  "description": "Существо получает защиту от ударов, порезов и уколов. У него появляется СУ 10/адамантин: оно игнорирует первые 10 пунктов урона от любой физической атаки, если только она не произведена адамантиновым оружием. Заклинание прекращает действовать, когда суммарно ограждает существо от 10 пунктов урона за УЗ (максимум 150 урона).",
  "duration": "10 мин./1 УЗ или пока не будет исчерпано",
  "kind": "spell",
  "nameEn": "Stoneskin",
  "nameRu": "Каменная кожа",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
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
    },
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дает СУ 10/адамантин.",
  "slug": "stoneskin",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
