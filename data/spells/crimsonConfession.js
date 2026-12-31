// Багровое признание (Crimson Confession) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "10 минут",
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
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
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
  "components": "С, Ж",
  "description": "Вы защищаете объект или область своей личной руной или меткой. Вы можете выбрать, будет ли метка видимой или невидимой, и она не вредит материалу, на котором она размещена. Заклинание [[/spell/detectMagic|обнаружение магии]] заставляет невидимую метку светиться и становиться видимой. Если любое существо, кроме вас, касается защищенного объекта или области и не проходит испытание Стойкости, его кожа становится ярко-красной на 1 час за УЗ. Эту окраску нельзя смыть, но можно рассеять.\n[[/spell/seeInvisibility|Увидеть невидимое]], [[/spell/trueSeeing|истинное зрение]], [[/magicItem/gemOfSeeing|кристалл истинного прозрения]] или [[/magicItem/robeOfEyes|глазастая мантия]] также позволяют пользователю увидеть невидимую метку. [[/spell/readMagic|Чтение магических текстов]] раскрывает слова, если они есть. Оберег не может быть развеян, но может быть удален заклинателем или заклинанием [[/spell/erase|стирание]].",
  "duration": "постоянное и 1 час/УЗ (см. текст)",
  "kind": "spell",
  "nameEn": "Crimson Confession",
  "nameRu": "Багровое признание",
  "range": "касание",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Прикосновение к отмеченному объекту или области окрашивает кожу в красный цвет.",
  "slug": "crimsonConfession",
  "spellResistance": 1,
  "target": "объект (которого коснулись) или до 1 кв. фута"
});
