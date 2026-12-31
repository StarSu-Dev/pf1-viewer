// Кислотный Спрей (Acidic Spray) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 5,
      "name": "Колдун"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (флакон с кислотой стоимостью 10 зм)",
  "description": "Из вашей вытянутой руки вырывается капля кислоты, которая наносит 1d6 пунктов урона кислотой за уровень заклинателя (максимум 15d6) каждому существу в его области (Реакции 1/2 урона). Эта кислота продолжает жечь в течение 1 раунда, нанося 1d6 пунктов кислотного урона на два уровня заклинателя (максимум 7d6) любому существу, которое провалило свои испытания против заклинания (второе испытание Реакция в начале хода затронутого существа отменяет этот дополнительный урон).",
  "duration": "мгновенное",
  "effect": "линия длиной 60-футов",
  "kind": "spell",
  "nameEn": "Acidic Spray",
  "nameRu": "Кислотный Спрей",
  "range": "60 футов",
  "savingThrow": "Реакции частично (см. текст)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "1d6/1 УЗ кислотного урона плюс 1 раунд кислоты.",
  "slug": "acidicSpray",
  "spellResistance": 1,
  "subSchool": "созидание,кислота"
});
