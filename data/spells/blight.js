// Увядание (Blight) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 4,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Это заклинание повреждает одно растение любого размера, нанося 1d6 урона за УЗ (максимум 15d6). Растение может пройти испытание Стойкости, чтобы уменьшить урон от увядания вдвое. Если растение является обычным (не чудовищем), оно не получает шанса пройти испытание, немедленно вянет и умирает. На почву и другие растения вокруг заклинание не влияет.",
  "duration": "мгновенно",
  "kind": "spell",
  "nameEn": "Blight",
  "nameRu": "Увядание",
  "range": "касание",
  "savingThrow": "Стойкости 1/2 урона; см. текст",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Заставляет растение вянуть, наносит растению-чудовищу 1d6 урона/У3.",
  "slug": "blight",
  "spellResistance": 1,
  "target": "растение (которого коснулись)"
});
