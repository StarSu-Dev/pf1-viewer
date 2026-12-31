// Телекинетический Рывок (Telekinetic Charge) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "spiritualist",
      "level": 4,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы телекинетически запускаете союзника через поле битвы в любом месте в пределах досягаемости этого заклинания. Во время движения ваш союзник летит прямо над землей, если вы не хотите иного. Движение от этого заклинания провоцирует внеочередные атаки как обычно, хотя вы можете поднять вашего союзника над объектами и вывести его из зоны досягаемости врага, пока ваш союзник остается в пределах досягаемости этого заклинания. Если ваш союзник приземляется рядом с противником, он может в качестве прерывающего действия провести рукопашную атаку против того противника с бонусом +2 к броску атаки.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Telekinetic Charge",
  "nameRu": "Телекинетический Рывок",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воля отменяет (безвредно)",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Запускает союзника по воздуху.",
  "slug": "telekineticCharge",
  "spellResistance": 2,
  "subSchool": "сила",
  "target": "одно желающее существо"
});
