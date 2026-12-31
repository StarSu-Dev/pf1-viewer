// Онейрический ужас, высший (Oneiric Horror, Greater) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/oneiricHorror|онейрический ужас]], за исключением того, что каждый раунд когда субъект проваливает испытание Воли, он получает 1 пункт урона [[/ability/strength|Силы]], а после окончания заклинания субъект должен преуспеть в испытании Стойкости, иначе он будет утомлен в течение количества минут, равного числу раундов, проведенных под действием заклинания.",
  "duration": "1 раунд/уровень (П)",
  "kind": "spell",
  "nameEn": "Oneiric Horror, Greater",
  "nameRu": "Онейрический ужас, высший",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Воли отменяет, Стойкости отменяет; см. текст",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Отвлеките и утомите цель существом из его кошмаров, а также нанесите урон Сил.",
  "slug": "oneiricHorrorGreater",
  "spellResistance": 1,
  "subSchool": "фантазм,разум",
  "target": "одно живое существо"
});
