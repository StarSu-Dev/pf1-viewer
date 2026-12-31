// Переменчивые Ветра (Fickle Winds) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 5,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "description": "Вы создаете подвижный цилиндр ветра, охватывающий каждую цель заклинания и защищающий их как [[/spell/windWall|стена ветра]], но никак не мешающая им. Например, стрелы и болты пущенные в цели защищённые цилиндром ветра отклоняются вверх и промахиваются, но собственные стрелы или болты целей проходят сквозь стену, как если бы ее там не было.\nБольшое существо считается как 4 средних существа с целью определить, сколько целей вы можете защитить заклинанием; огромное существо считается как 8, гигантское существо как 16 и колоссальное существо как 32. Это заклинание не имеет эффекта в пределах области заклинаний более высокого круга ветра или погоды.",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Fickle Winds",
  "nameRu": "Переменчивые Ветра",
  "savingThrow": "нет (см. текст)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "wuXingWood",
      "name": "Школа дерева",
      "type": "У-син"
    }
  ],
  "shortDescription": "Стена ветра избирательно блокирует атаки.",
  "slug": "fickleWinds",
  "spellResistance": 1,
  "subSchool": "воздух",
  "target": "одно или несколько Средних существ/1 УЗ, все в пределах 30 футов друг от друга"
});
