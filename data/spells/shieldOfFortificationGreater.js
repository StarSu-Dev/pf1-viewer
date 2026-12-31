// Щит укрепления, высший (Shield of Fortification, Greater) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 3,
      "name": "Паладин"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы создаете магический барьер, защищающий жизненно важные области цели. Когда цель поражена критическим ударом или атакой исподтишка, есть 50% шанс, что критический удар или атака исподтишка отменяется, а вместо этого урон наносится как обычно. Это преимущество не суммируется с другими эффектами, которые могут превратить критические удары или атаки исподтишка в обычные атаки, такими как особая способность брони [[/magicItems/armor|укрепленный]].",
  "duration": "1 минута/УЗ",
  "kind": "spell",
  "nameEn": "Shield of Fortification, Greater",
  "nameRu": "Щит укрепления, высший",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Цель получает 50% шанс рассматривать критические удары и атаки исподтишка как обычные удары.",
  "slug": "shieldOfFortificationGreater",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
