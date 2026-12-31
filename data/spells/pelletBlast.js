// Взрыв Шрапнели (Pellet Blast) — spells
addEntry("spells", {
  "area": "взрыв в форме конуса",
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 4,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "unchainedSummoner",
      "level": 3,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 3,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (горсть металлических гранул или горсть гранул холодного железа, серебра или адамантина; см. описания стоимости)",
  "description": "Это заклинание создает взрыв металлических шариков, поражая все в пределах своей области и нанося 1d8 очков колющего урона за два УЗ, максимум 5d8.\nЭтот урон подвержен снижению урона (СУ). Если в качестве материального компонента используется холодное железо (стоимостью 50 зм), серебро (стоимостью 20 зм) или адамантина (стоимостью 100 зм), урон от взрыва может преодолеть СУ соответствующего типа. Шарики исчезают после наложения заклинания и нанесения урона.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Pellet Blast",
  "nameRu": "Взрыв Шрапнели",
  "range": "30 футов",
  "savingThrow": "Реакция 1/2 урона",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Создает взрыв металлических гранул.",
  "slug": "pelletBlast",
  "spellResistance": 0,
  "subSchool": "создание"
});
