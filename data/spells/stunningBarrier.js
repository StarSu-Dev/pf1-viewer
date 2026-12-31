// Шокирующий барьер (Stunning Barrier) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы окружены едва заметным магическим полем. Поле дает бонус отклонения +1 к КД и бонус сопротивления +1 к испытаниям. Любое существо, которое атакует вас в ближнем бою, становится шокированным на 1 раунд (Воли отменяет). Как только поле шокировало противника, заклинание разряжается.",
  "duration": "1 раунд/УЗ или пока не сработает",
  "kind": "spell",
  "nameEn": "Stunning Barrier",
  "nameRu": "Шокирующий барьер",
  "range": "на себя",
  "savingThrow": "нет и Воли отменяет (см. текст)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Магическое поле дает бонус +1 к КД и испытаниям, а также вводит в шок одно атакующее вас существо.",
  "slug": "stunningBarrier",
  "spellResistance": 1,
  "target": "вы сами"
});
