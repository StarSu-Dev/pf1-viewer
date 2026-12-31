// Оборонительный Шок (Defensive Shock) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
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
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (полый металлический шар)",
  "description": "Электрическая энергия наполняет ваше тело и грозит следующему существу, которое касается вас. Любое существо, поражающее вас своим телом или ручным оружием, получает 1d6 пунктов урона электричеством за два уровня заклинателя (максимум 6d6). Если атакующий имеет устойчивость к магии, он получает урон. Каждый раз, когда заклинание срабатывает, количество костей урона, которые оно наносит, уменьшается вдвое (округляется в меньшую сторону); когда урон заклинания достигает 0, заклинание заканчивается.",
  "duration": "1 мин./1 УЗ или пока не сработает",
  "kind": "spell",
  "nameEn": "Defensive Shock",
  "nameRu": "Оборонительный Шок",
  "range": "персонально",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Электричество наносит урон вашим врагам.",
  "slug": "defensiveShock",
  "spellResistance": 3,
  "subSchool": "электричество",
  "target": "вы"
});
