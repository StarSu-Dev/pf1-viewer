// Обильные Боеприпасы (Abundant Ammunition) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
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
  "components": "С, Ж, Р/СФ (один предмет амуниции)",
  "description": "При наложении на контейнер, такой как колчан или мешочек, содержащий немагические боеприпасы или сюрикены (включая искусно сделанные боеприпасы или сюрикены, но не из специальных материалов, не алхимически-усиленные или магически обработанные боеприпасы), в начале каждого раунда это заклинание заменяет любые боеприпасы, взятые из контейнера. Боеприпасы, взятые из контейнера, существуют всего раунд до исчезновения. Если после наложения этого заклинания вы накладываете заклинание, которое усиливает снаряды, такие как [[/spell/alignWeapon|настройка оружия]] или [[/spell/magicWeaponGreater|высшее волшебное оружие]], на одном и том же контейнере, все снаряды этого контейнера затрагиваются этим заклинанием.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Abundant Ammunition",
  "nameRu": "Обильные Боеприпасы",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Заменяет немагические боеприпасы каждый раунд.",
  "slug": "abundantAmmunition",
  "spellResistance": 0,
  "subSchool": "призывание",
  "target": "один контейнер которого коснулись"
});
