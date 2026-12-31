// Силовой Пинок (Force Punch) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 3,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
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
  "components": "С, Ж",
  "description": "Это заклинание заряжает вашу руку телекинетической силой. Ваша успешная атака касанием ближнего боя наносит 1d4 пунктов силового урона за УЗ (максимум 10d4) и заставляет цель отталкиваться от вас по прямой линии до 5 футов за два уровня заклинателя. Для каждой категории размера цели выше среднего, уменьшите давление отталкивания на 5 футов (-5 футов для большого, -10 футов для огромного, -15 для гигантского и -20 футов для колоссального) до минимума 0 футов. Успешное испытание Стойкости отменяет движение, но не урон.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Force Punch",
  "nameRu": "Силовой Пинок",
  "range": "касание",
  "savingThrow": "Стойкость частично",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Цель получает 1d4 силового урона за уровень и отталкивается.",
  "slug": "forcePunch",
  "spellResistance": 1,
  "subSchool": "сила",
  "target": "существо (которого коснулись)"
});
