// Перезаряжающие Руки (Reloading Hands) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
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
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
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
  "components": "С, Ж",
  "description": "Один раз за раунд фантомные руки заряжают одно оружие дальнего боя или огнестрельное оружие созданными боеприпасами. Этот боеприпас считается магическим для преодоления снижения урона и атакуют бестелесных существ, но является стандартными для своего типа (обычная пуля или шарики и черный порошок в случае огнестрельного оружия). Сотворенные боеприпасы перестают существовать через 1 раунд после того, как они разряжены с оружия, или по истечении срока действия, в зависимости от того, что наступит раньше.",
  "duration": "1 раунд/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Reloading Hands",
  "nameRu": "Перезаряжающие Руки",
  "range": "касание",
  "savingThrow": "Воля отменяет (безвредно, предмет)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Заряжает один выстрел в ваше оружие каждый раунд.",
  "slug": "reloadingHands",
  "spellResistance": 2,
  "subSchool": "создание",
  "target": "метательное оружие которого коснулись"
});
