// Наделение элементальной мощью (Imbue With Elemental Might) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "С, Ж",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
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
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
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
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "10 минут",
  "description": "Это заклинание действует как [[/spell/imbueWithSpellAbility|наделение чарами]], за исключением того, что вы передаете цели использование вашей способности стихийной атаки. Чтобы использовать способность, цель должна иметь показатель [[/ability/intelligence|Интеллекта]] не менее 5. Наделение стихийной атакой действует точно так же, как и ваша, за исключением того, что ее продолжительность зависит от уровня цели или КЗ. После того, как вы произнесете это заклинание, вы не сможете использовать свою способность стихийной атаки, пока время действия заклинания не истечет.",
  "duration": "24 часа или пока не сработает (П)",
  "kind": "spell",
  "nameEn": "Imbue With Elemental Might",
  "nameRu": "Наделение элементальной мощью",
  "races": [
    {
      "alias": "suli",
      "name": "Сули"
    }
  ],
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Наделяет существо способностью стихийной атаки.",
  "slug": "imbueWithElementalMight",
  "spellResistance": 2,
  "target": "существо (которого коснулись); см. текст"
});
