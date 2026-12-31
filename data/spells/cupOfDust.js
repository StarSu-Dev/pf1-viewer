// Чаша пыли (Cup of Dust) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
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
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (щепотка пыли)",
  "description": "Вы проклинаете цель жаждой, которую нельзя утолить любой жидкостью. При провале испытания цель обезвожена. Эффекты этого заклинания не могут нанести больше нелетального урона, чем ПЗ у цели. Никакое количество питья не может противостоять эффекту, хотя цель все еще получает другие обычные эффекты от любой выпитой жидкости (такие как яды или зелья). Чаша пыли может быть снята заклинаниями разрушение чар, ограниченное желание, чудо, снятие проклятия или желание, но эффекты, полученные в результате обезвоживания, должны быть исцелены обычными средствами.",
  "duration": "1 день/уровень (П)",
  "kind": "spell",
  "nameEn": "Cup of Dust",
  "nameRu": "Чаша пыли",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Вызывает у существа обезвоживание.",
  "slug": "cupOfDust",
  "spellResistance": 1,
  "target": "одно существо"
});
