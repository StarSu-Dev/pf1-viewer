// Причинить боль, массовое (Inflict Pain, Mass) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 4,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 5,
      "name": "Гипнотизёр"
    },
    {
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 4,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 5,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 6,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы телепатически поражаете разум и тело одной цели за уровень мучительной болью, которая накладывает штраф -4 на броски атаки, проверки навыков и проверки характеристик. Успешное испытание Воли сокращает продолжительность до 1 раунда.",
  "duration": "1 раунд/уровень",
  "kind": "spell",
  "nameEn": "Inflict Pain, Mass",
  "nameRu": "Причинить боль, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли частично (см. текст)",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Одна цель за уровень получает -4 штраф к броскам атаки, проверкам навыков и характеристик.",
  "slug": "inflictPainMass",
  "spellResistance": 1,
  "subSchool": "разум,боль",
  "target": "одно существо/1 УЗ; все в пределах 30 футов друг от друга"
});
