// Телепортация, высшая (Teleport, Greater) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "unchainedSummoner",
      "level": 6,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 5,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 7,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Это заклинание работает так же, как телепортация, но у него нет ограничений по дистанции и нет вероятности попадания мимо цели. Вы также не обязаны быть знакомы с местом назначения, но в этом случае вам нужно хотя бы его внятное описание.\nЕсли вы пытаетесь телепортироваться, пользуясь неверной или недостаточной информацией, вы исчезаете и снова появляетесь на том же месте.\nПеремещение между планами таким образом невозможно.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Teleport, Greater",
  "nameRu": "Телепортация, высшая",
  "range": "на себя и касание",
  "savingThrow": "нет и Воли отменяет (предмет)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Мгновенно перемещает без риска ошибки и ограничений на дистанцию.",
  "slug": "teleportGreater",
  "spellResistance": 0,
  "subSchool": "телепортация",
  "target": "вы сами, а также предметы или существа-добровольцы (которых коснулись)"
});
