// Телепортация предмета (Teleport Object) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 7,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Это заклинание работает также, как телепортация, но перемещает предмет, а не вас. Существ и магические эффекты телепортировать таким образом нельзя. При желании предмет вместо этого можно отправить на Эфирный план. В этом случае место, с которого он был туда отправлен, остается слабо магическим, пока предмет не вернут назад. Удачное применение рассеивания магии на эту точку возвращает предмет обратно.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Teleport Object",
  "nameRu": "Телепортация предмета",
  "range": "касание",
  "savingThrow": "Воли отменяет (предмет)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Аналог телепортации, но действует на предмет.",
  "slug": "teleportObject",
  "spellResistance": 1,
  "subSchool": "телепортация",
  "target": "один предмет (которого коснулись) весом до 50 фунтов/1 УЗ и объемом до 3 куб. футов/1 УЗ"
});
