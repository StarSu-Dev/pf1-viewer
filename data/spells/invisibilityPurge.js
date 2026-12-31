// Сфера прозрения (Invisibility Purge) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж",
  "description": "Вы окружаете себя сферой магии радиусом 5 футов за единицу вашего УЗ. Все невидимое в этой области становится видимым.",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Invisibility Purge",
  "nameRu": "Сфера прозрения",
  "range": "на себя",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Рассеивает невидимость в радиусе 5 футов/У3 вокруг вас.",
  "slug": "invisibilityPurge",
  "spellResistance": 3,
  "target": "вы сами"
});
