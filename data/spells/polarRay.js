// Морозный луч (Polar Ray) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 8,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 8,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 8,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Ф (белый керамический конус или призма)",
  "description": "С вашей руки срывается бело-голубой ледяной луч. Вам нужно попасть в цель дистанционной атакой касанием; луч наносит 1d6 урона от холода за единицу УЗ (максимум 25d6) и вызывает постоянную потерю 1d4 пунктов Ловкости.",
  "duration": "мгновенное",
  "effect": "луч",
  "kind": "spell",
  "nameEn": "Polar Ray",
  "nameRu": "Морозный луч",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "water",
      "name": "Школа воды",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingWater",
      "name": "Школа воды",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дистанционная атака касанием, наносит 1d6/У3 урона от холода и обеспечивает потерю 1d4 пунктов Ловкости.",
  "slug": "polarRay",
  "spellResistance": 1,
  "subSchool": "холод"
});
