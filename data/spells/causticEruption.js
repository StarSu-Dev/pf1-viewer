// Кислотное Извержение (Caustic Eruption) — spells
addEntry("spells", {
  "area": "взрыв радиусом 30 футов",
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Кислота извергается из вашего пространства во всех направлениях, нанося 1d6 пунктов урона за уровень заклинателя (максимум 20d6) существам и оставленным без присмотра объектам в этой области. В ваш ход в каждом из следующих 2 раундов существа и объекты, которые не прошли свои испытания против первоначального взрыва, получают дополнительно 1d6 пунктов кислотного урона на 2 уровня заклинателя (максимум 10d6), если кислота не нейтрализована, не рассеянна или не смыта.",
  "duration": "мгновенное и 2 раунда; см. текст",
  "kind": "spell",
  "nameEn": "Caustic Eruption",
  "nameRu": "Кислотное Извержение",
  "range": "30 футов",
  "savingThrow": "Реакции 1/2 урона (см. текст)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Взрыв наносит 1d6 кислоты/1 УЗ и задерживает.",
  "slug": "causticEruption",
  "spellResistance": 0,
  "subSchool": "созидание,кислота"
});
