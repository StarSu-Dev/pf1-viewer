// Прикосновение возгорания (Touch Of Combustion) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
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
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Ваша успешная ближняя касательная атака заставляет цель воспламениться сильным взрывом пламени, нанося 1d6 пунктов урона огнем. Если цель проваливает испытание, она также загорается. Если цель загорелась, в первом раунде после этого соседние с ней существа (включая вас) должны преуспеть в испытании Реакции или получить 1d4 пунктов урона от огня.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Touch Of Combustion",
  "nameRu": "Прикосновение возгорания",
  "races": [
    {
      "alias": "ifrit",
      "name": "Африт"
    }
  ],
  "range": "касание",
  "savingThrow": "Реакции отменяет; см. текст",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Ваша ближняя касательная атака заставляет цель воспламениться.",
  "slug": "touchOfCombustion",
  "spellResistance": 1,
  "subSchool": "огонь",
  "target": "существо или объект (которого коснулись)"
});
