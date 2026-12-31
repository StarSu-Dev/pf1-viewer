// Каменная Кожа, Общая (Stoneskin, Communal) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 5,
      "name": "Алхимик"
    },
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
      "alias": "druid",
      "level": 6,
      "name": "Друид"
    },
    {
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
    },
    {
      "alias": "unchainedSummoner",
      "level": 5,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 5,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 6,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 4,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 5,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (гранитная и алмазная пыль стоимостью 250 зм за каждое существо)",
  "description": "Существо получает защиту от ударов, порезов и уколов. У него появляется СУ 10/адамантин: оно игнорирует первые 10 пунктов урона от любой физической атаки, если только она не произведена адамантиновым оружием. Вы делите продолжительность в 10-минутных интервалах между существами, которых коснулись. Как только заклинание предотвратило 10 пунктов урона за уровень заклинателя (максимум 150 очков) для существа, эффекты заклинания заканчиваются для этого существа.",
  "duration": "10 мин./1 УЗ или пока не будет исчерпано",
  "kind": "spell",
  "nameEn": "Stoneskin, Communal",
  "nameRu": "Каменная Кожа, Общая",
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
  "shortDescription": "Дает СУ 10/адамантин существам, которых коснулись.",
  "slug": "stoneskinCommunal",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
