// Исцеление тяжелых ранений, массовое (Cure Serious Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 8,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 8,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 7,
      "name": "Жрец"
    },
    {
      "alias": "oracle",
      "level": 7,
      "name": "Оракул"
    },
    {
      "alias": "shaman",
      "level": 7,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы направляете позитивную энергию, восстанавливая 3d8 ПЗ +1 за единицу вашего УЗ (максимум +35) всем выбранным существам. Подобно другим заклинаниям исцеления, массовое исцеление легких ранений наносит урон нежити в зоне действия вместо того, чтобы исцелять ее. Нежить может попытаться пройти испытание Воли, чтобы уменьшить урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Serious Wounds, Mass",
  "nameRu": "Исцеление тяжелых ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 3d8 П3 + 1/УЗ одному существу/УЗ.",
  "slug": "cureSeriousWoundsMass",
  "spellResistance": 1,
  "subSchool": "исцеление",
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга"
});
