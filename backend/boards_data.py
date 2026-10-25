"""+2 boards and streams from 'Streams & Courses Offered in Higher Secondary (+2) Education'.

Two major divisions: Tamil Nadu State Board (HSC) and CBSE. Every stream lists its
subjects and maps to the career-chart groups (PCM/PCB/CS/COM/ARTS) so the app can
show the degree courses each combination opens up. A stream's `options` let the
student pick their 4th subject / elective, which refines those groups.
"""


def _opt(en, ta, groups):
    return {"label_en": en, "label_ta": ta, "groups": groups}


BOARDS = [
    {
        "code": "TN",
        "icon": "school",
        "name_en": "Tamil Nadu State Board",
        "name_ta": "தமிழ்நாடு மாநில வாரியம்",
        "short_en": "State Board (HSC)",
        "short_ta": "மாநில வாரியம் (HSC)",
        "authority_en": "Directorate of Government Examinations (TNDGE)",
        "authority_ta": "அரசுத் தேர்வுகள் இயக்ககம் (TNDGE)",
        "website": "dge.tn.gov.in",
        "structure_en": (
            "2 Languages (Language 1: Tamil / regional / alternative language; Language 2: English) "
            "paired with a fixed group of 4 core/elective subjects, classified as Academic or Vocational."
        ),
        "structure_ta": (
            "2 மொழிகள் (மொழி 1: தமிழ் / பிராந்திய / மாற்று மொழி; மொழி 2: ஆங்கிலம்) "
            "மற்றும் 4 முதன்மை/விருப்பப் பாடங்கள் கொண்ட நிலையான பிரிவு — கல்வி அல்லது தொழிற்கல்வி வகை."
        ),
        "note_en": "",
        "note_ta": "",
        "streams": [
            {
                "code": "TN-SCI-MATHS",
                "section_en": "Academic Stream", "section_ta": "கல்விப் பிரிவு",
                "name_en": "Science – Mathematics Based", "name_ta": "அறிவியல் – கணிதம் சார்ந்தது",
                "group_codes": "101–106", "icon": "calculator-variant",
                "core_en": ["Physics", "Chemistry", "Mathematics"],
                "core_ta": ["இயற்பியல்", "வேதியியல்", "கணிதம்"],
                "options_title_en": "Your 4th subject", "options_title_ta": "உங்கள் 4வது பாடம்",
                "options": [
                    _opt("Biology", "உயிரியல்", ["PCM", "PCB"]),
                    _opt("Computer Science", "கணினி அறிவியல்", ["PCM", "CS"]),
                    _opt("Statistics", "புள்ளியியல்", ["PCM"]),
                    _opt("Biochemistry", "உயிர்வேதியியல்", ["PCM"]),
                    _opt("Home Science", "மனையியல்", ["PCM"]),
                    _opt("Communicative English", "தொடர்பு ஆங்கிலம்", ["PCM"]),
                ],
                "groups": ["PCM"],
            },
            {
                "code": "TN-SCI-BIO",
                "section_en": "Academic Stream", "section_ta": "கல்விப் பிரிவு",
                "name_en": "Science – Biology / Pure Science Based",
                "name_ta": "அறிவியல் – உயிரியல் / தூய அறிவியல் சார்ந்தது",
                "group_codes": "201–209", "icon": "leaf",
                "core_en": ["Physics", "Chemistry", "Biology (or Botany & Zoology)"],
                "core_ta": ["இயற்பியல்", "வேதியியல்", "உயிரியல் (அல்லது தாவரவியல் & விலங்கியல்)"],
                "options_title_en": "Your 4th elective", "options_title_ta": "உங்கள் 4வது விருப்பப் பாடம்",
                "options": [
                    _opt("Computer Science", "கணினி அறிவியல்", ["PCB", "CS"]),
                    _opt("Microbiology", "நுண்ணுயிரியல்", ["PCB"]),
                    _opt("Nursing", "செவிலியம்", ["PCB"]),
                    _opt("Nutrition & Dietetics", "ஊட்டச்சத்து & உணவியல்", ["PCB"]),
                    _opt("Home Science", "மனையியல்", ["PCB"]),
                    _opt("Agriculture basics", "வேளாண்மை அடிப்படை", ["PCB"]),
                ],
                "groups": ["PCB"],
            },
            {
                "code": "TN-COM-HUM",
                "section_en": "Academic Stream", "section_ta": "கல்விப் பிரிவு",
                "name_en": "Commerce & Humanities", "name_ta": "வணிகம் & மனிதவியல்",
                "group_codes": "301–308 & 401–406", "icon": "cash-multiple",
                "core_en": ["Commerce", "Accountancy", "Economics"],
                "core_ta": ["வணிகவியல்", "கணக்குப்பதிவியல்", "பொருளியல்"],
                "options_title_en": "Paired with", "options_title_ta": "இணைப் பாடம்",
                "options": [
                    _opt("Business Mathematics", "வணிகக் கணிதம்", ["COM"]),
                    _opt("Statistics", "புள்ளியியல்", ["COM"]),
                    _opt("Computer Science", "கணினி அறிவியல்", ["COM", "CS"]),
                    _opt("History", "வரலாறு", ["COM", "ARTS"]),
                    _opt("Political Science", "அரசியல் அறிவியல்", ["COM", "ARTS"]),
                    _opt("Ethics", "அறவியல்", ["COM", "ARTS"]),
                    _opt("Geography", "புவியியல்", ["COM", "ARTS"]),
                    _opt("Indian Culture", "இந்தியப் பண்பாடு", ["COM", "ARTS"]),
                ],
                "groups": ["COM"],
            },
            {
                "code": "TN-VOC",
                "section_en": "Vocational Stream", "section_ta": "தொழிற்கல்விப் பிரிவு",
                "name_en": "Vocational Stream", "name_ta": "தொழிற்கல்விப் பிரிவு",
                "group_codes": "421–462 & 701–799", "icon": "tools",
                "core_en": ["Languages", "Core foundation subjects", "Practical training", "Vocational theory"],
                "core_ta": ["மொழிகள்", "அடிப்படைப் பாடங்கள்", "செய்முறைப் பயிற்சி", "தொழிற்கல்விக் கோட்பாடு"],
                "options_title_en": "Your speciality", "options_title_ta": "உங்கள் சிறப்புப் பிரிவு",
                "options": [
                    _opt("Engineering & Technology (Electrical, Mechanical, Draughtsman, Civil)",
                         "பொறியியல் & தொழில்நுட்பம் (மின், இயந்திர, வரைவாளர், சிவில்)", ["ARTS"]),
                    _opt("Agriculture & Related Sciences", "வேளாண்மை & தொடர்புடைய அறிவியல்", ["ARTS"]),
                    _opt("Home Science & Nursing / Medical Lab Assistant",
                         "மனையியல் & செவிலியம் / மருத்துவ ஆய்வக உதவியாளர்", ["ARTS"]),
                    _opt("Commercial & Business Operations (Accountancy & Auditing, Office Management, Secretarial Practice)",
                         "வணிக & தொழில் செயல்பாடுகள் (கணக்கு & தணிக்கை, அலுவலக மேலாண்மை, செயலகப் பயிற்சி)", ["COM"]),
                ],
                "groups": ["ARTS"],
            },
        ],
    },
    {
        "code": "CBSE",
        "icon": "bank",
        "name_en": "CBSE",
        "name_ta": "CBSE (மத்திய வாரியம்)",
        "short_en": "Central Board of Secondary Education",
        "short_ta": "மத்திய இடைநிலைக் கல்வி வாரியம்",
        "authority_en": "Central Board of Secondary Education (CBSE)",
        "authority_ta": "மத்திய இடைநிலைக் கல்வி வாரியம் (CBSE)",
        "website": "cbse.gov.in",
        "structure_en": (
            "Flexible, without numeric group codes: 2 Languages (English Core/Elective is mandatory, plus a "
            "regional or international language), 3 primary elective subjects and an optional 6th subject."
        ),
        "structure_ta": (
            "எண் குறியீடு இல்லாத நெகிழ்வான அமைப்பு: 2 மொழிகள் (ஆங்கிலம் கட்டாயம் + ஒரு பிராந்திய / சர்வதேச மொழி), "
            "3 முதன்மை விருப்பப் பாடங்கள் மற்றும் ஒரு விருப்ப 6வது பாடம்."
        ),
        "note_en": "Skill electives allowed across all tracks: Artificial Intelligence, Web Application, Marketing, Taxation and Tourism.",
        "note_ta": "அனைத்துப் பிரிவுகளிலும் திறன் பாடங்கள் அனுமதி: செயற்கை நுண்ணறிவு, வலை பயன்பாடு, சந்தைப்படுத்தல், வரியியல், சுற்றுலா.",
        "streams": [
            {
                "code": "CBSE-PCM",
                "section_en": "Science Stream", "section_ta": "அறிவியல் பிரிவு",
                "name_en": "PCM Group", "name_ta": "PCM பிரிவு",
                "group_codes": "", "icon": "calculator-variant",
                "core_en": ["English", "Physics", "Chemistry", "Mathematics"],
                "core_ta": ["ஆங்கிலம்", "இயற்பியல்", "வேதியியல்", "கணிதம்"],
                "options_title_en": "Your elective", "options_title_ta": "உங்கள் விருப்பப் பாடம்",
                "options": [
                    _opt("Computer Science", "கணினி அறிவியல்", ["PCM", "CS"]),
                    _opt("Informatics Practices", "தகவல் நடைமுறைகள்", ["PCM", "CS"]),
                    _opt("Economics", "பொருளியல்", ["PCM"]),
                    _opt("Engineering Graphics", "பொறியியல் வரைகலை", ["PCM"]),
                    _opt("Physical Education", "உடற்கல்வி", ["PCM"]),
                    _opt("Applied Mathematics", "பயன்பாட்டுக் கணிதம்", ["PCM"]),
                    _opt("Psychology", "உளவியல்", ["PCM"]),
                ],
                "groups": ["PCM"],
            },
            {
                "code": "CBSE-PCB",
                "section_en": "Science Stream", "section_ta": "அறிவியல் பிரிவு",
                "name_en": "PCB Group", "name_ta": "PCB பிரிவு",
                "group_codes": "", "icon": "leaf",
                "core_en": ["English", "Physics", "Chemistry", "Biology"],
                "core_ta": ["ஆங்கிலம்", "இயற்பியல்", "வேதியியல்", "உயிரியல்"],
                "options_title_en": "Your elective", "options_title_ta": "உங்கள் விருப்பப் பாடம்",
                "options": [
                    _opt("Psychology", "உளவியல்", ["PCB"]),
                    _opt("Biotechnology", "உயிரி தொழில்நுட்பம்", ["PCB"]),
                    _opt("Computer Science", "கணினி அறிவியல்", ["PCB", "CS"]),
                    _opt("Physical Education", "உடற்கல்வி", ["PCB"]),
                    _opt("Economics", "பொருளியல்", ["PCB"]),
                    _opt("Home Science", "மனையியல்", ["PCB"]),
                ],
                "groups": ["PCB"],
            },
            {
                "code": "CBSE-PCMB",
                "section_en": "Science Stream", "section_ta": "அறிவியல் பிரிவு",
                "name_en": "PCMB Group", "name_ta": "PCMB பிரிவு",
                "group_codes": "", "icon": "atom",
                "core_en": ["English", "Physics", "Chemistry", "Mathematics", "Biology"],
                "core_ta": ["ஆங்கிலம்", "இயற்பியல்", "வேதியியல்", "கணிதம்", "உயிரியல்"],
                "options_title_en": "", "options_title_ta": "",
                "options": [],
                "groups": ["PCM", "PCB"],
            },
            {
                "code": "CBSE-COM",
                "section_en": "Commerce Stream", "section_ta": "வணிகப் பிரிவு",
                "name_en": "Commerce", "name_ta": "வணிகம்",
                "group_codes": "", "icon": "cash-multiple",
                "core_en": ["Accountancy", "Business Studies", "Economics", "English"],
                "core_ta": ["கணக்குப்பதிவியல்", "வணிக ஆய்வுகள்", "பொருளியல்", "ஆங்கிலம்"],
                "options_title_en": "Elective / skill addition", "options_title_ta": "விருப்ப / திறன் பாடம்",
                "options": [
                    _opt("Applied Mathematics", "பயன்பாட்டுக் கணிதம்", ["COM"]),
                    _opt("Mathematics", "கணிதம்", ["COM"]),
                    _opt("Entrepreneurship", "தொழில்முனைவு", ["COM"]),
                    _opt("Informatics Practices", "தகவல் நடைமுறைகள்", ["COM", "CS"]),
                    _opt("Legal Studies", "சட்டக் கல்வி", ["COM"]),
                    _opt("Financial Markets Management", "நிதிச் சந்தை மேலாண்மை", ["COM"]),
                    _opt("Physical Education", "உடற்கல்வி", ["COM"]),
                ],
                "groups": ["COM"],
            },
            {
                "code": "CBSE-HUM",
                "section_en": "Humanities / Arts Stream", "section_ta": "மனிதவியல் / கலைப் பிரிவு",
                "name_en": "Humanities / Arts", "name_ta": "மனிதவியல் / கலை",
                "group_codes": "", "icon": "palette",
                "core_en": ["English"],
                "core_ta": ["ஆங்கிலம்"],
                "options_title_en": "Subjects available", "options_title_ta": "கிடைக்கும் பாடங்கள்",
                "options": [
                    _opt(en, ta, ["ARTS"]) for en, ta in [
                        ("History", "வரலாறு"), ("Political Science", "அரசியல் அறிவியல்"),
                        ("Geography", "புவியியல்"), ("Economics", "பொருளியல்"),
                        ("Psychology", "உளவியல்"), ("Sociology", "சமூகவியல்"),
                        ("Legal Studies", "சட்டக் கல்வி"), ("Fine Arts", "நுண்கலை"),
                        ("Applied Art", "பயன்பாட்டுக் கலை"), ("Mass Media Studies", "ஊடகக் கல்வி"),
                        ("Fashion Studies", "ஆடை வடிவமைப்புக் கல்வி"), ("Physical Education", "உடற்கல்வி"),
                    ]
                ],
                "groups": ["ARTS"],
            },
        ],
    },
]

