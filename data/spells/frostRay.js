// Ледяной луч (Ray of Frost) — spells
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
      "alias": "magus",
      "level": 0,
      "name": "Колдун"
    },
    {
      "alias": "sorcerer",
      "level": 0,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "С вашего пальца срывается ледяной луч; вам надо попасть им в цель, совершив дистанционную атаку касанием. При попадании луч наносит 1d3 урона холодом.",
  "duration": "мгновенное",
  "effect": "луч",
  "kind": "spell",
  "nameEn": "Ray of Frost",
  "nameRu": "Ледяной луч",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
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
  "shortDescription": "Испускает луч, наносящий 1d3 урона холодом.",
  "slug": "frostRay",
  "spellResistance": 1,
  "subSchool": "холод"
});
