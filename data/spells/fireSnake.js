// Огненная змея (Fire Snake) — spells
addEntry("spells", {
  "area": "см. текст",
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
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
      "alias": "magus",
      "level": 5,
      "name": "Колдун"
    },
    {
      "alias": "occultist",
      "level": 5,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (змеиная чешуя)",
  "description": "Вы создаете извилистую линию пламени, которую вы можете сформировать по своему желанию. Огненная змея влияет на один 5-футовый квадрат за уровень заклинателя, и каждый квадрат должен быть смежным с предыдущим, начиная от вас. Огненная змея не может выходить за пределы своей максимальной дальности. Существа на пути огненной змеи получают 1d6 пунктов урона от огня за уровень заклинателя (максимум 15d6).",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Fire Snake",
  "nameRu": "Огненная змея",
  "range": "60 футов",
  "savingThrow": "Реакции 1/2 урона",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    }
  ],
  "shortDescription": "Создает звеевидный путь огня длиной 5 футов/уровень, который наносит 1d6/уровень урона от огня.",
  "slug": "fireSnake",
  "spellResistance": 1,
  "subSchool": "огонь"
});
