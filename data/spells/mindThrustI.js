// Удар разума I (Mind Thrust I) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "Ж",
  "description": "Вы предугадываете самые уязвимые части разума вашего противника и перегружаете его избытком психической информации. Эта атака наносит 1d6 единиц урона за уровень заклинателя (максимум 5d6). Цель может пройти испытание Воли для уменьшения урона на половину. Эта атака не действует на существ без значения [[/ability/intelligence|Интеллекта]].",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Mind Thrust I",
  "nameRu": "Удар разума I",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Ментально нанесите 1d6 единиц урона за уровень.",
  "slug": "mindThrustI",
  "spellResistance": 1,
  "subSchool": "разум",
  "target": "одно существо"
});
