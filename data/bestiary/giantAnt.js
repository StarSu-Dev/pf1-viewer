// Гигантский муравей (Giant ant) — bestiary
addEntry("bestiary", {
  "acNatural": 5,
  "animalCompanion": [
    {
      "alias": "giantAnt",
      "name": "Гигантский Муравей",
      "typeAlias": "verminCompanion",
      "typeName": "Верный вредитель"
    }
  ],
  "baseAttack": 1,
  "book": "Bestiary 1",
  "bookAbbreviation": "B1",
  "bookAlias": "bestiary1",
  "bookOrder": 2,
  "charisma": 11,
  "childs": [
    {
      "alias": "workerGiantAnt",
      "name": "Рабочий муравей"
    },
    {
      "alias": "droneGiantAnt",
      "name": "Трутень"
    },
    {
      "alias": "queenGiantAnt",
      "name": "Матка"
    }
  ],
  "climate": {
    "alias": "temperate",
    "name": "Умеренный"
  },
  "combatManeuverBonus": 3,
  "combatManeuverBonusComment": "+7 при захвате",
  "combatManeuverDefense": 13,
  "combatManeuverDefenseComment": "21 против сбивания с ног",
  "constitution": 17,
  "cr": 2,
  "creatureType": {
    "alias": "vermin",
    "name": "Вредитель"
  },
  "description": "Огромный шестиногий муравей размером с пони обнажает ядовитое жало и щёлкает жвалами, готовясь напасть.",
  "dexterity": 10,
  "environment": "любая",
  "exp": 600,
  "feats": "ЖивучестьД",
  "fortitude": 6,
  "fullCreatureType": "Нейтральный средний вредитель.",
  "fullDescription": "Гигантские муравьи столь же трудолюбивы, как и их обычные собратья. Их муравейники, конечно, не столь густо населены, но количество сторицей компенсируется размером обитателей.\n\nВ блоке параметров дано описание муравья-солдата - они встречаются чаще прочих.",
  "hitPoints": 18,
  "hitPointsDescription": "2d8+9",
  "immune": "эффекты, воздействующие на разум",
  "initiative": 0,
  "kind": "beast",
  "meleeAttacks": "укус +3 (1d6+2 и захват), жало +3 (1d4+2 и яд)",
  "nameEn": "Giant ant",
  "nameRu": "Гигантский муравей",
  "names": [
    "Гигантский муравей"
  ],
  "organization": "одиночка, пара, несколько (3-6), улей (7-18 и 10-100 рабочих, 2-8 трутней и 1 матка)",
  "parent": {
    "alias": "ant",
    "name": "Муравей"
  },
  "perception": 5,
  "reflex": 0,
  "senses": "ночное зрение 60 футов, нюх",
  "size": {
    "alias": "medium",
    "name": "Средний"
  },
  "skills": "Внимание +5, Выживание +5, Лазание +10",
  "skillsRacialModifiers": "+4 к Вниманию, +4 к Выживанию",
  "slug": "giantAnt",
  "specialAbilities": "Яд (Экс): жало - ранение; Испытание: Стойкости со СЛ 14; Частота: 1/раунд до 4 раундов; Действие: 1d2 урона Сил; Лечение: 1 испытание.",
  "speed": "50 футов, лазание 20 футов",
  "strength": 14,
  "terrain": {
    "alias": "underground",
    "name": "Подземелье"
  },
  "treasure": "нет",
  "will": 1,
  "wisdom": 13
});
