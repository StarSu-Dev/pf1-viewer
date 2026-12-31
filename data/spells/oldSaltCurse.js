// Проклятие Старой соли (Old Salt's Curse) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "mesmerist",
      "level": 4,
      "name": "Гипнотизёр"
    },
    {
      "alias": "druid",
      "level": 5,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    }
  ],
  "components": "С, Ж, Р (фляжка с морской водой)",
  "description": "Вы накладываете на цель проклятие бурлящего моря, вызывая у нее постоянную дезориентацию. Каждый раз, когда цель находится на воде или в воде на расстоянии более мили от берега, она также ошеломлена морской болезнью. Это проклятие нельзя развеять, но [[/spell/removeCurse|снятие проклятия]] или [[/spell/breakEnchantment|разрушение чар]] может отменить его.",
  "duration": "постоянное",
  "kind": "spell",
  "nameEn": "Old Salt's Curse",
  "nameRu": "Проклятие Старой соли",
  "races": [
    {
      "alias": "human",
      "name": "Человек"
    }
  ],
  "range": "касание",
  "savingThrow": "Воли отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель дезориентирована или, если в дали от суши, ошеломлена.",
  "slug": "oldSaltCurse",
  "spellResistance": 1,
  "subSchool": "проклятье",
  "target": "одно существо"
});
