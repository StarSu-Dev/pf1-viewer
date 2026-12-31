// Кислотное Касание (Corrosive Touch) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "unchainedSummoner",
      "level": 1,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 1,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Ваша успешная рукопашная атака наносит 1d4 пунктов кислотного урона за уровень заклинателя (максимум 5d4).",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Corrosive Touch",
  "nameRu": "Кислотное Касание",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Атака касанием наносит 1d4 кислоты/1 УЗ",
  "slug": "corrosiveTouch",
  "spellResistance": 1,
  "subSchool": "созидание,кислота",
  "target": "существо или объект (которого коснулись)"
});
