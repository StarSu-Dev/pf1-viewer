// Огненный столп (Flame Strike) — spells
addEntry("spells", {
  "area": "цилиндр (радиус 10 футов, высота 40 футов)",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 4,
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
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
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
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Огненный столп создает вертикальный столб священного огня. Он наносит 1d6 урона за единицу УЗ (максимум 15d6). Половина этого урона - огненная, а вторая половина представляет собой прямое проявление божественной силы, от которого не защищает устойчивость к огню.",
  "duration": "мгновенно",
  "kind": "spell",
  "nameEn": "Flame Strike",
  "nameRu": "Огненный столп",
  "range": "средняя (100 футов + 10 футов/1 УЗ}",
  "savingThrow": "Реакции 1/2 урона",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Поражает врагов божественным огнем (урон 1d6/УЗ).",
  "slug": "flameStrike",
  "spellResistance": 1,
  "subSchool": "огонь"
});
