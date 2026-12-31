// Полный мешок (Full Pouch) — spells
addEntry("spells", {
  "book": "Arcane Anthology",
  "bookAbbreviation": "AA",
  "bookAlias": "arcaneAnthology",
  "bookOrder": 1000,
  "castingTime": "1 быстрое действи",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (алхимические реагенты или травы стоимостью 1 зм)",
  "description": "Вы накладываете это заклинание, доставая расходуемый алхимический предмет для использования. Объект должен быть алхимическим предметом, но не дозой яда, болезни, магическим зельем, или другим типом расходуемого предмета. Предмет делится на две почти идентичные копии, вторая из которых так же появляется у вас в руке. Новый предмет функционирует так же, как и оригинал, за исключением того, что он чуть худшего качества. Сложность испытания против нового алхимического предмета равна сложности испытания против оригинала, или же сложности против данного заклинания, в зависимости от того, что выше.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Full Pouch",
  "nameRu": "Полный мешок",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "создайте дубликат алхимического предмета чуть худшего качества.",
  "slug": "fullPouch",
  "spellResistance": 0,
  "target": "1 предмет (которого коснулись)"
});
