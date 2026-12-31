// Ослабляющий луч (Ray of Enfeeblement) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "С вашей руки срывается яркий луч; вам надо попасть им в цель, совершив дистанционную атаку касанием. В случае успеха цель получает штраф к Силе, равный 1d6+1 за 2 УЗ (максимум 1d6+5). Значение Силы не может упасть от этого ниже 1; успешное испытание Стойкости уменьшает штраф вдвое. Подобные штрафы не складываются, применяется только наиболее высокий из имеющихся.",
  "duration": "1 раунд/1 УЗ",
  "effect": "луч",
  "kind": "spell",
  "nameEn": "Ray of Enfeeblement",
  "nameRu": "Ослабляющий луч",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Испускает луч, дающий штраф к Силе, равный 1d6 +1/2 УЗ.",
  "slug": "rayOfEnfeeblement",
  "spellResistance": 1
});
