// Волшебный камень (Magic Stone) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы заколдовываете до трех камешков размером с ядра для пращи, так что они сильнее бьют, если их метнуть. Их можно метать руками (шаг дистанции 20 футов) или из пращи, используя их в качестве ядер (шаг дистанции 50 футов). Это заклинание дает камешкам бонус +1 (усиление) к атакам и урону; при попадании каждый из них наносит 1d6+1 урона (включая бонус усиления), или 2d6+2 урона нежити.",
  "duration": "30 минут или пока не сработает",
  "kind": "spell",
  "nameEn": "Magic Stone",
  "nameRu": "Волшебный камень",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Три камня получают +1 к атакам и наносят 1d6+1 урона.",
  "slug": "magicStone",
  "spellResistance": 2,
  "target": "до трех камешков (которых коснулись)"
});
