// Исцеление легких ранений (Cure Light Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 1,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 1,
      "name": "Алхимик"
    },
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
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
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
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
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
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
      "alias": "investigator",
      "level": 1,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой живого существа, вы передаете ему позитивную энергию, которая восстанавливает ему 1d8 П3 + 1 за УЗ (максимум +5). Поскольку нежить существует благодаря негативной энергии, это заклинание наносит ей урон вместо того, чтобы исцелять. УкМ нежити может защитить ее от урона, а успешно пройденное испытание Воли уменьшает урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Light Wounds",
  "nameRu": "Исцеление легких ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 1d8 ПЗ + 1/УЗ (до +5).",
  "slug": "cureLightWounds",
  "spellResistance": 1,
  "subSchool": "исцеление",
  "target": "существо (которого коснулись)"
});
