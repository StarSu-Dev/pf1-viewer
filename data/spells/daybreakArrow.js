// Стрела рассвета (Daybreak arrow) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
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
    }
  ],
  "components": "С, Ж",
  "description": "Вы заставляете боеприпасы, включая сюрикены, излучать сияющую энергию. Существа, которые получают штраф при ярком свете, получают их на 1 раунд после урона такими боеприпасами. Нежить и существа, уязвимые к солнечному свету, получают дополнительные 1d6 очков урона от таких снарядов. Этот дополнительный урон и половина любого другого урона, который вы наносите пораженному снарядом существу, являются уроном от света при прохождении СУ. Такой снаряд проливает свет, как если бы он был солнечной палочкой в течение 1 раунда после того, как он выстрелен или брошен.",
  "duration": "10 минут/уровень",
  "kind": "spell",
  "nameEn": "Daybreak arrow",
  "nameRu": "Стрела рассвета",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно, предмет)",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Боеприпасы начинают излучать сияющую энергию.",
  "slug": "daybreakArrow",
  "spellResistance": 2,
  "subSchool": "свет",
  "target": "до 50 единиц боеприпасов, все они должны быть рядом в момент сотворения"
});
