// Яркая вспышка (Flare Burst) — spells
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
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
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
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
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
  "components": "С",
  "description": "Все существа в радиусе 10 футов от точки становятся растерянными на 1 минуту. Успешное испытание Стойкости позволяет избежать действия заклинания. Слепые существа и те, что уже растерянны, невосприимчивы к вспышке.",
  "duration": "мгновенное",
  "effect": "взрыв света радиусом 10 футов",
  "kind": "spell",
  "nameEn": "Flare Burst",
  "nameRu": "Яркая вспышка",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Приводит всех существ в пределах 10 футов в растерянность (-1 к атакам).",
  "slug": "flareBurst",
  "spellResistance": 1,
  "subSchool": "свет"
});
