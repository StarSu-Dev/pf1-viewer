// Огненное дыхание (Fire Breath) — spells
addEntry("spells", {
  "area": "взрыв в форме конуса",
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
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
  "components": "С, Ж, Р (перец чили)",
  "description": "Вплоть до трех раз за время действия этого заклинания вы можете изрыгнуть конус огня в качестве стандартного действия. Первый конус наносит 4d6 пунктов урона от огня каждому существу в этой области. Второй конус пламени наносит 2d6 пунктов урона от огня каждому существу в этой области. Третий конус пламени наносит 1d6 пунктов урона от огня каждому существу в этой области. Успешный испытание Реакции вдвое уменьшает этот урон. После третьего конуса пламени заклинание заканчивается.",
  "duration": "1 раунд/уровень или пока не сработает; см. текст",
  "kind": "spell",
  "nameEn": "Fire Breath",
  "nameRu": "Огненное дыхание",
  "range": "15 футов",
  "savingThrow": "Реакции 1/2 урона; см. текст",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    }
  ],
  "shortDescription": "Выдыхаете конус пламени по желанию.",
  "slug": "fireBreath",
  "spellResistance": 1,
  "subSchool": "огонь"
});
