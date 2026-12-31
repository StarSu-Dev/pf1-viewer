// Создание еды и питья (Create Food and Water) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "10 минут",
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
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание создает простую еду по вашему выбору: питательную, хоть и не слишком вкусную. Созданная таким образом пища портится и становится несъедобной в течение 24 часов, но ее можно сохранить еще на 24 часа, применив заклинание очищение еды и питья. Вода, которую создает это заклинание, простая и чистая, как дождевая; в отличие от еды, она не портится.",
  "duration": "24 часа; см. текст",
  "effect": "еда и питье, достаточные для поддержания трех человек/1 УЗ или одной лошади/1 УЗ в течение 24 часов",
  "kind": "spell",
  "nameEn": "Create Food and Water",
  "nameRu": "Создание еды и питья",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Создает еду для троих человек (или одной лошади)/У3.",
  "slug": "createFoodAndWater",
  "spellResistance": 0,
  "subSchool": "созидание"
});
