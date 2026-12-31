// Ментальный блок (Mental Block) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Вы блокируете доступ к процедурной памяти цели, не позволяя ей использовать свой опыт и знания. Цель теряет все ранги навыков, известные заклинания, подготовленные заклинания и активированные черты, а также свои экстраординарные и сверхъестественные способности и псевдозаклинания. Каждый раунд в конце хода цели цель может сделать еще одно испытание Воли, чтобы закончить этот эффект.",
  "duration": "1 раунд/уровень (П)",
  "kind": "spell",
  "nameEn": "Mental Block",
  "nameRu": "Ментальный блок",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Не позволяйте цели использовать свои ранги навыков, заклинания, черты и способности.",
  "slug": "mentalBlock",
  "spellResistance": 1,
  "subSchool": "разум",
  "target": "одно существо"
});
