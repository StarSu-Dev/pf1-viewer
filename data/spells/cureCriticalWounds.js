// Исцеление критических ранений (Cure Critical Wounds) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 4,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 4,
      "name": "Алхимик"
    },
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 5,
      "name": "Друид"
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
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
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
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 4,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Касаясь рукой живого существа, вы передаете ему позитивную энергию, которая восстанавливает ему 4d8 П3 + 1 за УЗ (максимум +20). Поскольку нежить существует благодаря негативной энергии, это заклинание наносит ей урон вместо того, чтобы исцелять. УкМ нежити может защитить ее от урона, а успешно пройденное испытание Воли уменьшает урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Critical Wounds",
  "nameRu": "Исцеление критических ранений",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 4d8 ПЗ + 1/УЗ (до +20).",
  "slug": "cureCriticalWounds",
  "spellResistance": 1,
  "subSchool": "исцеление",
  "target": "существо (которого коснулись)"
});
