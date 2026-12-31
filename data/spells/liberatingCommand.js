// Освободительная Команда (Liberating Command) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 прерывающее действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "medium",
      "level": 1,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Если цель связана, захвачена или иным образом удерживается, она может сделать проверку [[/skill/escapeArtist|Изворотливости]], чтобы избежать удержания как прерывающее действие. К этой проверке она получает бонус мастерства, равный удвоенному уровню заклинателя (максимум +20). Это заклинание не имеет эффекта, если цель не может освободиться с помощью умения [[/skill/escapeArtist|Изворотливость]] (например, если она находится под действием заклинания [[/spell/holdPerson|паралич (гуманоид)]] или парализована от урона [[/ability/strength|Силы]]).",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Liberating Command",
  "nameRu": "Освободительная Команда",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воля отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Цель делает проверку Изворотливости в качестве прерывающего действия и получает за нее бонус.",
  "slug": "liberatingCommand",
  "spellResistance": 2,
  "target": "одно существо"
});
