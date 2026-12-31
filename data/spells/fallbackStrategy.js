// Запасной План (Fallback Strategy) — spells
addEntry("spells", {
  "book": "Inner Sea Gods",
  "bookAbbreviation": "ISG",
  "bookAlias": "innerSeaGods",
  "bookOrder": 30,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Пока действует это заклинание, вы можете перебросить одну проверку атаки, боевого манёвра или навыка до того, как станет известен её результат. Результат повторной проверки вступает в силу, даже если он хуже, чем первоначальный. Когда совершён повторный бросок, заклинание прекращается. В любой момент на вас может действовать максимум одно заклинание запасной план.",
  "duration": "1 минута/УЗ или пока не истрачено (см. ниже)",
  "kind": "spell",
  "nameEn": "Fallback Strategy",
  "nameRu": "Запасной План",
  "range": "на себя",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Перебросьте одну проверку атаки, боевого манёвра или навыка до того, как станет известен её результат.",
  "slug": "fallbackStrategy",
  "spellResistance": 3,
  "target": "вы сами"
});
