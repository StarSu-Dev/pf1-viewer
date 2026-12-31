// Извлечение полукровки (Half-blood Extraction) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 час",
  "classes": [
    {
      "alias": "alchemist",
      "level": 5,
      "name": "Алхимик"
    },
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
      "alias": "druid",
      "level": 5,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 5,
      "name": "Следователь"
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
  "components": "С, Ж, Р (масла и яды стоимостью 3000 зм), СФ",
  "description": "Вы превращаете целевого [[/race/halfOrc|полуорка]] в чистокровного [[/race/orc|орка]]. Цель теряет все свои штрихи народа [[/race/halfOrc|полуорков]] и получает штрихи народа [[/race/orc|орков]].",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Half-blood Extraction",
  "nameRu": "Извлечение полукровки",
  "races": [
    {
      "alias": "halfOrc",
      "name": "Полуорк"
    }
  ],
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Превратите полуорка в орка.",
  "slug": "halfBloodExtraction",
  "spellResistance": 0,
  "target": "полуорк-доброволец (которого коснулись)"
});
