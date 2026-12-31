// Кровавые Когти (Bloody Claws) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 4,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Вы даете существу возможность наносить урон кровотечением при естественных атаках, если атака наносит рубящий или колющий урон. Этот урон от кровотечения для каждой атаки равен половине вашего уровня заклинателя (ограничен максимальным уроном при этой атаке), хотя урон от кровотечения не складывается. Когда две или более атаки наносят урон, кровотечение получает атака с худшим результатом.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Bloody Claws",
  "nameRu": "Кровавые Когти",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит урон кровотечением естественными атаками.",
  "slug": "bloodyClaws",
  "spellResistance": 2,
  "target": "живое существо (которого коснулись)"
});
