// Раскат грома (Sound Burst) — spells
addEntry("spells", {
  "area": "облако радиусом 10 футов",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    }
  ],
  "components": "С, Ж, Ф/СФ (музыкальный инструмент)",
  "description": "Резкий звуковой удар поражает всех в области действия заклинания. Все находящиеся в зоне действия получают 1d8 урона звуком и должны пройти испытание Стойкости, при провале оказавшись в шоке на 1 раунд. Глухие существа не оказываются в шоке, но урон получают.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Sound Burst",
  "nameRu": "Раскат грома",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости ослабляет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Наносит 1d8 урона звуком, может повергнуть в шок.",
  "slug": "soundBurst",
  "spellResistance": 1,
  "subSchool": "звук"
});
