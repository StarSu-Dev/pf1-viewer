// Кровавый Перевод (Blood Transcription) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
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
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    }
  ],
  "components": "С, Ж",
  "description": "Потребив 1 пинту крови от заклинателя, убитого в течение последних 24 часов, вы можете попытаться выучить заклинание, которое знал заклинатель. Выберите одно заклинание, доступное для мертвого заклинателя (это должно быть заклинание в вашем списке заклинаний); вы получаете знание этого заклинания на 24 часа. В течение этого времени вы можете записать его (или научить ему своего [[/bestiary/familiar|фамильяра]], если вы [[/class/witch|ведьма]]), используя обычные правила для копирования заклинания из другого источника. Как только вы выучите его, вы можете подготовить заклинание как обычно.",
  "duration": "24 часа",
  "kind": "spell",
  "nameEn": "Blood Transcription",
  "nameRu": "Кровавый Перевод",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Изучите заклинание из крови цели.",
  "slug": "bloodTranscription",
  "spellResistance": 0,
  "subSchool": "зло",
  "target": "один мертвый заклинатель"
});
