// Защита от пуль (Bullet Ward) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 2,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 2,
      "name": "Паладин"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф (от одной до четырех адамантиновых пуль, каждая стоит 61 зм)",
  "description": "Вы подбрасываете в воздух несколько адамантиновых пуль, которые затем защитно парят поблизости и перехватывают атаки огнестрельного оружия, нацеленные на вас. Количество защищающих вас пуль равно половине вашего уровня заклинателя (максимум 4). Когда противник стреляет в вас из огнестрельного оружия, в качестве прерывающего действия вы можете назначить парящую пулю, которая попытается заблокировать атаку, увеличив ваш КБ против этой атаки на 10. Это уничтожит адамантиновую пулю вне зависимости от того, попала атака или нет. Заклинание заканчивается, когда все используемые адамантиновые пули уничтожены или отняты у вас. Каждая адамантиновая пуля имеет КБ 24, 20 ПЗ и твердость 20.",
  "duration": "10 минут/УЗ или пока не сработает",
  "kind": "spell",
  "nameEn": "Bullet Ward",
  "nameRu": "Защита от пуль",
  "range": "на себя",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Адамантиновые пули перехватывают атаки огнестрельного оружия.",
  "slug": "bulletWard",
  "spellResistance": 3,
  "target": "вы сами"
});
