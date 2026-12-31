// Зрение ауры (Aura Sight) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание заставляет ваши глаза светиться и позволяет видеть ауры мировоззрения в пределах 120 футов от вас. Эффект аналогичен заклинанию определение мировоззрения ([[/spell/detectChaos|хаос]]/[[/spell/detectEvil|зло]]/[[/spell/detectGood|добро]]/[[/spell/detectLaw|принципиальность]]), но зрение ауры не требует концентрации, и оно быстрее определяет местоположение и силу ауры.\nВы знаете местонахождение и силу всех хаотичный, злых, добрых и принципиальных аур в пределах вашего поля зрения. Сила ауры зависит от КЗ существа или уровня заклинателя предмета, как указано в описании заклинания [[/spell/detectEvil|определение мировоззрения (зло)]]. Если предмет или существо, несущее ауру, находится в пределах прямой видимости, вы можете попытаться совершить проверку [[/skill/knowledge|Знания]] (религия), чтобы определить силу ауры (одна проверка на ауру; СЛ 15 + уровень заклинания или 15 + 1/2 уровень заклинателя для эффектов не-заклинаний).\nЗрение ауры можно сделать постоянным заклинанием [[/spell/permanency|постоянство]] заклинателем 11-го уровня или выше за 7500 зм.",
  "duration": "1 минута/УЗ (П)",
  "kind": "spell",
  "nameEn": "Aura Sight",
  "nameRu": "Зрение ауры",
  "range": "на себя",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Вам становятся видны ауры мировоззрения.",
  "slug": "auraSight",
  "spellResistance": 3,
  "target": "вы сами"
});
