// Пространственный прыжок (Dimensional Bounce) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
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
      "level": 6,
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
  "components": "С, Ж",
  "description": "Вы назначаете два местоположения в пределах диапазона и создаете пространственную связь между ними; у вас должна быть линия эффекта в обоих местах при использовании этого заклинания. В качестве быстрого действия вы можете телепортироваться из вашего текущего местоположения в любое из обозначенных мест, как если бы использовали [[/spell/dimensionDoor|дверь в пространстве]]. Заклинание разряжается после того, как вы использовали его для телепортации количество раз, равное одной четвертой вашего уровня заклинателя (максимум 5 раз).",
  "duration": "1 раунд/УЗ или пока не сработает",
  "kind": "spell",
  "nameEn": "Dimensional Bounce",
  "nameRu": "Пространственный прыжок",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет и Воли отменяет (объект)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Телепортируйтесь несколько раз между двумя назначенными местами.",
  "slug": "dimensionalBounce",
  "spellResistance": 1,
  "subSchool": "телепортация",
  "target": "вы и объекты или добровольцы (которых коснулись)"
});
