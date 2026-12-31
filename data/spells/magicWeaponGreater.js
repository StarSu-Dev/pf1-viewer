// Волшебное оружие, высшее (Magic Weapon, Greater) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 3,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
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
      "alias": "magus",
      "level": 3,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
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
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р/СФ (толченая известь и уголь)",
  "description": "Оружие получает бонус +1 (усиление) за 4 УЗ (максимум +5) к атакам и урону. Он не складывается с бонусом к атакам от искусно сделанного оружия. Это не позволяет оружию преодолевать СУ, кроме СУ/магия. Вы не можете наложить это заклинание на естественное оружие вроде кулака (см. волшебный клык). Кулаки монаха считаются оружием, и к ним это заклинание применимо.\nВы также можете наложить это заклинание на боеприпасы, заколдовав до 50 стрел, болтов или ядер для пращи. Все они должны быть одного типа и сложены вместе (в одном колчане, например); после попадания или промаха они теряют магию. С точки зрения этого заклинания сюрикены считаются боеприпасом, а не метательным оружием.",
  "duration": "1 час/1 УЗ",
  "kind": "spell",
  "nameEn": "Magic Weapon, Greater",
  "nameRu": "Волшебное оружие, высшее",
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
  "shortDescription": "Дает оружию +1 (усиление)/4 УЗ (макс. +5).",
  "slug": "magicWeaponGreater",
  "spellResistance": 2,
  "target": "один предмет оружия или 50 единиц боеприпасов (кучно собранных на момент сотворения заклинания)"
});
