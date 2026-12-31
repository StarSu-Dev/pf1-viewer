// Окутанные мысли (Enshroud Thoughts) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
    },
    {
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы получаете защиту от ментального наблюдения других, в том числе от эффектов заклинаний прорицания, таких как [[/spell/detectThoughts|чтение мыслей]] и [[/spell/seekThoughts|поиск мыслей]], а также от заклинаний очарования, таких как [[/spell/modifyMemory|манипуляция памятью]] и [[/spell/memoryLapse|провал памяти]]. Если другое существо пытается нацелить вас воздействующим на разум заклинание, которое обнаруживает или изменяет ваши мысли или воспоминания, заклинатель должен преуспеть в проверке уровня заклинателя против СЛ, равной 11 + ваш уровень заклинателя, иначе заклинание не сработает. Только заклинания, которые обнаруживают или изменяют ваши мысли или воспоминания, блокируются этим заклинанием; такие эффекты, как [[/spell/clairaudienceClairvoyance|ясновидение/яснослышание]], [[/spell/detectEvil|определение мировоззрения (зло)]] и [[/spell/locateCreature|поиск существа]], продолжают влиять на вас как обычно.",
  "duration": "10 минут/уровень (П)",
  "kind": "spell",
  "nameEn": "Enshroud Thoughts",
  "nameRu": "Окутанные мысли",
  "range": "на себя",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Защитите себя от обнаружения мыслей и изменения памяти.",
  "slug": "enshroudThoughts",
  "spellResistance": 2,
  "subSchool": "разум",
  "target": "вы сами"
});
