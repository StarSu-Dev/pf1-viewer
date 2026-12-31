// Удар разума V (Mind Thrust V) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "Ж",
  "description": "Вы предугадываете самые уязвимые части разума вашего противника и перегружаете его избытком психической информации. Эта атака наносит 1d8 единиц урона за уровень заклинателя (максимум 15d8) и цель обессилена на 1 раунд. Цель может пройти испытание Воли для уменьшения урона на половину и снижения эффекта бессилия до утомления. Эта атака не действует на существ без значения [[/ability/intelligence|Интеллекта]]. Это заклинание может быть занижено.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Mind Thrust V",
  "nameRu": "Удар разума V",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Ментально нанесите 1d8 единиц урона за уровень (максимум 15d8) и цель обессилена или утомлена на 1 раунд.",
  "slug": "mindThrustV",
  "spellResistance": 1,
  "subSchool": "разум",
  "target": "одно существо"
});
