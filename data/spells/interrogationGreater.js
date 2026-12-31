// Допрос, Высший (Interrogation, Greater) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы подвергаете сомнению слова цели, и спрашиваете под угрозой магической боли. Вы можете задать один вопрос на уровень заклинателя. Цель может либо ответить на вопрос, либо получить 1d4 пунктов урона плюс ваш бонус [[/ability/wisdom|Мудрости]]. Цель не обязана отвечать правдиво, но угроза боли дает ей -4 штраф на проверки [[/skill/bluff|Блефа]], чтобы убедить вас, если цель лжет.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Interrogation, Greater",
  "nameRu": "Допрос, Высший",
  "range": "касание",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель отвечает на большее количество вопросов или страдает от большей боли.",
  "slug": "interrogationGreater",
  "spellResistance": 1,
  "subSchool": "зло,боль",
  "target": "живое существо (которого коснулись)"
});
