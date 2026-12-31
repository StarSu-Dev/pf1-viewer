// Звериный транс (Animal Trance) — spells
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
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Плавными движениями и музыкой (или пением) вы очаровываете животных и волшебных зверей, которые начинают завороженно смотреть на вас и больше ничего не предпринимают. Это заклинание применимо только к существам с Интеллектом 1 или 2. Бросьте 2d6, чтобы определить, сколько именно КЗ существ вы завораживаете. При наличии множества возможных целей заклинание действует сначала на те, что находятся ближе к вам.",
  "duration": "концентрация",
  "kind": "spell",
  "nameEn": "Animal Trance",
  "nameRu": "Звериный транс",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Завораживает 2d6 КЗ животных.",
  "slug": "animalTrance",
  "spellResistance": 1,
  "subSchool": "принуждение,разум,звук",
  "target": "животные или волшебные звери с Интеллектом 1 или 2"
});
