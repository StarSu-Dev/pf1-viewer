// Аспект Ужаса (Frightful Aspect) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 8,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 8,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 8,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 8,
      "name": "Друид"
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
      "alias": "psychic",
      "level": 8,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (шкура жабы)",
  "description": "Вы становитесь большой и ужасной версией себя. Вы становитесь крупного размера и приобретаете особенности, которые ужасают ваших врагов. Вы получаете следующие способности: бонус +6 (размер) к [[/ability/strength|Силе]], бонус +4 (размер) к [[/ability/constitution|Выносливости]], +6 бонус естественной брони, СУ 10/магия и УкМ, равную 10 + половина вашего УЗ. Вы также излучаете ауру радиусом 30 футов. Враги внутри ауры потрясены. Каждый раз, когда существо, потрясенное аурой, попадает по вам рукопашной атакой, это существо становится испуганным на 1d4 раундов и по окончанию этого времени существо больше не подвергается эффекту этой ауры. Эффект ауры - это эффект страха, влияющий на разум.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Frightful Aspect",
  "nameRu": "Аспект Ужаса",
  "range": "на себя",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Вы становитесь Крупного размера и приобретаете черты, которые ужасают ваших врагов.",
  "slug": "frightfulAspect",
  "spellResistance": 3,
  "subSchool": "полиморф",
  "target": "вы сами"
});
