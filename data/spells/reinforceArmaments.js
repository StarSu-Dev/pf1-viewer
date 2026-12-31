// Укрепить Вооружение (Reinforce Armaments) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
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
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р/СФ (металлическая булавка)",
  "description": "Вы усиливаете оружие или броню, чтобы временно улучшить или ослабить качество хрупкое. Броня или оружие, к которому прикоснулись и которое имеет качество хрупкое, не считается хрупким в течение всего времени действия заклинания. Обычные броня или оружие, подвергаемые этому заклинанию, вместо этого приобретают качество искусно сделанных на время действия заклинания, а их твердость удваивается. Если это заклинание наложено на искусно сделанную или магическую броню или оружие, их твердость удваивается на время действия заклинания.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Reinforce Armaments",
  "nameRu": "Укрепить Вооружение",
  "range": "касание",
  "savingThrow": "Воля отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Временно смягчает хрупкое качество целевого оружия или брони.",
  "slug": "reinforceArmaments",
  "spellResistance": 2,
  "target": "броня или оружие, которых коснулись"
});
