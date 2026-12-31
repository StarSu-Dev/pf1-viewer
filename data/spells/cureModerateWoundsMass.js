// Исцеление серьезных ранений, массовое (Cure Moderate Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 6,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 7,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 6,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 6,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "skald",
      "level": 6,
      "name": "Скальд"
    },
    {
      "alias": "shaman",
      "level": 6,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы направляете позитивную энергию, восстанавливая 2d8 ПЗ +1 за единицу вашего УЗ (максимум +30) всем выбранным существам. Подобно другим заклинаниям исцеления, массовое исцеление легких ранений наносит урон нежити в зоне действия вместо того, чтобы исцелять ее. Нежить может попытаться пройти испытание Воли, чтобы уменьшить урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Moderate Wounds, Mass",
  "nameRu": "Исцеление серьезных ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 2d8 П3 + 1/УЗ одному существу/УЗ.",
  "slug": "cureModerateWoundsMass",
  "spellResistance": 1,
  "subSchool": "исцеление",
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга"
});
