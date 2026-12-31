// Обморожение (Frostbite) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Ваша атака касанием наносит 1d6 очков несмертельного холодного урона + 1 единицу урона за уровень, и цель становится утомленной. Утомленное состояние заканчивается, когда цель восстанавливается после несмертельного урона. Это заклинание не может сделать существо обессиленным, даже если оно уже утомлено. Вы можете использовать эту атаку касанием до одного раза за уровень.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Frostbite",
  "nameRu": "Обморожение",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Цель получает урон от холода и утомлена.",
  "slug": "frostbite",
  "spellResistance": 1,
  "subSchool": "холод",
  "target": "существо, которого коснулись"
});
