// Воздушный шаг (Air Step) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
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
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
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
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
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
      "level": 2,
      "name": "Охотник"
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
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (гусиное перо)",
  "description": "Это заклинание действует как [[/spell/airWalk|хождение по воздуху]], за исключением того, что вы можете подняться не выше 1 фута над землей, вы не можете пройти над жидкостью, а воздух, по которому вы идете, менее стабилен, чем твердая земля. Когда вы идете по воздуху, вы игнорируете труднопроходимую местность высотой менее 1 фута, вы не активируете эффекты, основанные на весе (например, нажимную пластину), и любое существо, пытающееся отследить вас через области, которые вы пересекли с помощью этого заклинания, получает -10 штраф к проверке [[/skill/perception|Внимания]] или [[/skill/survival|Выживания]]. Из-за нестабильности воздуха, по которому вы идете, ваша скорость снижается на 10 футов (минимум до 5 футов), и вы получаете штраф -4 на проверки [[/skill/acrobatics|Акробатики]], [[/skill/climb|Лазания]] и [[/skill/ride|Верховой езды]].\nЕсли у вас есть 1 ранг в [[/skill/fly|Полете]], ваша скорость не уменьшается при использовании этого заклинания, и вы можете пересекать жидкость с половинной скоростью. Если у вас 5 рангов в [[/skill/fly|Полете]], вы можете пересекать жидкость на полной скорости и не получать штрафы к проверкам навыков.",
  "duration": "1 минута/УЗ",
  "kind": "spell",
  "nameEn": "Air Step",
  "nameRu": "Воздушный шаг",
  "range": "на себя",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Неустойчиво ступайте по воздуху с ограничениями.",
  "slug": "airStep",
  "spellResistance": 3,
  "subSchool": "воздух",
  "target": "вы сами"
});
