// Сфера невидимости (Invisibility Sphere) — spells
addEntry("spells", {
  "area": "эманация вокруг существа радиусом 10 футов",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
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
      "alias": "unchainedSummoner",
      "level": 3,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "skald",
      "level": 3,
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
  "components": "С, Ж, Р",
  "description": "Это заклинание работает так же, как невидимость, но делает невидимыми всех существ в радиусе 10 футов от существа, на которое наложено; эффект перемещается вместе с последним.\nНевидимки при этом нормально видят друг друга. Любое существо, покинувшее область действия, становится видимым, но входящие внутрь после сотворения заклинания невидимыми не становятся.\nЕсли любое из существ, кроме того, которое является центром эманации, на кого-то нападает, оно само перестает быть невидимым; если нападает тот, кто является центром эманации, заклинание прекращает действовать полностью.",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Invisibility Sphere",
  "nameRu": "Сфера невидимости",
  "range": "на себя либо касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Делает всех в радиусе 10 футов от вас невидимыми.",
  "slug": "invisibilitySphere",
  "spellResistance": 2,
  "subSchool": "морок"
});
