// Разрушительное оружие (Disrupting Weapon) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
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
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание делает одно оружие ближнего боя особенно опасным для нежити. Любая нежить с количеством КЗ, равным вашему УЗ или меньшим, которую ударили таким оружием, должна пройти испытание Воли и в случае провала немедленно рассыпаться в прах. УкМ нежити при этом не применяется.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Disrupting Weapon",
  "nameRu": "Разрушительное оружие",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно, предмет); см. текст",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Позволяет оружию ближнего боя уничтожать нежить.",
  "slug": "disruptingWeapon",
  "spellResistance": 2,
  "target": "один предмет оружия ближнего боя (которого коснулись)"
});
