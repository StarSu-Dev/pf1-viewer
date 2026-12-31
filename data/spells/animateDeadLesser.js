// Оживить Мертвецов, Низшее (Animate Dead, Lesser) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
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
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р (оникс стоимостью минимум 25 зм за каждый КЗ будущей нежити)",
  "description": "Это заклинание действует как [[/spell/animateDead|оживить мертвецов]], за исключением того, что вы можете создать только один маленький или средний скелет или зомби. Вы не можете создавать варианты скелетов или зомби с этим заклинанием.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Animate Dead, Lesser",
  "nameRu": "Оживить Мертвецов, Низшее",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Создайте один скелет или зомби.",
  "slug": "animateDeadLesser",
  "spellResistance": 0,
  "subSchool": "зло",
  "target": "один труп"
});
