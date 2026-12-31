// Контроль Вызванного Существа (Control Summoned Creature) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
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
      "level": 3,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 3,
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
      "level": 3,
      "name": "Призыватель"
    },
    {
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы захватываете контроль над вызванным существом, разрушая связь между ним и заклинателем, который его вызвал. Если существо не может спастись, вы можете переиначить все так, как если бы вы его вызвали. Оригинальный заклинатель может попытаться восстановить контроль над существом в качестве основного действия, выполнив противоположную проверку [[/skill/spellcraft|Колдовства]] против вас. Когда ваше заклинание заканчивается, управление возвращается к первоначальному призывателю. Если заклинание призывания заканчивается до того, как заканчивается это заклинание, оставшаяся длительность этого заклинания теряется.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Control Summoned Creature",
  "nameRu": "Контроль Вызванного Существа",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Направляйте вызванного монстра так, как будто вы его вызвали.",
  "slug": "controlSummonedCreature",
  "spellResistance": 1,
  "subSchool": "принуждение,разум",
  "target": "одно вызванное существо"
});
