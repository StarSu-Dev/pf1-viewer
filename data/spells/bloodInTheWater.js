// Кровь в воде (Blood In The Water) — spells
addEntry("spells", {
  "area": "эманация радиусом 20 футов с центром на вас",
  "book": "Monster Codex",
  "bookAbbreviation": "MC",
  "bookAlias": "monsterCodex",
  "bookOrder": 100,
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
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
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
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Как часть применения этого заклинания, вы должны нанести себе 1 очко колющего или рубящего урона, чтобы высвободить свою кровь. Это приводит к тому, что вы получаете 1 пункт урона от кровотечения. Пока заклинание действует, все акулы, хищники в глубинах и существа со способностью кровавое безумие в области получают бонус +2 к [[/ability/strength|Силе]] и [[/ability/constitution|Выносливости]] и получают штраф -2 к КБ. Это рассматривается как кровавое безумие для целей других черт и эффектов и не складывается с эффектами настоящего кровавого безумия. Если кровотечение прекращается, заклинание немедленно прекращается.",
  "duration": "1 раунд/уровень",
  "kind": "spell",
  "nameEn": "Blood In The Water",
  "nameRu": "Кровь в воде",
  "range": "20 футов",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Предоставьте водным хищникам +2 к Силе и Выносливости и штраф -2 к КБ.",
  "slug": "bloodInTheWater",
  "spellResistance": 2,
  "subSchool": "эмоции"
});
