// Призыв чудовища IX (Summon Monster IX) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "arcanist",
      "level": 9,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 9,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 9,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 9,
      "name": "Жрец"
    },
    {
      "alias": "oracle",
      "level": 9,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 9,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 9,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф/СФ (сумочка и свечка)",
  "description": "Это заклинание позволяет призвать экстрапланарное существо (обычно потустороннее, элементаля или волшебного зверя с иного плана). Оно появляется там, где вы укажете, и немедленно начинает действовать в ваш ход: нападает на ваших противников как умеет.\nЕсли вы способны с ним общаться, то можете приказать не драться, драться с определенным противником или производить иные действия. Заклинание позволяет призвать существо из списка 9 круга или 1d3 существ одного вида из списка 8 круга или 1d4+1 существ одного вида из списка любого более низкого круга в таблице. При каждом сотворении заклинания вы сами выбираете, кого из списка призывать.\nПризванное существо не может призывать других, а также пользоваться средствами для телепортации или путешествия между планами. Нельзя призвать существо в среду, где оно нежизнеспособно.\nПризванные существа не могут использовать заклинания и псевдозаклинания, воспроизводящие чары с дорогими реагентами (например, [[/spell/wish|желание]]).\nЕсли вы призываете одно из существ со стихийным или мировоззренческим подтипом, это заклинание призывания получает соответствующий дескриптор.\nСущества из таблицы «Призыв чудовища», помеченные звездочкой, призываются либо с шаблоном [[/bestiary/appendix/simpleTemplates?menu=celestial|«небожитель»]] (если вы добрый), либо [[/bestiary/appendix/simpleTemplates?menu=fiendish|«бестия»]] (если вы злой).\nЕсли вы нейтральны, то можете выбрать, какой из шаблонов применять. Существа, помеченные звездочкой, всегда имеют такое же мировоззрение, как вы. Заклинание при этом получает соответствующие вашему мировоззрению дескрипторы.\n{{TABLE:0}}\n{{TABLE:1}}\n{{TABLE:2}}\n{{TABLE:3}}\n{{TABLE:4}}\n{{TABLE:5}}\n{{TABLE:6}}\n{{TABLE:7}}\n{{TABLE:8}}",
  "duration": "1 раунд/1 УЗ (П)",
  "effect": "одно призванное существо из списка 9 круга или 1d3 призванных существ из списка 8 круга или 1d4+1 призванных существ из списка любого более низкого круга",
  "kind": "spell",
  "nameEn": "Summon Monster IX",
  "nameRu": "Призыв чудовища IX",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Призывает существо, которое будет сражаться на вашей стороне.",
  "slug": "summonMonsterIX",
  "spellResistance": 0,
  "subSchool": "призывание",
  "tables": [
    {
      "headers": [
        "1 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/viper|Гадюка (змея)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/dolphin|Дельфин]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/fireBeetle|Жук-светляк]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/eagle|Орел]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/pony|Пони (лошадь)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direRat|Свирепая крыса]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/dog|Собака]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/poisonFrog|Ядовитая лягушка]]*",
          "-"
        ]
      ]
    },
    {
      "headers": [
        "2 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/wolf|Волк]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/giantFrog|Гигантская лягушка]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/giantCentipede|Гигантская многоножка]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/workerGiantAnt|Гигантский муравей, рабочий]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/giantSpider|Гигантский паук]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/hyena|Гиена]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/goblinDog|Гоблинова собака]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/squid|Кальмар]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/lemure|Лемур (дьявол)]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/horse|Лошадь]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/octopus|Осьминог]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elemental|Элементаль]] (небольшой)",
          "Стихийный**"
        ]
      ]
    },
    {
      "headers": [
        "3 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/shark|Акула]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/lanternArchon|Архон-светоч]]",
          "Добрый, Принипиальный"
        ],
        [
          "[[/bestiary/beast/monitorLizard|Варан (ящерица)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/cheetah|Гепард]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/giantAnt|Гигантский муравей, солдат]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/dretch|Дретч (демон)]]",
          "Хаотичный, Злой"
        ],
        [
          "Зубр (стадное животное)*",
          "-"
        ],
        [
          "[[/bestiary/beast/boar|Кабан]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/crocodile|Крокодил]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/leopard|Леопард (кошка)]]*",
          "-"
        ],
        [
          "Примат*",
          "-"
        ],
        [
          "[[/bestiary/beast/wolverine|Росомаха]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direBat|Свирепая летучая мышь]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/constrictorSnake|Удав]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/electricEel|Электрический угорь]]*",
          "-"
        ]
      ]
    },
    {
      "headers": [
        "4 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/hellHound|Адская гончая]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/houndArchon|Архон-гончая]]",
          "Добрый, Принципиальный"
        ],
        [
          "[[/bestiary/beast/bison|Бизон (стадное животное)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/giantWasp|Гигантская оса]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/droneGiantAnt|Гигантский муравей, трутень]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/giantScorpion|Гигантский скорпион]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/deinonychus|Дейноних (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/lion|Лев]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/grizzlyBear|Медведь гризли]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/mephit|Мефит]] (любой)",
          "Стихийный**"
        ],
        [
          "[[/bestiary/beast/rhinoceros|Носорог]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/pteranodon|Птеранодон (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direWolf|Свирепый волк]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direBoar|Свирепый кабан]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direApe|Свирепый примат]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elemental|Элементаль]] (средний)",
          "Стихийный**"
        ]
      ]
    },
    {
      "headers": [
        "5 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/ankylosaurus|Анкилозавр (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/babau|Бабау (демон)]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/beardedDevil|Бородатый дьявол]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/bralani|Бралани (азата)]]",
          "Добрый, Хаотичный"
        ],
        [
          "[[/bestiary/beast/giantMorayEel|Гигантская мурена (угорь)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/xill|Зилла]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/kyton|Кайтон]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/orca|Косатка (дельфин)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/salamander|Саламандра]]",
          "Злой"
        ],
        [
          "[[/bestiary/beast/direLion|Свирепый лев]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/woollyRhinoceros|Шерстистый носорог]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elemental|Элементаль]] (крупный)",
          "Стихийный**"
        ]
      ]
    },
    {
      "headers": [
        "6 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/giantOctopus|Гигантский осьминог]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/lillend|Лилленд (азата)]]",
          "Добрый, Хаотичный"
        ],
        [
          "[[/bestiary/beast/invisibleStalker|Невидимый охотник]]",
          "Воздушный"
        ],
        [
          "[[/bestiary/beast/direBear|Свирепый медведь]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direTiger|Свирепый тигр]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elephant|Слон]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/succubus|Суккуб (демон)]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/shadowDemon|Теневой демон]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/triceratops|Трицератопс (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elasmosaurus|Эласмозавр (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elemental|Элементаль]] (огромный)",
          "Стихийной**"
        ],
        [
          "[[/bestiary/beast/erinyes|Эриния (дьявол)]]",
          "Злой, Принципиальный"
        ]
      ]
    },
    {
      "headers": [
        "7 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/bebilith|Бебилит]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/brachiosaurus|Брахиозавр (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/vrock|Врак (демон)]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/giantSquid|Гигантский кальмар]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/boneDevil|Костяной дьявол]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/mastodon|Мастодонт (слон)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/roc|Птица Рух]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direShark|Свирепая акула]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/direCrocodile|Свирепый крокодил]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/tyrannosaurus|Тираннозавр (динозавр)]]*",
          "-"
        ],
        [
          "[[/bestiary/beast/elemental|Элементаль]] (высший)",
          "Стихийный**"
        ]
      ]
    },
    {
      "headers": [
        "8 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/hezrou|Хезроу (демон)]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/barbedDevil|Шипастый дьявол]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/elemental|Элементаль]] (древний)",
          "Стихийный**"
        ],
        [
          "* Это существо имеет шаблон [[/bestiary/appendix/simpleTemplates?menu=celestial|«небожитель»]], если вы добрый, или [[/bestiary/appendix/simpleTemplates?menu=fiendish|«бестия»]], если вы злой; если вы нейтральны, то можете выбрать любой из двух."
        ],
        [
          "** В зависимости от вида существа, включая водяной, воздушный, земляной, огненный или холодный подтипы."
        ]
      ]
    },
    {
      "headers": [
        "9 круг",
        "Подтип"
      ],
      "rows": [
        [
          "[[/bestiary/beast/astralDeva|Астральный дэва (ангел)]]",
          "Добрый"
        ],
        [
          "[[/bestiary/beast/trumpetArchon|Архон-глашатай]]",
          "Добрый, Принципиальный"
        ],
        [
          "[[/bestiary/beast/ghaele|Гаэль (азата)]]",
          "Добрый, Хаотичный"
        ],
        [
          "[[/bestiary/beast/glabrezu|Глабрезу (демон)]]",
          "Злой, Хаотичный"
        ],
        [
          "[[/bestiary/beast/iceDevil|Ледяной дьявол]]",
          "Злой, Принципиальный"
        ],
        [
          "[[/bestiary/beast/nalfeshnee|Нальфешни (демон)]]",
          "Злой, Хаотичный"
        ],
        [
          "* Это существо имеет шаблон [[/bestiary/appendix/simpleTemplates?menu=celestial|«небожитель»]], если вы добрый, или [[/bestiary/appendix/simpleTemplates?menu=fiendish|«бестия»]], если вы злой; если вы нейтральны, то можете выбрать любой из двух."
        ],
        [
          "** В зависимости от вида существа, включая водяной, воздушный, земляной, огненный или холодный подтипы."
        ]
      ]
    }
  ]
});
