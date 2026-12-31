// Щит укрепления (Shield of Fortification) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы создаете магический барьер, защищающий жизненно важные области цели. Когда цель поражена критическим ударом или атакой исподтишка, есть 25% шанс, что критический удар или атака исподтишка отменяется, а вместо этого урон наносится как обычно. Это преимущество не суммируется с другими эффектами, которые могут превратить критические удары или атаки исподтишка в обычные атаки, такими как особая способность брони [[/magicItems/armor|укрепленный]].",
  "duration": "1 минута/УЗ",
  "kind": "spell",
  "nameEn": "Shield of Fortification",
  "nameRu": "Щит укрепления",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Цель получает 25% шанс рассматривать критические удары и атаки исподтишка как обычные удары.",
  "slug": "shieldOfFortification",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
