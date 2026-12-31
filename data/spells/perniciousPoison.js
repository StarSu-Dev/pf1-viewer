// Гибельный Яд (Pernicious Poison) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 2,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы ослабляете защиту цели от яда. Цель получает штраф -4 к испытанию против яда, а яд, влияющий на цель продолжается еще на 2 единицы частоты (например, яд черной гадюки длится 8 раундов вместо 6, а мышьяк длится 6 минут вместо 4). Попытки вылечить цель с помощью умения или магии получают штраф -4.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Pernicious Poison",
  "nameRu": "Гибельный Яд",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель получает штраф -4 против яда.",
  "slug": "perniciousPoison",
  "spellResistance": 1,
  "subSchool": "яд",
  "target": "существо (которого коснулись)"
});
