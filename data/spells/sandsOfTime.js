// Пески Времени (Sands Of Time) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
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
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы временно стареете цель, немедленно продвигая ее к следующей возрастной категории. Цель немедленно получает возрастные штрафы к [[/ability/strength|Силе]], [[/ability/dexterity|Ловкости]] и [[/ability/constitution|Выносливости]] для своей новой возрастной категории, но не получает бонусы для этой категории. Существо, чей возраст неизвестен, рассматривается, как если бы заклинание переводит его в средний возраст. Нестареющие или бессмертные существа невосприимчивы к этому заклинанию.\nЕсли вы накладываете это на объект, конструкцию или существо, оно получает 3d6 пунктов урона + 1 пункт за уровень заклинателя (максимум +15), когда время выветривается и разъедает его. Эта версия заклинания имеет мгновенное время действия.",
  "duration": "10 минут/1 УЗ или мгновенное (см. текст)",
  "kind": "spell",
  "nameEn": "Sands Of Time",
  "nameRu": "Пески Времени",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель временно стареет.",
  "slug": "sandsOfTime",
  "spellResistance": 1,
  "target": "существо или объект которого коснулись"
});
