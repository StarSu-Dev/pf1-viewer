// Одержимость предмета, низшая (Object Possession, Lesser) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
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
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/possession|одержимость]], за исключением того, что вы овладеваете предметом вместо существа.\nОдержимый объект становится оживленным, получая статистики живого предмета\" class=\"link\">оживленного предмета своего размера (включая способности стоимостью 1 ЭК). Вы не можете использовать какие-либо заклинания или другие способности, овладевая предметом. Духовная связь соединяет ваше тело с одержимым объектом аналогично серебряной нити. Если одержимый объект и ваше тело когда-либо оказываются дальше, чем на близком расстоянии (25 футов + 5 футов/2 уровня) друг от друга, эта связь разрывается, возвращая ваше сознание в тело.",
  "duration": "1 минута/УЗ (П)",
  "kind": "spell",
  "nameEn": "Object Possession, Lesser",
  "nameRu": "Одержимость предмета, низшая",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Спроецируйте свою душу в объект, оживляя его.",
  "slug": "objectPossessionLesser",
  "spellResistance": 0,
  "target": "оставленный без присмотра маленький или небольшой объект"
});
