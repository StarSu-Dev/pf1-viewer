// Удар боли (Pain Strike) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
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
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Удар боли мучает целевое существо агонией, нанося 1d6 пунктов несмертельного урона за раунд в течение 1 раунда/уровень (максимум 10 раундов). Кроме того, пораженное существо становится больным на время действия заклинания, и заклинатель получает бонус +4 (обстоятельство) при проверках Запугивания против цели.",
  "duration": "1 раунд/уровень (П)",
  "kind": "spell",
  "nameEn": "Pain Strike",
  "nameRu": "Удар боли",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Наносит 1d6 несмертельного урона 1 раунд/уровень.",
  "slug": "painStrike",
  "spellResistance": 1,
  "subSchool": "зло",
  "target": "1 живое существо"
});
