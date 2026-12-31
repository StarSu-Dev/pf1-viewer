// Тошнотворная тропа (Nauseating Trail) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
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
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "magus",
      "level": 3,
      "name": "Колдун"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р (тухлое яйцо или капустный лист)",
  "description": "Цель источает зловонные пары, заполняющие ее пространство. Пары не затмевают зрение, но вызывают [[/conditions?scroll=nauseated|тошноту]] у существ, как [[/spell/stinkingCloud|смрадное облако]]. Цель невосприимчива к этим парам. Эти испарения сохраняются по мере движения существа, заполняя каждую клетку, через которую оно проходит, пока не заполнит количество клеток, равное 4 x ваш УЗ - если вы пройдете больше клеток, чем это число, клетки, превышающие это число, не будут заполнены парами. Каждое существо, которое входит или заканчивает свой ход в области, заполненной этими парами, должно преуспеть в испытании Стойкости, иначе его будет [[/conditions?scroll=nauseated|тошнить]], пока оно остается в квадрате и в течение 1d4+1 раундов после того, как оно покинет его.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Nauseating Trail",
  "nameRu": "Тошнотворная тропа",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет и Стойкости отменяет (см. текст)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Существо оставляет за собой след из зловонных квадратов облаков.",
  "slug": "nauseatingTrail",
  "spellResistance": 0,
  "subSchool": "созидание,яд",
  "target": "одно существо-доброволец"
});
