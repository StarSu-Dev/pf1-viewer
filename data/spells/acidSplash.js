// Всплеск кислоты (Acid Splash) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 0,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 0,
      "name": "Волшебник"
    },
    {
      "alias": "inquisitor",
      "level": 0,
      "name": "Инквизитор"
    },
    {
      "alias": "magus",
      "level": 0,
      "name": "Колдун"
    },
    {
      "alias": "unchainedSummoner",
      "level": 0,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "omdura",
      "level": 0,
      "name": "Омдура"
    },
    {
      "alias": "summoner",
      "level": 0,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 0,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы кидаете маленький шарик кислоты, совершая дистанционную атаку касанием. При попадании шарик наносит 1d3 урона кислотой. Эта кислота исчезает бесследно через 1 раунд.",
  "duration": "мгновенно",
  "effect": "один кислотный шарик",
  "kind": "spell",
  "nameEn": "Acid Splash",
  "nameRu": "Всплеск кислоты",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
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
  "shortDescription": "Создает шарик, наносящий 1d3 урона кислотой.",
  "slug": "acidSplash",
  "spellResistance": 0,
  "subSchool": "созидание,кислота"
});
