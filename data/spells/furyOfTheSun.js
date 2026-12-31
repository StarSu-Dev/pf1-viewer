// Ярость солнца (Fury of the Sun) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    }
  ],
  "components": "С, Ж",
  "description": "Вы проклинаете цель заклинания, обрекая её на невыносимую жару. При провале испытания Стойкости цель немедленно подвергается воздействию сильной жары, получая 1d4 урона, и страдает от теплового удара ([[/conditions?scroll=fatigued|утомление]]). Цель должна каждые 10 минут проходить испытание Стойкости, как обычно при сильной жаре (СЛ 15). Поскольку жар исходит изнутри, цель не может избежать его, используя обычные методы защиты от жары, такие как проверка [[/skill/survival|Выживания]] или поиск тени.",
  "duration": "10 минут/уровень",
  "kind": "spell",
  "nameEn": "Fury of the Sun",
  "nameRu": "Ярость солнца",
  "races": [
    {
      "alias": "ifrit",
      "name": "Африт"
    }
  ],
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкость отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Прокляните цель внутренним тепловым ударом.",
  "slug": "furyOfTheSun",
  "spellResistance": 1,
  "subSchool": "проклятие,огонь",
  "target": "одно существо"
});
