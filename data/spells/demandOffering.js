// Требование подношения (Demand Offering) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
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
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Существо, которое проваливает испытание, использует прерывающее действие, чтобы передать вам любой предмет, которым оно в данный момент владеет или держит. Если у цели нет возможности прерывающего действия, она использует сопутствующее действие в начале своего следующего хода, чтобы передать вам объект. Если цель в настоящее время держит или владеет более чем одним предметом, случайным образом определите, какой предмет она вам дает. Если вы больше не находитесь рядом с существом, когда оно должно дать вам предмет, заклинание заканчивается без эффекта. На существо, которое не держит предмет, когда вы читаете заклинание, оно не действует.",
  "duration": "мгновенное or 1 round",
  "kind": "spell",
  "nameEn": "Demand Offering",
  "nameRu": "Требование подношения",
  "range": "5 футов",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Заставьте существо дать вам объект, который оно держит.",
  "slug": "demandOffering",
  "spellResistance": 1,
  "subSchool": "принуждение,разум",
  "target": "одно существо"
});
