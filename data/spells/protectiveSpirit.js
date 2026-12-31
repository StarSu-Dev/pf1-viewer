// Защитный Дух (Protective Spirit) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Защитный дух - это невидимая, бессмысленная, бесформенная сила, которая витает вокруг вас, защищая вас от неожиданных атак. Когда существо совершает атаку против вас, защитный дух немедленно атакует, используя ваш базовый модификатор атаки и ваш модификатор [[/ability/dexterity|Ловкости]]. При успешном попадании дух не наносит урона, но существо пропускает внеочередную атаку. Защитный дух может защищать от нескольких внеочередных атак, равных вашему бонусу [[/ability/dexterity|Ловкости]] (минимум 1) за раунд.\nЗащитный дух занимает ваше пространство и движется вместе с вами. Он не может быть атакован физическими атаками, ему не может быть нанесен вред, кроме как [[/spell/dispelMagic|Рассеиванием Магии]], [[/spell/disintegrate|Дезинтеграцией]], [[/magicItem/sphereOfAnnihilation|Сферой Аннигиляции]] или [[/magicItem/cancellation|Скипетром Отмены]]. КД защитного духа от касательных атак - 10 + ваш модификатор [[/ability/dexterity|Ловкости]].",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Protective Spirit",
  "nameRu": "Защитный Дух",
  "range": "на себя",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Защищает от внеочередных атак.",
  "slug": "protectiveSpirit",
  "spellResistance": 3,
  "subSchool": "созидание",
  "target": "вы сами"
});
