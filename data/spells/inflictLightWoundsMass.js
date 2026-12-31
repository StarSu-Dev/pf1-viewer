// Нанесение легких ранений, массовое (Inflict Light Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 6,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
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
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы мгновенно наполняете область действия негативной энергией, нанося 1d8 урона + 1 за единицу УЗ (максимум +25) всем живым существам. Как и другие заклинания нанесения ранений, это заклинание исцеляет нежить вместо причинения ей урона. Жрец, умеющий спонтанно применять заклинания нанесения ранений, может также спонтанно применять все массовые нанесения ранений.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Light Wounds, Mass",
  "nameRu": "Нанесение легких ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит 1d8 + 1/У3 урона одному существу/УЗ.",
  "slug": "inflictLightWoundsMass",
  "spellResistance": 1,
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга (облако)"
});
