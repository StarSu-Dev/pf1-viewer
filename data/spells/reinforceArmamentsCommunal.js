// Укрепить Вооружение, Общее (Reinforce Armaments, Communal) — spells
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
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р/СФ (металлическая булавка)",
  "description": "Вы усиливаете оружие или броню, чтобы временно улучшить или ослабить качество хрупкое. Броня или оружие, к которому прикоснулись и которое имеет качество хрупкое, не считается хрупким в течение всего времени действия заклинания. Обычные броня или оружие, подвергаемые этому заклинанию, вместо этого приобретают качество искусно сделанных на время действия заклинания, а их твердость удваивается. Если это заклинание наложено на искусно сделанную или магическую броню или оружие, их твердость удваивается на время действия заклинания.\nВы делите продолжительность в 10-минутных интервалах между объектами, которых касались.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Reinforce Armaments, Communal",
  "nameRu": "Укрепить Вооружение, Общее",
  "range": "касание",
  "savingThrow": "Воля отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Временно смягчает хрупкое качество целевого оружия или брони, которых коснулись.",
  "slug": "reinforceArmamentsCommunal",
  "spellResistance": 2,
  "target": "броня или оружие, которых коснулись"
});
