// Ремонт (Make Whole) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "10 минут",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание работает так же, как починка, но восстанавливает 1d6 П3 за единицу УЗ, если применить его к предмету или конструкции (максимум 5d6).\nС помощью ремонта можно чинить уничтоженные волшебные предметы (у которых осталось 0 или меньше пунктов прочности), а также восстанавливать их волшебные свойства, если ваш УЗ хотя бы вдвое выше, чем УЗ предмета.\nТаким образом нельзя чинить предметы с зарядами (вроде жезлов) и одноразовые предметы (вроде зелий и свитков). Если применять ремонт к конструкции, то заклинание автоматически преодолевает любую ее невосприимчивость к магии.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Make Whole",
  "nameRu": "Ремонт",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Чинит сломанный предмет.",
  "slug": "makeWhole",
  "spellResistance": 2,
  "target": "один предмет объемом до 10 куб. футов/1 УЗ или одна конструкция любого размера"
});
