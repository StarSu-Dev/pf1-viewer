// Ледяное прикосновение (Chill Touch) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Ваша рука начинает мерцать синим светом, опасным для живых существ. Любое ваше прикосновение наносит 1d6 урона негативной энергией, а также 1 пункт урона Силе, если только существо успешно не пройдет испытание Стойкости. Вы можете использовать такую атаку касанием в ближнем бою максимум один раз за У3. Если вы прикасаетесь к нежити, то она не получает урона, но должна немедленно пройти испытание Воли и в случае провала обратиться в бегство, словно в панике, на 1d4 раунда + 1 раунд за единицу вашего УЗ.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Chill Touch",
  "nameRu": "Ледяное прикосновение",
  "range": "касание",
  "savingThrow": "Стойкости ослабляет или Воли отменяет; см. текст",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Одно касание/УЗ наносит 1d6 урона и, возможно, 1 пункт урона Силе.",
  "slug": "chillTouch",
  "spellResistance": 1,
  "target": "одно или несколько существ (максимум одно прикосновение/1 УЗ)"
});
