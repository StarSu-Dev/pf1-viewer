// Дикая пасть (Savage Maw) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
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
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Ваши зубы расширяются и точатся, превращая ваш рот в пасть с острыми как бритва клыками. Вы получаете атаку укусом, которая наносит 1d4 единиц урона плюс ваш модификатор [[/ability/strength|Силы]]. Если вы подтвердите критическое попадание этой атакой, она также нанесет 1 единицу урона от кровотечения. Если у вас уже есть атака укусом, ваш укус наносит 2 единицы урона от кровотечения при критическом ударе. Вы считаетесь опытным в этой атаке. Если используется как часть действия полной атаки, укус считается вторичной атакой, совершается с вашим полным БМА - 5 и добавляет половину вашего модификатора [[/ability/strength|Силы]] к его урону.\nВы можете закончить это заклинание до его обычной длительности, издав звериный рев быстрым действием. Когда вы это сделаете, вы можете совершить проверку [[/skill/intimidate|Запугивания]], чтобы деморализовать всех противников в радиусе 30 футов, которые могут слышать рев.",
  "duration": "1 минута/УЗ (П), особая (см. тест)",
  "kind": "spell",
  "nameEn": "Savage Maw",
  "nameRu": "Дикая пасть",
  "races": [
    {
      "alias": "halfOrc",
      "name": "Полуорк"
    }
  ],
  "range": "на себя",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Превратите ваш рот в пасть с острыми как бритва клыками.",
  "slug": "savageMaw",
  "spellResistance": 3,
  "target": "вы сами"
});
