// Гидравлический Толчок (Hydraulic Push) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы вызываете быстрый поток воды, который опрокидывает и накрывает одно существо или квадрат. Вы можете использовать этот поток воды, как Таран против любого существо или предмета. Ваш МБМ для этого Тарана равен вашему уровню заклинателя плюс ваш модификатор [[/ability/intelligence|Интеллекта]], [[/ability/wisdom|Мудрости]] или [[/ability/charisma|Харизмы]], в зависимости от того, что выше. Этот маневр не провоцирует внеочередную атаку. Гидравлический Толчок гасит любые обычные огни на существе, объекте или в одном 5-футовом квадрате, на который оно направлено. Волшебные огни не затронуты.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Hydraulic Push",
  "nameRu": "Гидравлический Толчок",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "water",
      "name": "Школа воды",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingWater",
      "name": "Школа воды",
      "type": "У-син"
    }
  ],
  "shortDescription": "Волна водяного тарана несется на врага.",
  "slug": "hydraulicPush",
  "spellResistance": 1,
  "subSchool": "вода",
  "target": "одно существо или предмет"
});
