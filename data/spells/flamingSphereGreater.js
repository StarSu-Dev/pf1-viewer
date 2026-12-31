// Пылающая сфера, Высшая (Flaming Sphere, Greater) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 4,
      "name": "Друид"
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
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р/СФ (сало, сера и железный порошок)",
  "description": "Это заклинание функционирует как [[/spell/flamingSphere|пылающая сфера]], за исключением того, что оно наносит 6d6 пунктов урона огнем любому существу, которое поражает. Любое существо, которое проваливает испытание против сферы, загорается. Если существо загорелось, СЛ, чтобы погасить пламя, равняется СЛ этого заклинания.",
  "duration": "1 раунд/1 УЗ",
  "effect": "сфера диаметром 5 футов",
  "kind": "spell",
  "nameEn": "Flaming Sphere, Greater",
  "nameRu": "Пылающая сфера, Высшая",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Реакции отменяет; см. текст",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Катящийся шар огня наносит 6d6 огненного урона и поджигает цели.",
  "slug": "flamingSphereGreater",
  "spellResistance": 1,
  "subSchool": "огонь"
});
