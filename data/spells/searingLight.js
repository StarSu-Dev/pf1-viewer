// Палящий свет (Searing Light) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    }
  ],
  "components": "С, Ж",
  "description": "Вы выпускаете из своей ладони луч, подобный солнечному. Если вы попали в кого-то дистанционной атакой касанием, ваша цель получает 1d8 урона за 2 УЗ (максимум 5d8). Нежить получает 1d6 урона за единицу УЗ (максимум 10d6), а если она особенно уязвима к яркому свету - то 1d8 урона за единицу УЗ (максимум 10d8). Конструкция или неодушевленный предмет получают всего 1d6 урона за 2 УЗ (максимум 5d6).",
  "duration": "мгновенное",
  "effect": "луч",
  "kind": "spell",
  "nameEn": "Searing Light",
  "nameRu": "Палящий свет",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Луч, наносящий 1d8/2 УЗ урона (нежить получает больше урона).",
  "slug": "searingLight",
  "spellResistance": 1
});
