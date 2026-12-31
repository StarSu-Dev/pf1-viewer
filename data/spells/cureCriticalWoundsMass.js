// Исцеление критических ранений, массовое (Cure Critical Wounds, Mass) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 9,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 9,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 8,
      "name": "Жрец"
    },
    {
      "alias": "oracle",
      "level": 8,
      "name": "Оракул"
    },
    {
      "alias": "shaman",
      "level": 8,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "1\nВы направляете позитивную энергию, восстанавливая 4d8 ПЗ +1 за единицу вашего УЗ (максимум +40) всем выбранным существам. Подобно другим заклинаниям исцеления, массовое исцеление легких ранений наносит урон нежити в зоне действия вместо того, чтобы исцелять ее. Нежить может попытаться пройти испытание Воли, чтобы уменьшить урон вдвое.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Cure Critical Wounds, Mass",
  "nameRu": "Исцеление критических ранений, массовое",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона (безвредно); см. текст",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Восстанавливает 4d8 ПЗ + 1/У3 одному существу/УЗ.",
  "slug": "cureCriticalWoundsMass",
  "spellResistance": 1,
  "subSchool": "исцеление",
  "target": "одно существо/1 УЗ, все в пределах 30 футов друг от друга"
});
