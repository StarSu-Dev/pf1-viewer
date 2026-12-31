// Зелье-татуировка (Tattoo Potion) — spells
addEntry("spells", {
  "book": "Inner Sea Magic",
  "bookAbbreviation": "ISM",
  "bookAlias": "innerSeaMagic",
  "bookOrder": 30,
  "castingTime": "1 минута",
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
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (зелье для татуировки, специальные чернила стоимостью 500 зм)",
  "description": "При использовании этого заклинания, вы смешиваете специальные чернила для татуировок в зелье по вашему выбору. По завершении произнесения заклинания, зелье будет шипеть и пузыриться - если никто не выпьет его в течении 1 минуты после произнесения заклинания, зелье испаряется и разрушается.\nКогда кто-то выпивает зелье-татуировку, это не вызывает эффекта зелья. Вместо этого, зелье превращается в [[/magicItems/tattooMagic?scroll=spellTattoo|татуировку заклинаний]], находящееся в категории «торс» у выпившего - если у него уже есть магическая татуировка в этом месте, эффект зелья-татуировки уходит в пустую. Как только зелье трансформируется в [[/magicItems/tattooMagic?scroll=spellTattoo|татуировку заклинаний]], оно остается на месте постоянно, вплоть до того, пока не будет использовано как [[/magicItems/tattooMagic?scroll=spellTattoo|татуировка заклинаний]].",
  "duration": "мгновенное",
  "effect": "одна татуировка заклинаний",
  "kind": "spell",
  "nameEn": "Tattoo Potion",
  "nameRu": "Зелье-татуировка",
  "range": "одно зелье",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Сделайте так, чтобы выпитое зелье превратилось в татуировку заклинаний.",
  "slug": "tattooPotion",
  "spellResistance": 0
});
