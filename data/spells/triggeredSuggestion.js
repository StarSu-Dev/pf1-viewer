// Активируемое внушение (Triggered Suggestion) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Р (язык змеи и соты)",
  "description": "Это заклинание действует как [[/spell/suggestion|внушение]], за исключением того, что вы можете использовать его только с указанием условия, которое запускает особое действие, и цель не помнит, что вы совершили ему внушение. Например, вы можете использовать активируемое внушение на дворцовом стражнике, чтобы заставить его атаковать короля в следующий раз, когда он и король останутся одни, и стражник не вспомнит о внушении сделать это, пока не сработает условие.",
  "duration": "1 день/УЗ или пока не будет исполнено",
  "kind": "spell",
  "nameEn": "Triggered Suggestion",
  "nameRu": "Активируемое внушение",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Заставляет жертву выполнить отданный ей приказ при наступлении условий и цель не помнит внушения.",
  "slug": "triggeredSuggestion",
  "spellResistance": 1,
  "subSchool": "принуждение,язык,разум",
  "target": "одно живое существо"
});
