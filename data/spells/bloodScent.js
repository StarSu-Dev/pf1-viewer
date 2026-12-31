// Запах крови (Blood Scent) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
    {
      "alias": "antipaladin",
      "level": 2,
      "name": "Антипаладин"
    },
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
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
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
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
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
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 2,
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
  "components": "С, Ж",
  "description": "Вы значительно увеличиваете способность цели чувствовать запах крови. Считается, что цель обладает способностью нюх, но только для целей обнаружения и определения раненых существ (ниже полных ПЗ). Существа, у которых меньше половины полных ПЗ или страдающих кровотечением, считаются сильным запахом для этой способности.\n[[/race/orc|Орки]] и любые существа, находящиеся под эффектами ярости, получают бонус морали +2 к броскам атаки и урона против существ, которых они могут почувствовать этим заклинанием, или бонус морали +4, если кровь цели считается сильным запахом.",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Blood Scent",
  "nameRu": "Запах крови",
  "races": [
    {
      "alias": "orc",
      "name": "Орк"
    }
  ],
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Цель получает нюх для определения раненных существ.",
  "slug": "bloodScent",
  "spellResistance": 2,
  "target": "одно существо за 2 УЗ, все в пределах 30 футов друг от друга"
});
