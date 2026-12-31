// Создание нежити (Create Undead) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 час",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "spiritualist",
      "level": 6,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 6,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р (глиняный горшочек с могильной землей и оникс стоимостью хотя бы 50 зм за каждую КЗ создаваемой нежити)",
  "description": "Это усиленная версия заклинания [[/spell/animateDead|оживить мертвецов]]. С его помощью вы направляете в труп негативную энергию, чтобы создать могущественную нежить: упыря, вурдалака, мумию или морга. Тип нежити, которую вы можете сотворить, зависит от вашего УЗ, как показано на таблице ниже.\n{{TABLE:0}}\nЕсли вы хотите, то можете создать менее могущественную нежить, чем позволяет ваш УЗ. Новая нежить не находится под вашим контролем. Если у вас есть иные средства управления ею, вы можете попробовать применить их сразу после создания. Это заклинание можно творить только ночью.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Create Undead",
  "nameRu": "Создание нежити",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Создает упырей, вурдалаков, мумий или моргов из останков.",
  "slug": "createUndead",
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
          "11 или ниже",
          "[[/bestiary/beast/ghoul|Упырь]]"
        ],
        [
          "12-14",
          "[[/bestiary/beast/ghast|Вурдалак]]"
        ],
        [
          "15-17",
          "[[/bestiary/beast/mummy|Мумия]]"
        ],
        [
          "15 и выше",
          "[[/bestiary/beast/cryptThing|Тварь из склепа]]"
        ],
        [
          "18 и выше",
          "[[/bestiary/beast/mohrg|Морг]]"
        ]
      ]
    }
  ],
  "target": "один труп"
});
