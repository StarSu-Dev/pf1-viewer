// Ускорение Яда (Accelerate Poison) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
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
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (шип)",
  "description": "Вы ускоряете действие яда в цели. Если яд обычно имеет скрытый (инкубационный) период, его действие начинается немедленно. Если яд не имеет скрытого (инкубационного) периода, его частота удваивается, что требует двух проверок и двойного нанесения урона за раунд или минуту, хотя его продолжительность уменьшается вдвое. Ускоренный яд не меняет условия лечения от отравления. Если цель поражена более чем одним ядом, вы можете выбрать, какой из них будет затронут, если вы применили яд; в противном случае случайным образом определите, какой яд затронут.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Accelerate Poison",
  "nameRu": "Ускорение Яда",
  "range": "касание",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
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
  "shortDescription": "Ускоряет целенаправленное появление яда.",
  "slug": "acceleratePoison",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
