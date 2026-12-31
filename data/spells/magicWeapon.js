// Волшебное оружие (Magic Weapon) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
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
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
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
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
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
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Оружие получает бонус +1 (усиление) к атакам и урону. Он не складывается с бонусом +1 к атакам от искусно сделанного оружия. Вы не можете наложить это заклинание на естественное оружие вроде кулака (см. волшебный клык). Кулаки монаха считаются оружием, и к ним это заклинание применимо.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Magic Weapon",
  "nameRu": "Волшебное оружие",
  "range": "касание",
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
  "shortDescription": "Дает оружию бонус +1.",
  "slug": "magicWeapon",
  "spellResistance": 2,
  "target": "один предмет оружия (которого коснулись)"
});
