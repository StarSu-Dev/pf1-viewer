// Знак гнева (Sign of wrath) — spells
addEntry("spells", {
  "area": "взрыв радиусом 25 футов, с центром на вас",
  "book": "Rise of the Runelords",
  "bookAbbreviation": "RR",
  "bookAlias": "riseOfTheRunelords",
  "bookOrder": 30,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Ф (драгоценный камень стоимостью 1000 зм, на котором начертана тассилонская руна гнева)",
  "description": "Под вами появляется гигантский пылающий знак гнева, с силой отталкивающий всех существ, находящихся поблизости. Все существа в области эффекта получают 1d6 урона силой за УЗ (максимум 15d6) и подвергаются эффекту тарана, который пытается оттолкнуть их прямо от вас. Эффект тарана этого взрыва имеет бонус МБМ, равный вашему УЗ + ваш модификатор [[/ability/intelligence|Интеллекта]], [[/ability/wisdom|Мудрости]] или [[/ability/charisma|Харизмы]] (смотря что выше). Вы невосприимчивы к урону от заклинания и его эффекту тарана и можете выбрать до одного существа за 4 УЗ, на которого тоже не подействует эффект заклинания.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Sign of wrath",
  "nameRu": "Знак гнева",
  "savingThrow": "Реакции 1/2 урона",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Таран всех вокруг вас.",
  "slug": "signOfWrath",
  "spellResistance": 1,
  "subSchool": "сила"
});
