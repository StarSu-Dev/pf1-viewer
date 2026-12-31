// Кислотный туман (Acid Fog) — spells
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
      "alias": "unchainedSummoner",
      "level": 6,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (толченые бобы и копыто животного)",
  "description": "Кислотный туман создает облако испарений, очень похожее на эффект заклинания плотный туман. Этот туман не только мешает видеть и замедляет движение всех существ, находящихся в его пределах, но еще разъедает их плоть. Каждый раз в начале вашего хода, начиная с раунда сотворения заклинания, этот туман наносит 2d6 урона кислотой всем существам и предметам, оказавшимся в его пределах в этот момент.",
  "duration": "1 раунд/1 УЗ",
  "effect": "облако тумана радиусом 20 футов и высотой 20 футов",
  "kind": "spell",
  "nameEn": "Acid Fog",
  "nameRu": "Кислотный туман",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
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
  "shortDescription": "Насылает туман, наносящий урон кислотой.",
  "slug": "acidFog",
  "spellResistance": 0,
  "subSchool": "созидание,кислота"
});
