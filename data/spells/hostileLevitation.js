// Вражеская Левитация (Hostile Levitation) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
    },
    {
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (кожаная петля с шипами)",
  "description": "Вы позволяете цели ливитировать в нескольких дюймах от земли, балансируя над твердой поверхностью и уменьшая скорость цели в 2 раза. Цель также получает штраф -4 к ЗБМ на попытки тарана, перетаскивания и перемещения. Выбранное существо, которое атакует оружием ближнего или дальнего боя, становится все более нестабилизированным; первая атака имеет штраф -1 к броскам атаки, вторая -2 и т. д. с максимальным штрафом -5. Действие полного хода, потраченное на стабилизацию, позволяет существу начать снова с -1.\nЭто заклинание не срабатывает, если оно наложено на летающее существо.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Hostile Levitation",
  "nameRu": "Вражеская Левитация",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воля отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Левитация для выбранного существа.",
  "slug": "hostileLevitation",
  "spellResistance": 1,
  "target": "одно существо"
});
