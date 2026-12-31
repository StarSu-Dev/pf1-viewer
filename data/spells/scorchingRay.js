// Опаляющий луч (Scorching Ray) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 2,
      "name": "Адепт"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы поражаете врагов огненными лучами, выпуская один луч и еще по одному за каждые 4 УЗ выше 3 (до максимума в 3 луча на 11 уровне). Лучи выпускаются одновременно; для каждого луча вам нужно совершить дистанционную атаку касанием; при успехе он наносит 4d6 урона огнем. Эти лучи можно выпустить в одну цель или в разные, но они все должны находиться не далее чем в 30 футах друг от друга.",
  "duration": "мгновенное",
  "effect": "один или несколько лучей",
  "kind": "spell",
  "nameEn": "Scorching Ray",
  "nameRu": "Опаляющий луч",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дистанционная атака касанием, наносящая 4d6 урона огнем; + 1 луч/4 УЗ выше 3 (макс. 3).",
  "slug": "scorchingRay",
  "spellResistance": 1,
  "subSchool": "огонь"
});
