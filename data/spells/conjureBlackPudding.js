// Вызов Черного Пудинга (Conjure Black Pudding) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "unchainedSummoner",
      "level": 5,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 5,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 6,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (фляга с кислотой стоимостью 10 зм)",
  "description": "Вы вызываете [[/bestiary/beast/blackPudding|черный пудинг]], который немедленно атакует существ, находящихся рядом с ним. Вы не можете контролировать существо, и оно может атаковать вас, если больше нет явных противников. [[/bestiary/beast/blackPudding|Черный пудинг]] рассматривается как вызванное существо и имеет экстрапланарный подтип. Способность разделения [[/bestiary/beast/blackPudding|черного пудинга]] работает как обычно, но все пудинги, полученные из призванного, исчезают, когда заклинание заканчивается.",
  "duration": "1 раунд/1 УЗ (П)",
  "effect": "один вызванный черный пудинг",
  "kind": "spell",
  "nameEn": "Conjure Black Pudding",
  "nameRu": "Вызов Черного Пудинга",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Призвать черный пудинг.",
  "slug": "conjureBlackPudding",
  "spellResistance": 0,
  "subSchool": "призывание,кислота"
});
