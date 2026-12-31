// Божественный перенос (Divine Transfer) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "paladin",
      "level": 3,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж",
  "description": "Одним касанием вы переносите на цель часть своей жизненной эссенции, передавая ей свои ПЗ и решимость. Когда вы прикасаетесь к цели, вы можете передать цели количество ПЗ, равное вашему показателю [[/ability/constitution|Выносливости]]. Эти ПЗ исцеляют цель, но не могут поднять ПЗ выше максимального значения. Кроме того, цель получает СУ/зло, равное вашему бонусу [[/ability/charisma|Харизмы]] (если есть), на время действия заклинания.",
  "duration": "мгновенное + 1 раунд/1 УЗ (см. текст)",
  "kind": "spell",
  "nameEn": "Divine Transfer",
  "nameRu": "Божественный перенос",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Перенесите очки жизни и дайте СУ/зло целевому существу.",
  "slug": "divineTransfer",
  "spellResistance": 2,
  "target": "живое существо (которого коснулись)"
});