COMPARISON = [
    {
        "feature_en": "Syllabus Focus", "feature_ta": "பாடத்திட்டக் கவனம்",
        "TN_en": "State-centric; aligns with local professional entrance and TNEA engineering counselling norms.",
        "TN_ta": "மாநிலம் சார்ந்தது; உள்ளூர் தொழில்முறை நுழைவு மற்றும் TNEA பொறியியல் கவுன்சிலிங் விதிகளுடன் ஒத்தது.",
        "CBSE_en": "National-centric; structured for competitive tests like JEE, NEET and CUET.",
        "CBSE_ta": "தேசியம் சார்ந்தது; JEE, NEET, CUET போன்ற போட்டித் தேர்வுகளுக்கு ஏற்றது.",
    },
    {
        "feature_en": "Subject Structure", "feature_ta": "பாட அமைப்பு",
        "TN_en": "Rigid pre-defined numeric group codes (e.g., 102, 204).",
        "TN_ta": "முன்பே வரையறுக்கப்பட்ட எண் குறியீட்டுப் பிரிவுகள் (எ.கா. 102, 204).",
        "CBSE_en": "Flexible subject combinations tailored by school offerings within Science, Commerce and Arts.",
        "CBSE_ta": "அறிவியல், வணிகம், கலையில் பள்ளி வழங்கும் நெகிழ்வான பாடச் சேர்க்கைகள்.",
    },
    {
        "feature_en": "Primary Authority", "feature_ta": "முதன்மை அதிகாரம்",
        "TN_en": "Directorate of Government Examinations (dge.tn.gov.in)",
        "TN_ta": "அரசுத் தேர்வுகள் இயக்ககம் (dge.tn.gov.in)",
        "CBSE_en": "Central Board of Secondary Education (cbse.gov.in)",
        "CBSE_ta": "மத்திய இடைநிலைக் கல்வி வாரியம் (cbse.gov.in)",
    },
]


def board_summaries():
    return [
        {k: b[k] for k in ("code", "icon", "name_en", "name_ta", "short_en", "short_ta")}
        | {"stream_count": len(b["streams"])}
        for b in BOARDS
    ]


def get_board(code: str):
    return next((b for b in BOARDS if b["code"] == code.upper()), None)
