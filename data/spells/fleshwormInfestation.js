// Заражение Мясными Червями (Fleshworm Infestation) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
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
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "При касании вы вызываете заражение хищными червями, которые проявляются во плоти цели. Цель должна пройти испытание Стойкости каждый раунд. Неудача означает, что она получает 1d6 пунктов урона здоровью и 2 очка урона [[/ability/dexterity|Ловкости]], а также ошеломление на 1 раунд. Если она удачно проходит испытание, она не получает урон здоровья или [[/ability/dexterity|Ловкости]] и является только дезориентированным на 1 раунд, а не ошеломленным. Поражение червями не может быть прекращено раньше путем [[/spell/removeDisease|исцеления от болезней]] или [[/spell/heal|излечения]], поскольку заражение начинается заново, если текущие черви убиты. [[/spell/protectionFromEvil|Защита от зла]] отменяет эффекты этого заклинания до тех пор, пока две продолжительности пересекаются. [[/spell/dispelEvil|Рассеивание зла]] автоматически прекращает заражение мясными червями.",
  "duration": "1 раунд/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Fleshworm Infestation",
  "nameRu": "Заражение Мясными Червями",
  "range": "касание",
  "savingThrow": "Стойкость частично (см. текст)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Черви наносят урон ПЗ и Лвк.",
  "slug": "fleshwormInfestation",
  "spellResistance": 1,
  "subSchool": "призывание,зло",
  "target": "существо (которого коснулись)"
});
