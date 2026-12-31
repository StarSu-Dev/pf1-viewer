// Вытягивание жизни (Energy Drain) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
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
    },
    {
      "alias": "shaman",
      "level": 9,
      "name": "Шаман"
    }
  ],
  "description": "Это заклинание работает так же, как истощение, но его цель получает 2d4 временных отрицательных уровня. Через 24 часа после этого оно должно пройти испытание Стойкости (СЛ соответствует СЛ испытания вытягивания жизни) для каждого из этих отрицательных уровней. При успехе этот отрицательный уровень пропадает, при провале - становится постоянным.\nНежить, в которую попадает луч этого заклинания, получает 2d4x5 временных ПЗ на 1 час.",
  "kind": "spell",
  "nameEn": "Energy Drain",
  "nameRu": "Вытягивание жизни",
  "savingThrow": "Стойкости ослабляет; см. текст для истощения",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Жертва получает 2d4 отрицательных уровня.",
  "slug": "energyDrain",
  "spellResistance": 3
});
