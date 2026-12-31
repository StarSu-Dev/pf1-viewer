// Аппорт животного (Apport Animal) — spells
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
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "medium",
      "level": 3,
      "name": "Медиум"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 3,
      "name": "Призыватель"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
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
  "components": "С",
  "description": "Это заклинание действует как [[/spell/apportObject|аппорт объекта]], за исключением того, что целью является животное. Только нормальные немагические существа животного типа могут быть телепортированы.",
  "duration": "мгновенное или 1 час/УЗ",
  "kind": "spell",
  "nameEn": "Apport Animal",
  "nameRu": "Аппорт животного",
  "range": "касание",
  "savingThrow": "Воли отменяет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Отправьте или получите маленькое или меньшее животное с помощью телепортации.",
  "slug": "apportAnimal",
  "spellResistance": 1,
  "subSchool": "телепортация",
  "target": "одно маленькое или меньшее животное (которого коснулись)"
});
