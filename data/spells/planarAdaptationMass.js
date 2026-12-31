// Потусторонняя адаптация, Массовая (Planar Adaptation, Mass) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "unchainedSummoner",
      "level": 6,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 6,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "summoner",
      "level": 6,
      "name": "Призыватель"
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
  "description": "Потусторонняя адаптация предоставляет одному существу/1 УЗ невосприимчивость к пагубным воздействиям окружающей среды на конкретном Плане, включая такие опасности, как токсичность, экстремальные температуры и нехватка воздуха. Кроме того, существа получают сопротивление энергии 20 к одному типу энергии, преобладающему на этом Плане (выберите один, если несколько типов одинаково распространены). Потусторонняя адаптация не действует при наложении на ваш родной план.",
  "duration": "1 час/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Planar Adaptation, Mass",
  "nameRu": "Потусторонняя адаптация, Массовая",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "air",
      "name": "Школа воздуха",
      "type": "Элементальные"
    },
    {
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "water",
      "name": "Школа воды",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    },
    {
      "alias": "wuXingWater",
      "name": "Школа воды",
      "type": "У-син"
    }
  ],
  "shortDescription": "Сопротивление пагубному воздействию одного Плана для нескольких существ.",
  "slug": "planarAdaptationMass",
  "spellResistance": 2,
  "target": "одно существо/1 УЗ, два из которых не могут быть дальше 30 футов друг от друга"
});
