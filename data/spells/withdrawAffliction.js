// Снятие недуга (Withdraw Affliction) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "psychic",
      "level": 6,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы втыкаете руку в цель, затем извлекаете недуг из тела страдальца как осязаемый объект. Этот экстракт выглядит как слизистая масса плоти. Целевое существо излечивается, как если бы оно было затронуто [[/spell/removeDisease|исцелением от болезней]], [[/spell/removeCurse|снятием проклятия]] или [[/spell/neutralizePoison|нейтрализацией яда]].\nКроме того, эта слизистая масса позволяет наносить недуг другому касательной атакой, как бы удерживая заряд касательного заклинания. Он имеет тот же эффект, что и исходный недуг, с тем же испытанием и СЛ.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Withdraw Affliction",
  "nameRu": "Снятие недуга",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Снимите недуг и наложите его на другое существо.",
  "slug": "withdrawAffliction",
  "spellResistance": 1,
  "target": "одно существо с недугом"
});
