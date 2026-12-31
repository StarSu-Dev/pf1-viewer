// Нанесение критических ранений, массовое (Inflict Critical Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 9,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 8,
      "name": "Жрец"
    },
    {
      "alias": "oracle",
      "level": 8,
      "name": "Оракул"
    },
    {
      "alias": "shaman",
      "level": 8,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы мгновенно наполняете область действия негативной энергией, нанося 4d8 урона + 1 за единицу УЗ (максимум +40) всем живым существам. Как и другие заклинания нанесения ранений, это заклинание исцеляет нежить вместо причинения ей урона. Жрец, умеющий спонтанно применять заклинания нанесения ранений, может также спонтанно применять все массовые нанесения ранений.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Inflict Critical Wounds, Mass",
  "nameRu": "Нанесение критических ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит 4d8 + 1/УЗ урона одному существу/УЗ.",
  "slug": "inflictCriticalWoundsMass",
  "spellResistance": 1,
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга (облако)"
});
