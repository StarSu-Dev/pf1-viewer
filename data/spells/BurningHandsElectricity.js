// Пылающие руки (электричество) (Burning Hands (Electricity)) — spells
addEntry("spells", {
  "castingTime": "Стандартное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "cruoromancer",
      "level": 1,
      "name": "Круоромант"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "eldritchScoundrel",
      "level": 1,
      "name": "Таинственный плут"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "description": "Тип урона, который наносит это заклинание, определяется вашей стихией (воздух). Кроме того, подтип этого заклинания меняется, чтобы соответствовать энергии вашей стихии. Каждое существо в зоне действия заклинания получает 1d4 урона электричеством за уровень заклинателя (максимум 5d4).",
  "kind": "spell",
  "nameEn": "Burning Hands (Electricity)",
  "nameRu": "Пылающие руки (электричество)",
  "savingThrow": "Спасбросок реакции уменьшает урон вдвое",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Тип урона, который наносит это заклинание, определяется вашей стихией (воздух). Кроме того, подтип этого заклинания меняется, чтобы",
  "slug": "BurningHandsElectricity",
  "spellResistance": 1,
  "target": "Все существа в 15-футовом конусе"
});
