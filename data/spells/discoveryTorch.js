// Факел Путешественника (Discovery Torch) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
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
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    }
  ],
  "components": "С, Ж",
  "description": "Предмет, которого вы коснулись излучает 20-футовый радиус яркого света. Эффект выглядит как обычное пламя, но не создает тепла и не использует кислород. Союзники в области этого света получают +2 бонус к проверкам [[/skill/perception|Внимания]] и [[/skill/senseMotive|Проницательности]], а также при проверке [[/skill/knowledge|Знаний]] на опознания монстров, которые также находятся в области, и их особых способностей и уязвимостей.\nКогда [[/class/inquisitor|инквизитор]] разыгрывает это заклинание, излучение света удваивается (излучение радиусом 40 футов), пока у этого [[/class/inquisitor|инквизитора]] действует приговор.\nЗаклинания света противостоят и рассеивают заклинания тьмы равного или более низкого уровня.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Discovery Torch",
  "nameRu": "Факел Путешественника",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Предмет, которого вы коснулись излучает 20-футовый радиус света, дающий бонус к Вниманию и Проницательности.",
  "slug": "discoveryTorch",
  "spellResistance": 0,
  "subSchool": "свет",
  "target": "предмет которого коснулись"
});
