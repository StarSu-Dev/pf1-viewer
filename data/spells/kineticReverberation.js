// Кинетическое Эхо (Kinetic Reverberation) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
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
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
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
  "components": "С, Ж, Р (сок каучукового дерева)",
  "description": "Это заклинание преобразует импульс и силу от атак ближнего боя, направленных против цели заклинания, отражая их обратно на оружие атакующего. После успешной рукопашной атаки против цели атакующий должен выполнить проверку Стойкости используемого оружия. Если оружие не проходит испытание, оно получает урон, равный урону, нанесенному цели. Существа, использующие естественные атаки или невооруженные удары, не затрагиваются этим заклинанием.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Kinetic Reverberation",
  "nameRu": "Кинетическое Эхо",
  "range": "касание",
  "savingThrow": "Стойкость отменяет (предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Направляет силу атаки противника обратно в его оружие.",
  "slug": "kineticReverberation",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
