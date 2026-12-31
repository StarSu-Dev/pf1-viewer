// Канал Призывателя (Summoner Conduit) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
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
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "unchainedSummoner",
      "level": 4,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "summoner",
      "level": 4,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (две мухи)",
  "description": "Вы используете невидимую, мистическую связь между выбранным существом и его призывателем, чтобы уничтожить этого призывателя. Всякий раз, когда вызванное существо является целью заклинания, которому наносится урон, призыватель цели также считается целью этого заклинания. Такой призыватель получает свою обычную защиту против заклинания, такую как проверка испытаний и устойчивость к магии, и не может быть затронут, если он находится на другом плане существования.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Summoner Conduit",
  "nameRu": "Канал Призывателя",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воля отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель получает урон всякий раз, когда ее призванное существо получает урон.",
  "slug": "summonerConduit",
  "spellResistance": 1,
  "target": "одно вызванное существо или эйдолон"
});
