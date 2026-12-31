// Снятие проклятия (Remove Curse) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 3,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 3,
      "name": "Медиум"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 3,
      "name": "Паладин"
    },
    {
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Снятие проклятия снимает с предмета или существа все проклятия. Если оно направлено на существо, вы должны пройти проверку УЗ со СЛ, равной СЛ каждого проклятия, действующего на это существо; при успехе проклятие снимается. Снятие проклятия не может повлиять на проклятый щит, оружие или доспех, хотя успешная проверка позволяет владельцу проклятого предмета избавиться от него. Снятие проклятия нейтрализует и рассеивает проклятие.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Remove Curse",
  "nameRu": "Снятие проклятия",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Избавляет от проклятия существо или предмет.",
  "slug": "removeCurse",
  "spellResistance": 2,
  "target": "существо или предмет (которого коснулись)"
});
