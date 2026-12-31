// Создание высшей нежити (Create Greater Undead) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 час",
  "classes": [
    {
      "alias": "arcanist",
      "level": 8,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 8,
      "name": "Волшебник"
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
      "alias": "sorcerer",
      "level": 8,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 8,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р (глиняный горшочек с могильной землей и оникс стоимостью хотя бы 50 зм за каждую КЗ создаваемой нежити)",
  "description": "Это усиленная версия заклинания [[/spell/animateDead|оживить мертвецов]]. С его помощью вы направляете в труп негативную энергию, чтобы создать могущественную нежить: теней, духов, призраков и пожирателей. Тип нежити, которую вы можете сотворить, зависит от вашего УЗ, как показано на таблице ниже.\n{{TABLE:0}}\nЕсли вы хотите, то можете создать менее могущественную нежить, чем позволяет ваш УЗ. Новая нежить не находится под вашим контролем. Если у вас есть иные средства управления ею, вы можете попробовать применить их сразу после создания. Это заклинание можно творить только ночью.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Create Greater Undead",
  "nameRu": "Создание высшей нежити",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Создает теней, духов, призраков или пожирателей.",
  "slug": "createGreaterUndead",
  "spellResistance": 0,
  "subSchool": "зло",
  "tables": [
    {
      "headers": [
        "УЗ",
        "Нежить"
      ],
      "rows": [
        [
          "15 или ниже",
          "[[/bestiary/beast/shadow|Тень]]"
        ],
        [
          "16-17",
          "[[/bestiary/beast/spectre|Призрак]]"
        ],
        [
          "18-19",
          "[[/bestiary/beast/devourer|Пожиратель]]"
        ],
        [
          "18 и выше",
          "[[/bestiary/beast/totenmaske|Тотемная маска]]"
        ],
        [
          "20 и выше",
          "[[/bestiary/beast/mohrg|Морг]]"
        ]
      ]
    }
  ],
  "target": "один труп"
});
