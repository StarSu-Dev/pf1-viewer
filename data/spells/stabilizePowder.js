// Стабилизировать Порох (Stabilize Powder) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (несколько капель ликера)",
  "description": "Боеприпасы, в настоящее время загруженные в выбранное огнестрельное оружие, имеют меньший шанс осечки. Уменьшите диапазон осечки на 1 +1 на каждые пять уровней заклинателя (максимум +5, минимальный шанс осечки 0) для боеприпасов, в настоящее время загруженных в это огнестрельное оружие.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Stabilize Powder",
  "nameRu": "Стабилизировать Порох",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воля отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Боеприпасы, в выбранном огнестрельном оружии, имеют меньший шанс осечки.",
  "slug": "stabilizePowder",
  "spellResistance": 2,
  "target": "1 заряженное огнестрельное оружие"
});
