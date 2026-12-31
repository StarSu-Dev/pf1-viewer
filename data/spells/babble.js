// Лепет (Babble) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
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
      "level": 2,
      "name": "Гипнотизёр"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание заставляет цель разразиться странным неконтролируемым лепетом. Цель также тошнит. Если цель преуспевает в своем испытании, эффекты заканчиваются. В противном случае существо продолжает лепетать и его тошнит в течение всего времени. Существа в пределах 30 футов от субъекта, которые могут слышать лепет цели, должны преуспеть в испытании Воли или стать завороженными, пока продолжается лепет. Как только завораживание существа закончится, оно не сможет снова заворожиться тем же лепетом.\nСущества с показателем [[/ability/intelligence|Интеллекта]] 2 или ниже не подвержены этому заклинанию.",
  "duration": "1 раунд/уровень",
  "kind": "spell",
  "nameEn": "Babble",
  "nameRu": "Лепет",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Цель тошнит, а находящиеся поблизости существа заворожены.",
  "slug": "babble",
  "spellResistance": 1,
  "subSchool": "принуждение,разум",
  "target": "одно существо; см. текст"
});
