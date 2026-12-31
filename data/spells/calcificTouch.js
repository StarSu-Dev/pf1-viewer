// Кальцевое Касание (Calcific Touch) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Ваше касание постепенно превращает вещество существ, которое вы касаете, в камень. Один раз за раунд вы можете проводить касательную атаку, которая наносит 1d4 пунктов урона [[/ability/dexterity|Ловкости]] и замедляет цель (как заклинание) на 1 раунд. Успешное испытание Стойкости отменяет эффект замедления, но не урон характеристике. Цель, уменьшенная до 0 пунктов [[/ability/dexterity|Ловкости]], окаменевает на постоянно. [[/spell/breakEnchantment|Разрушение чар]], [[/spell/restoration|восстановление]] или [[/spell/stoneToFlesh|превращение камня в плоть]] может обратить вспять эффекты Кальцевого Касания.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Calcific Touch",
  "nameRu": "Кальцевое Касание",
  "range": "касание",
  "savingThrow": "Стойкости ослабляет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    }
  ],
  "shortDescription": "Атака касанием замедляет цель и наносит 1d4 урона Лвк.",
  "slug": "calcificTouch",
  "spellResistance": 1,
  "subSchool": "земля",
  "target": "существо или существа, которых коснулись (до одного на уровень)"
});
