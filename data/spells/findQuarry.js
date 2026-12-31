// Поиск Добычи (Find Quarry) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 5,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "ranger",
      "level": 4,
      "name": "Следопыт"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы чувствуете, что хорошо известное существо, которое вы можете ясно визуализировать, находится в радиусе 20 миль от вашего текущего местоположения, а также расстояние и направление к существу относительно вас. Вы также различаете, движется ли существо, его направление, скорость и способ передвижения. Радиус вы можете увеличить на 5 миль за каждые два уровня заклинателя, которые у вас есть выше 10-го (максимум до 45-мильного радиуса на 20-м уровне). Все, что может помешать [[/spell/locateCreature|поиску существа]], также не позволяет работать и этому заклинанию.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Find Quarry",
  "nameRu": "Поиск Добычи",
  "range": "на себя",
  "savingThrow": "нет",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Вы можете почувствовать, находится ли конкретное существо в пределах 20 миль от вашего местоположения.",
  "slug": "findQuarry",
  "spellResistance": 0,
  "target": "вы сами"
});
