// Огненный скелет (Burning skeleton) — bestiary
addEntry("bestiary", {
  "acArmor": 2,
  "acNatural": 2,
  "aura": "пламя (1d6 урона огнём)",
  "baseAttack": 0,
  "book": "Bestiary 1",
  "bookAbbreviation": "B1",
  "bookAlias": "bestiary1",
  "bookOrder": 2,
  "charisma": 12,
  "childs": [
    {
      "alias": "goldenSkeleton",
      "name": "Золотой Скелет"
    }
  ],
  "climate": {
    "alias": "temperate",
    "name": "Умеренный"
  },
  "combatManeuverBonus": 2,
  "combatManeuverDefense": 14,
  "cr": 1,
  "creatureType": {
    "alias": "undead",
    "name": "Нежить"
  },
  "damageResist": "5/дробящее",
  "description": "Огненный скелет окружён аурой пламени, наносящей огненный урон.",
  "dexterity": 14,
  "environment": "любая",
  "exp": 400,
  "feats": "Улучшенная инициативаД",
  "fortitude": 0,
  "fullCreatureType": "Нейтральная злая средняя нежить.",
  "fullDescription": "Скелеты - кости мертвецов, оживлённые при помощи чёрной магии. Большинство скелетов абсолютно неразумны, но при оживлении получили способность использовать оружие и доспехи.\n\nОгненный скелет окружён аурой пламени, наносящей огненный урон.",
  "gear": "сломанная кольчужная рубаха, сломанный скимитар",
  "hitPoints": 4,
  "hitPointsDescription": "1d8",
  "immune": "особенности нежити, огонь",
  "initiative": 6,
  "kind": "beast",
  "meleeAttacks": "сломанный скимитар +0 (1d6 и 1d6 огнем), удар когтями -3 (1d4+1 и 1d6 огнем) или 2 удара когтями +2 (1d4+2 и 1d6 огнем)",
  "nameEn": "Burning skeleton",
  "nameRu": "Огненный скелет",
  "names": [
    "Огненный скелет"
  ],
  "organization": "любая",
  "parent": {
    "alias": "skeleton",
    "name": "Скелет"
  },
  "perception": 0,
  "reflex": 2,
  "senses": "ночное зрение 60 футов",
  "size": {
    "alias": "medium",
    "name": "Средний"
  },
  "slug": "burningSkeleton",
  "specialAbilities": "Аура пламени (Экс): существа, находящиеся рядом с огненным скелетом, получают 1d6 урона огнём в начале своего хода. Существо, успешно атаковавшее огненный скелет естественным оружием или безоружным ударом, получает 1d6 урона огнём.\n\nОгненная смерть (Св): будучи уничтоженным, огненный скелет взрывается во вспышке пламени. Все существа, находящиеся в этот момент рядом, получают 1d6 урона огнём за каждые 2 КЗ скелета (минимум 1d6 урона). Испытание Реакции (СЛ = 10 + 1/2 КЗ скелета + его бонус Хар) уменьшает этот урон вдвое.",
  "specialQualities": "огненная смерть",
  "speed": "30 футов",
  "strength": 15,
  "terrain": {
    "alias": "ruinsDungeon",
    "name": "Руины/катакомбы"
  },
  "treasure": "нет",
  "weaknesses": "холод",
  "will": 2,
  "wisdom": 10
});
