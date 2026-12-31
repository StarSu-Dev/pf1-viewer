// Обессиливающий луч (Ray of Exhaustion) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "magus",
      "level": 3,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (капля пота)",
  "description": "С вашего пальца срывается черный луч; вам надо попасть им в цель, совершив дистанционную атаку касанием. Цель становится обессиленной на время действия заклинания; при успешном испытании Стойкости она становится просто утомленной. Если она уже была утомленной, то она оказывается обессиленной. На уже обессиленных существ это заклинание не действует. В отличие от обычного утомления или бессилия, этот эффект проходит, когда заклинание прекращает действовать.",
  "duration": "1 мин/1 УЗ",
  "effect": "луч",
  "kind": "spell",
  "nameEn": "Ray of Exhaustion",
  "nameRu": "Обессиливающий луч",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости ослабляет; см. текст",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Испускает луч, обессиливающий того, в кого попадет.",
  "slug": "exhaustionRay",
  "spellResistance": 1
});
