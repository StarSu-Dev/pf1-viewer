// Полярная полночь (Polar midnight) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 9,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 9,
      "name": "Друид"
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
      "alias": "shaman",
      "level": 9,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы погружаете область в зверский холод арктической ночи. Освещение падает на два шага (простая темнота, а не в сверхъестественная), и все существа в области получают 5d6 пунктов урона холодом и 1d6 пунктов урона [[/ability/dexterity|Ловкости]] в раунд. Успешное испытание Стойкости каждый раунд сводит на нет урон [[/ability/dexterity|Ловкости]], но не урон от холода. Любое существо, которое не движется в свой ход, оказывается в ледяной оболочке, эквивалентной [[/spell/wallOfIce|стене льда]], беспомощно и не может дышать. Трупы в этом районе дольше 1 раунда превращаются в твердый лед; чтобы оживить ледяной труп требуется [[/spell/trueResurrection|истинное воскрешение]], [[/spell/miracle|чудо]] или [[/spell/wish|желание]]. В качестве действия перемещения вы можете перемещать область воздействия на 10 футов в любом направлении.",
  "duration": "1 раунд/уровень",
  "effect": "облако радиусом 30 футов",
  "kind": "spell",
  "nameEn": "Polar midnight",
  "nameRu": "Полярная полночь",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости частично",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Холодная тьма парализует и наносит урон.",
  "slug": "polarMidnight",
  "spellResistance": 1,
  "subSchool": "холод,тьма"
});
