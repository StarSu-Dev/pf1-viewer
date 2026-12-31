// Защитный Вал (Rampart) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 7,
      "name": "Друид"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (горсть земли)",
  "description": "Вы создаете массивный вал из плотно утрамбованой земли и камня толщиной 5 футов. Вал не может быть сотворен так, чтобы он занимал то же пространство, что и другое существо или объект. Каждый 5-футовый участок вала имеет твердость 0 и 180 единиц здоровья. Участок вала, количество очков жизни которого падает до 0, разрушен. Если существо пытается прорваться через вал с помощью одной атаки, СЛ для проверки [[/ability/strength|Силы]] - 60. Существо может перелезть через вал с помощью проверки [[/skill/climb|Лазания]] СЛ 20.",
  "duration": "мгновенное",
  "effect": "линия 10-футовой земляной стены, длиной до 10 футов/2 УЗ или круг радиусом до 3 футов + 1 фут/1 УЗ",
  "kind": "spell",
  "nameEn": "Rampart",
  "nameRu": "Защитный Вал",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "schools": [
    {
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    }
  ],
  "shortDescription": "Создает земляной барьер толщиной 5 футов.",
  "slug": "rampart",
  "spellResistance": 0,
  "subSchool": "созидание,земля"
});
