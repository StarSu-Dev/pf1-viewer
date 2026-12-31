// Призрачная кровь (Phantom Blood) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 1,
      "name": "Алхимик"
    },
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
      "alias": "investigator",
      "level": 1,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы укрепляете свою жизненную энергию. Если потеря ПЗ в конце временного эффекта, изменяющего вашу [[/ability/constitution|Выносливость]] (такого как ярость [[/class/barbarian|варвара]] или кровавое неистовство [[/class/bloodrager|кровавой ярости]]), приведет к тому, что вы потеряете сознание или умрете, вы получите временные ПЗ, равные вашему уровню заклинателя (максимум 10). Каждое применение этого заклинания дает вам временные ПЗ только один раз.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Phantom Blood",
  "nameRu": "Призрачная кровь",
  "range": "на себя",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Получите временные ПЗ, если потеря Вын делает вас без сознания или убивает.",
  "slug": "phantomBlood",
  "spellResistance": 3,
  "target": "вы сами"
});
