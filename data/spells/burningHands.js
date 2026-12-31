// Пылающие руки (Burning Hands) — spells
addEntry("spells", {
  "area": "взрыв в форме конуса",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 1,
      "name": "Адепт"
    },
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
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
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "С ваших пальцев срывается пламя, обжигая всех в области действия. Пострадавшие получают 1d4 урона огнем за УЗ (максимум 5d4); вещи из горючих материалов при этом воспламеняются. Потушить горящее можно действием полного хода.",
  "duration": "мгновенно",
  "kind": "spell",
  "nameEn": "Burning Hands",
  "nameRu": "Пылающие руки",
  "range": "15 футов",
  "savingThrow": "Реакции 1/2 урона",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    }
  ],
  "shortDescription": "1d4/УЗ урона огнем (до 5d4).",
  "slug": "burningHands",
  "spellResistance": 1,
  "subSchool": "огонь"
});
