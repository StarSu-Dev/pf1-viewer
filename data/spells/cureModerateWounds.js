// Исцеление серьезных ранений (Cure Moderate Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 2,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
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
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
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
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 3,
      "name": "Паладин"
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
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой живого существа, вы передаете ему позитивную энергию, которая восстанавливает ему 2d8 П3 + 1 за УЗ (максимум +10). Поскольку нежить существует благодаря негативной энергии, это заклинание наносит ей урон вместо того, чтобы исцелять. УкМ нежити может защитить ее от урона, а успешно пройденное испытание Воли уменьшает урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Moderate Wounds",
  "nameRu": "Исцеление серьезных ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 2d8 ПЗ + 1/УЗ (макс. +10).",
  "slug": "cureModerateWounds",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "существо (которого коснулись)"
});
