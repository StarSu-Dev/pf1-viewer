// Волшебный клык (Magic Fang) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "unchainedSummoner",
      "level": 1,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 1,
      "name": "Призыватель"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Волшебный клык дает бонус +1 (усиление) к атакам и урону от безоружного удара или одного естественного оружия существа - его пасти, когтей и т. д. Заклинание не меняет тип урона от безоружного удара с несмертельного на смертельный.\nВолшебный клык можно сделать постоянным при помощи заклинания постоянство.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Magic Fang",
  "nameRu": "Волшебный клык",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "+1 к атакам и урону для одного естественного оружия.",
  "slug": "magicFang",
  "spellResistance": 2,
  "target": "одно живое существо (которого коснулись)"
});
