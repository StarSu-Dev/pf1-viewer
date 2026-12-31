// Спонтанная Жертва (Spontaneous Immolation) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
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
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (щепотка селитры)",
  "description": "Вы указываете пальцем на существо, заставляя его самопроизвольно загореться. Цель получает 3d6 пунктов урона от огня и загорается. Успешное испытание Стойкости уменьшает этот урон вдвое и не дает цели загореться. Каждый раунд в вашем ходу горящая цель может предпринять новое испытание, чтобы погасить пламя (СЛ равна СЛ заклинания); в противном случае она получает еще 1d6 урона от огня.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Spontaneous Immolation",
  "nameRu": "Спонтанная Жертва",
  "range": "Средний (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Стойкость 1/2 урона и Реакция (см. описание)",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Цель получает 3d6 пунктов урона от огня и загорается.",
  "slug": "spontaneousImmolation",
  "spellResistance": 1,
  "subSchool": "огонь",
  "target": "одно существо"
});
