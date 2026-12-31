// Призыв чудовища III (Summon Monster III) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 3,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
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
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф/СФ (сумочка и свечка)",
  "description": "Это заклинание позволяет призвать экстрапланарное существо (обычно потустороннее, элементаля или волшебного зверя с иного плана). Оно появляется там, где вы укажете, и немедленно начинает действовать в ваш ход: нападает на ваших противников как умеет.\nЕсли вы способны с ним общаться, то можете приказать не драться, драться с определенным противником или производить иные действия. Заклинание позволяет призвать существо из списка 3 круга или 1d3 существ одного вида из списка 2 круга или 1d4+1 существ одного вида из списка 1 круга в таблице. При каждом сотворении заклинания вы сами выбираете, кого из списка призывать.\nПризванное существо не может призывать других, а также пользоваться средствами для телепортации или путешествия между планами. Нельзя призвать существо в среду, где оно нежизнеспособно.\nПризванные существа не могут использовать заклинания и псевдозаклинания, воспроизводящие чары с дорогими реагентами (например, [[/spell/wish|желание]]).\nЕсли вы призываете одно из существ со стихийным или мировоззренческим подтипом, это заклинание призывания получает соответствующий дескриптор.\nСущества из таблицы «Призыв чудовища», помеченные звездочкой, призываются либо с шаблоном [[/bestiary/appendix/simpleTemplates?menu=celestial|«небожитель»]] (если вы добрый), либо [[/bestiary/appendix/simpleTemplates?menu=fiendish|«бестия»]] (если вы злой).\nЕсли вы нейтральны, то можете выбрать, какой из шаблонов применять. Существа, помеченные звездочкой, всегда имеют такое же мировоззрение, как вы. Заклинание при этом получает соответствующие вашему мировоззрению дескрипторы.\n{{TABLE:0}}\n{{TABLE:1}}\n{{TABLE:2}}",
  "duration": "1 раунд/1 УЗ (П)",
  "effect": "одно призванное существо из списка 3 круга или 1d3 призванных существ из списка 2 круга или 1d4+1 призванных существ из списка 1 круга",
  "kind": "spell",
  "nameEn": "Summon Monster III",
  "nameRu": "Призыв чудовища III",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Призывает существо, которое будет сражаться на вашей стороне.",
  "slug": "summonMonsterIII",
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
