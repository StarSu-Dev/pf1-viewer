// Деревянная Фаланга (Wooden Phalanx) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 9,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 9,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 9,
      "name": "Жрец"
    },
    {
      "alias": "oracle",
      "level": 9,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 9,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы создаете 1d4 + 2 [[/bestiary/beast/woodGolem|деревянных голема]] с [[/bestiary/appendix/simpleTemplates|усиленным шаблоном]]. Големы охотно помогают вам в бою, выступают в конкретной миссии или служат в качестве Телохранителей. Вы можете задействовать только одно заклинание деревянной фаланги в одновременно.\nЕсли вы разыграли это заклинание, пока еще действует другое, предыдущее заклинание отменяется.",
  "duration": "1 час/1 УЗ (П)",
  "effect": "три или более деревянных големов, на расстоянии более 30 футов (см. текст)",
  "kind": "spell",
  "nameEn": "Wooden Phalanx",
  "nameRu": "Деревянная Фаланга",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Создает 1d4 + 2 временных деревянных големов, чтобы сражаться за вас.",
  "slug": "woodenPhalanx",
  "spellResistance": 0,
  "subSchool": "созидание"
});
