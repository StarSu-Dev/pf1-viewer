// Одержимость предмета (Object Possession) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 5,
      "name": "Гипнотизёр"
    },
    {
      "alias": "medium",
      "level": 4,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/objectPossessionLesser|низшая одержимость предмета]], за исключением случаев, указанных выше. Одержимый оживленный объект имеет несколько элементов конструкции, соответствующих его размеру (до 3 ЭК для крупных объектов). Вы можете вернуть свое сознание в свое тело как основное действие. В ваш следующий ход вы можете попытаться овладеть другим объектом в качестве основного действия вместо завершения заклинания.",
  "duration": "10 минут/уровень (П)",
  "kind": "spell",
  "nameEn": "Object Possession",
  "nameRu": "Одержимость предмета",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Спроецируйте свою душу в больший объект, оживляя его.",
  "slug": "objectPossession",
  "spellResistance": 0,
  "target": "оставленный без присмотра крупный или более мелкий объект (минимум маленький)"
});
