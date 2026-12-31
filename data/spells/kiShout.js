// Ци Вопль (Ki Shout) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 5,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "skald",
      "level": 5,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 7,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "С гортанным криком вы выпускаете внезапную вспышку звуковой энергии, которая поражает вашего противника. Цель получает 1d6 пунктов урона звука за уровень (максимум 20d6) и шок на 1 раунд; успешное испытание Стойкости уменьшает урон наполовину и отменяет оглушение.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Ki Shout",
  "nameRu": "Ци Вопль",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкость частично (см. текст)",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Цель получает 1d6 урона звуком/УЗ и шокирована.",
  "slug": "kiShout",
  "spellResistance": 1,
  "subSchool": "звук",
  "target": "одно живое существо"
});
