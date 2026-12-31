// Прилив прозрения (Burst of Insight) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 прерывающее действие",
  "classes": [
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "medium",
      "level": 1,
      "name": "Медиум"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы погружаетесь в глубины своего разума в поисках прозрения. Когда вы собираетесь сделать бросок d20 на основе [[/ability/intelligence|Интеллекта]], [[/ability/wisdom|Мудрости]] или [[/ability/charisma|Харизмы]], вы можете разыграть это заклинание, чтобы получить бонус улучшения +8 к [[/ability/intelligence|Интеллекту]], [[/ability/wisdom|Мудрости]] или [[/ability/charisma|Харизме]] для этого броска, но после этого вы будете в ступоре 1 раунд.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Burst of Insight",
  "nameRu": "Прилив прозрения",
  "range": "на себя",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Получите бонус +8 к Инт, Мдр или Хар на один бросок, а затем находитесь в ступоре 1 раунд.",
  "slug": "burstOfInsight",
  "spellResistance": 0,
  "target": "вы сами"
});
