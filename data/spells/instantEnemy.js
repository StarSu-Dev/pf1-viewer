// Мгновенный Враг (Instant Enemy) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 быстрое действие",
  "classes": [
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    }
  ],
  "components": "С, Ж",
  "description": "С помощью этого заклинания вы определяете цель как своего заклятого врага на время длительности заклинания. Выберите один из ваших заклятых типов врагов. На время действия заклинания вы относитесь к цели так, как будто это тот тип заклятого врага для всех целей.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Instant Enemy",
  "nameRu": "Мгновенный Враг",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Цель рассматривается как выбранный вами тип врага.",
  "slug": "instantEnemy",
  "spellResistance": 0,
  "target": "одно существо, которое не твой заклятый враг"
});
