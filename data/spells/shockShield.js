// Шокирующий Щит (Shock Shield) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 1,
      "name": "Алхимик"
    },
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
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "investigator",
      "level": 1,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание создает невидимый щит, похожий на заклинание [[/spell/shield|щит]], но не такое сильное. Этот щит парит перед вами и отменяет магические атаки наподобие заклинаний [[/spell/magicMissile|волшебная стрела]], направленных на вас. Щит дает бонус +2 к КБ. Этот бонус применяется против бестелесных атак касанием.\nВ любое время, в качестве свободного действия, вы можете отменить ваш щит, после чего он наносит 1d6 пунктов электрического урона всем существам в пределах 5-футового взрыва, включая вас. Успешная проверка испытания Реакции уменьшает урон наполовину.",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Shock Shield",
  "nameRu": "Шокирующий Щит",
  "range": "на себя",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Щит силы защищает вас до тех пор, пока вы не откажетесь от него во взрыве электричества.",
  "slug": "shockShield",
  "spellResistance": 3,
  "subSchool": "электричества,сила",
  "target": "вы сами"
});
