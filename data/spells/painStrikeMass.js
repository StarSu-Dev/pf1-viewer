// Удар боли, массовый (Pain Strike, Mass) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Удар боли мучает целевых существ агонией, нанося 1d6 пунктов несмертельного урона за раунд в течение 1 раунда/уровень (максимум 10 раундов). Кроме того, пораженные существа становится больными на время действия заклинания, и заклинатель получает бонус +4 (обстоятельство) при проверках Запугивания против целей.",
  "duration": "1 раунд/уровень (П)",
  "kind": "spell",
  "nameEn": "Pain Strike, Mass",
  "nameRu": "Удар боли, массовый",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Наносит 1d6 несмертельного урона 1 раунд/уровень нескольким существам.",
  "slug": "painStrikeMass",
  "spellResistance": 1,
  "subSchool": "зло",
  "target": "1 живое существо/уровень на расстоянии не более 30 футов друг от друга"
});
