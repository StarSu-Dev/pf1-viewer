// Изрыгание стаи (Vomit Swarm) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    }
  ],
  "components": "Ж",
  "description": "Вы изрыгаете [[/bestiary/beast/spiderSwarm|стаю пауков]], и они нападают на всех, кроме вас, в пределах зоны досягаемости. Стая появляется на соседней с вами клетке, но если в пределах зоны её досягаемости нет живых существ, она двигается в одном направдении на ваш выбор со своей обычной скоростью. Чтобы переместить стаю или изменить направление её движения, нужно сконцентрироваться в качестве основного действия. В противном случае стая продолжает двигаться в прежнем направлении. Если ваш УЗ равен 7 или выше, вы можете изрыгать вместо пауков [[/bestiary/beast/waspSwarm|рой ос]]. А если ваш УЗ не ниже 13, вместо этого вы можете призывать [[/bestiary/beast/armyAntSwarm|колонию муравьёв-солдат]].",
  "duration": "1 раунд/уровень",
  "effect": "одна стая пауков",
  "kind": "spell",
  "nameEn": "Vomit Swarm",
  "nameRu": "Изрыгание стаи",
  "range": "на себя",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Создает рой пауков, который сражается за вас.",
  "slug": "vomitSwarm",
  "spellResistance": 3,
  "subSchool": "призывание"
});
