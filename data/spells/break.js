// Сломать (Break) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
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
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (веточка)",
  "description": "Вы можете попытаться сломать или, по крайней мере, повредить любой средний или меньший объект в пределах досягаемости. Если цель не проходит испытание Стойкости, она получает сломанное состояние. При наложении на сломанный предмет этот предмет уничтожается при неудачном испытании.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Break",
  "nameRu": "Сломать",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет (предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Придает объекту сломанное состояние.",
  "slug": "break",
  "spellResistance": 1,
  "target": "один средний или меньший объект"
});
