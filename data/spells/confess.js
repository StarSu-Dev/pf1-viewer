// Исповедь (Confess) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
    },
    {
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы задаете цели заклинания один вопрос. Своим следующим действием субъект должен ответить правдиво на том же языке, что и вопрос, или получить 1d6 пунктов урона за два уровня заклинателя (максимум 5d6) и быть дезориентированным в течение 2d4 раундов. Успешное испытание Воли сводит на нет эффект дезориентации и уменьшает урон вдвое. Существо, которое не может ответить, получает урон.",
  "duration": "1 раунд",
  "kind": "spell",
  "nameEn": "Confess",
  "nameRu": "Исповедь",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли частично; см. текст",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Существо правдиво отвечает на вопрос или получает 1d6 урона/2 УЗ (максимум 5d6).",
  "slug": "confess",
  "spellResistance": 1,
  "subSchool": "принуждение,язык,разум",
  "target": "одно существо"
});
