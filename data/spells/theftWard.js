// Защита от воровства (Theft Ward) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы защищаете от кражи единственный находящийся в вашем распоряжении объект. Вы получаете бонус +10 к проверкам [[/skill/perception|Внимания]], чтобы заметить, что кто-то пытается украсть у вас объект.",
  "duration": "1 день",
  "kind": "spell",
  "nameEn": "Theft Ward",
  "nameRu": "Защита от воровства",
  "races": [
    {
      "alias": "tengu",
      "name": "Тэнгу"
    }
  ],
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Защитите предмет от кражи.",
  "slug": "theftWard",
  "spellResistance": 2,
  "target": "один объект"
});
