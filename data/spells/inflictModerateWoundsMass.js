// Нанесение серьезных ранений, массовое (Inflict Moderate Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 6,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 6,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "shaman",
      "level": 6,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы мгновенно наполняете область действия негативной энергией, нанося 2d8 урона + 1 за единицу УЗ (максимум +30) всем живым существам. Как и другие заклинания нанесения ранений, это заклинание исцеляет нежить вместо причинения ей урона. Жрец, умеющий спонтанно применять заклинания нанесения ранений, может также спонтанно применять все массовые нанесения ранений.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Moderate Wounds, Mass",
  "nameRu": "Нанесение серьезных ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит 2d8 + 1/УЗ урона одному существу/УЗ.",
  "slug": "inflictModerateWoundsMass",
  "spellResistance": 1,
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга (облако)"
});
