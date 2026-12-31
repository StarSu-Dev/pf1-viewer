// Тень (Shadow) — bestiary
addEntry("bestiary", {
  "acDeflection": 2,
  "acDodge": 1,
  "baseAttack": 2,
  "book": "Bestiary 1",
  "bookAbbreviation": "B1",
  "bookAlias": "bestiary1",
  "bookOrder": 2,
  "charisma": 15,
  "childs": [
    {
      "alias": "greaterShadow",
      "name": "Высшая тень"
    }
  ],
  "climate": {
    "alias": "temperate",
    "name": "Умеренный"
  },
  "combatManeuverBonus": 4,
  "combatManeuverDefense": 17,
  "cr": 3,
  "creatureType": {
    "alias": "undead",
    "name": "Нежить"
  },
  "defensiveAbilities": "бестелесность, сопротивление проводимой энергии +2",
  "description": "Эта едва заметная тень имеет гуманоидные очертания и движется, оживлённая нечистой силой.",
  "dexterity": 14,
  "environment": "любая",
  "exp": 800,
  "feats": "Уворот, Эксперт (Внимание)",
  "fortitude": 3,
  "fullCreatureType": "Хаотичная злая средняя нежить (бестелесный).",
  "fullDescription": "Зловещая тень скользит по границе между истиной света и мраком тьмы. Тени предпочитают обитать в местах, давно оставленных цивилизацией, где охотятся на живых существ, неосторожно зашедших на их территорию. Тень - ужасная нежить, поэтому у неё нет цели или стремлений, помимо вытягивания жизни и сил из живых существ.",
  "hitPoints": 19,
  "hitPointsDescription": "3d8+6",
  "immune": "особенности нежити",
  "initiative": 2,
  "intelligence": 6,
  "kind": "beast",
  "meleeAttacks": "бесплотное касание +4 (1d6 урона Силе)",
  "nameEn": "Shadow",
  "nameRu": "Тень",
  "names": [
    "Тень"
  ],
  "organization": "одиночка, пара, группа (3-6) или стая (7-12)",
  "perception": 8,
  "reflex": 3,
  "roles": [
    {
      "alias": "skill",
      "name": "Специалист"
    }
  ],
  "senses": "ночное зрение 60 футов",
  "size": {
    "alias": "medium",
    "name": "Средний"
  },
  "skills": "Внимание +8, Полёт +11, Скрытность +8 (+12 при тусклом освещении, +4 на ярком свету)",
  "skillsRacialModifiers": "+4 к Скрытности при тусклом освещении (-4 на ярком свету)",
  "slug": "shadow",
  "specialAbilities": "Создание отродья (Св): гуманоидное существо, умершее от нанесённого тенью урона Силе, через 1d4 раунда становится тенью под контролем своего убийцы.\n\nУрон Силе (Св): касание тени наносит живому существу 1d6 урона Силе. Это эффект негативной энергии. Существо умирает, если урон Силе равен или превышает значение Силы этого существа.",
  "specialAttacks": "создание отродья",
  "speed": "полёт 40 футов (хорошая маневренность)",
  "terrain": {
    "alias": "ruinsDungeon",
    "name": "Руины/катакомбы"
  },
  "treasure": "обычные",
  "will": 4,
  "wisdom": 12
});
