// Исцеление легких ранений, массовое (Cure Light Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 5,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 6,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 6,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 5,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 6,
      "name": "Охотник"
    },
    {
      "alias": "skald",
      "level": 5,
      "name": "Скальд"
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы направляете позитивную энергию, восстанавливая 1d8 ПЗ +1 за единицу вашего УЗ (максимум +25) всем выбранным существам. Подобно другим заклинаниям исцеления, массовое исцеление легких ранений наносит урон нежити в зоне действия вместо того, чтобы исцелять ее. Нежить может попытаться пройти испытание Воли, чтобы уменьшить урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Light Wounds, Mass",
  "nameRu": "Исцеление легких ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 1d8 ПЗ + 1/УЗ одному существу/УЗ.",
  "slug": "cureLightWoundsMass",
  "spellResistance": 1,
  "subSchool": "исцеление",
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга"
});
