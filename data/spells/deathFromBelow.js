// Смерть снизу (Death From Below) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы предоставляете цели бонус уклонения к ее КБ от атак более крупных существ. Бонус равен +1 для каждой категории размера, на которую атакующий больше, чем цель заклинания, максимум +1 за 3 уровня заклинателя. Если целью заклинания является [[/race/gnome|гном]], максимальный бонус равен +1 за 2 уровня заклинателя.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Death From Below",
  "nameRu": "Смерть снизу",
  "races": [
    {
      "alias": "gnome",
      "name": "Гном"
    }
  ],
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Вы предоставляете цели бонус уклонения к ее КБ от атак более крупных существ.",
  "slug": "deathFromBelow",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
