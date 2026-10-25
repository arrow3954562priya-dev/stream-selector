"""Complete Tamil Nadu +2 Career Decision Chart data (2026-27).

Every course from the source PDF is captured here across 22 categories (A-V),
along with the +2 groups, the Quick Decision Map, the eligibility key and the
official disclaimers. Category and group titles carry Tamil translations for the
bilingual UI; individual degree names are kept in their standard English form as
that is how they appear on university prospectuses.
"""

# ---------------------------------------------------------------------------
# +2 groups students pick from at the very start
# ---------------------------------------------------------------------------
GROUPS = [
    {
        "code": "PCM",
        "name_en": "Maths Group (PCM)",
        "name_ta": "கணிதப் பிரிவு (PCM)",
        "desc_en": "Physics + Chemistry + Mathematics",
        "desc_ta": "இயற்பியல் + வேதியியல் + கணிதம்",
        "icon": "calculator-variant",
        "map_en": "Engineering, Architecture, B.Sc Mathematics/Physics/Chemistry, Statistics, Data Science, Computer Science, Economics, Actuarial Science, Defence, Aviation, Law, Management.",
        "map_ta": "பொறியியல், கட்டிடக்கலை, B.Sc கணிதம்/இயற்பியல்/வேதியியல், புள்ளியியல், தரவு அறிவியல், கணினி அறிவியல், பொருளியல், ஆக்சூரியல் அறிவியல், பாதுகாப்பு, விமானவியல், சட்டம், மேலாண்மை.",
    },
    {
        "code": "PCB",
        "name_en": "Biology Group (PCB)",
        "name_ta": "உயிரியல் பிரிவு (PCB)",
        "desc_en": "Physics + Chemistry + Biology",
        "desc_ta": "இயற்பியல் + வேதியியல் + உயிரியல்",
        "icon": "leaf",
        "map_en": "MBBS, BDS, AYUSH, Nursing, Pharmacy, Physiotherapy, Allied Health, Biotechnology, Microbiology, Biochemistry, Agriculture, Food Science, Nutrition, Psychology, Forensic Science.",
        "map_ta": "MBBS, BDS, ஆயுஷ், செவிலியம், மருந்தியல், பிசியோதெரபி, துணை மருத்துவம், உயிரி தொழில்நுட்பம், நுண்ணுயிரியல், உயிர்வேதியியல், வேளாண்மை, உணவு அறிவியல், ஊட்டச்சத்து, உளவியல், தடயவியல்.",
    },
    {
        "code": "CS",
        "name_en": "Computer Science (CS)",
        "name_ta": "கணினி அறிவியல் (CS)",
        "desc_en": "Computer Science / related",
        "desc_ta": "கணினி அறிவியல் / தொடர்புடையவை",
        "icon": "laptop",
        "map_en": "CSE, IT, AI, Machine Learning, Data Science, Cybersecurity, Cloud, IoT, BCA, B.Sc CS/IT/Data Science, Business Analytics, Electronics, Robotics, Mechatronics.",
        "map_ta": "CSE, IT, செயற்கை நுண்ணறிவு, இயந்திர கற்றல், தரவு அறிவியல், சைபர் பாதுகாப்பு, கிளவுட், IoT, BCA, B.Sc CS/IT/தரவு அறிவியல், வணிக பகுப்பாய்வு, மின்னணுவியல், ரோபோட்டிக்ஸ், மெக்காட்ரானிக்ஸ்.",
    },
    {
        "code": "COM",
        "name_en": "Commerce Group",
        "name_ta": "வணிகப் பிரிவு",
        "desc_en": "Commerce / Accountancy related",
        "desc_ta": "வணிகம் / கணக்கியல் தொடர்புடையவை",
        "icon": "cash-multiple",
        "map_en": "B.Com, BBA, Finance, Banking, Accounting, CA, CMA, CS, ACCA, Economics, Business Analytics, Entrepreneurship, Law and Management.",
        "map_ta": "B.Com, BBA, நிதி, வங்கியியல், கணக்கியல், CA, CMA, CS, ACCA, பொருளியல், வணிக பகுப்பாய்வு, தொழில்முனைவு, சட்டம் மற்றும் மேலாண்மை.",
    },
    {
        "code": "ARTS",
        "name_en": "Arts / Any Group",
        "name_ta": "கலைப் பிரிவு / எந்தப் பிரிவும்",
        "desc_en": "Open to multiple streams",
        "desc_ta": "பல பிரிவுகளுக்கும் திறந்தது",
        "icon": "palette",
        "map_en": "Law, Psychology, Journalism, Design, Media, Hotel Management, Tourism, Languages, Social Work, Management, Sports and many Arts degrees.",
        "map_ta": "சட்டம், உளவியல், பத்திரிகையியல், வடிவமைப்பு, ஊடகம், ஹோட்டல் மேலாண்மை, சுற்றுலா, மொழிகள், சமூகப் பணி, மேலாண்மை, விளையாட்டு மற்றும் பல கலைப் பட்டங்கள்.",
    },
]

ELIGIBILITY_KEY = [
    {"key": "PCM", "en": "Physics + Chemistry + Mathematics", "ta": "இயற்பியல் + வேதியியல் + கணிதம்"},
    {"key": "PCB", "en": "Physics + Chemistry + Biology", "ta": "இயற்பியல் + வேதியியல் + உயிரியல்"},
    {"key": "CS", "en": "Computer Science / related", "ta": "கணினி அறிவியல் / தொடர்புடையவை"},
    {"key": "COM", "en": "Commerce / Accountancy related", "ta": "வணிகம் / கணக்கியல் தொடர்புடையவை"},
    {"key": "ALL", "en": "Open to multiple streams, subject to institution rules", "ta": "நிறுவன விதிகளுக்கு உட்பட்டு பல பிரிவுகளுக்கும்"},
    {"key": "UNI", "en": "University-specific", "ta": "பல்கலைக்கழகம் சார்ந்தது"},
]

DISCLAIMER_EN = (
    "A course appearing in this chart does not mean that every Tamil Nadu college "
    "offers it or that every student in the listed stream is eligible. Always verify "
    "the current official prospectus before applying. Admission route examples: TNEA "
    "for participating Tamil Nadu engineering admissions; TNGASA for Tamil Nadu "
    "Government Arts & Science Colleges; NEET-based counselling for specified medical "
    "courses; NATA/approved routes for architecture; CLAT/other university routes for "
    "law; ICAI/ICMAI/ICSI for professional accounting pathways. Prepared as a general "
    "2026-27 planning guide - official notifications and prospectuses are the final authority."
)
DISCLAIMER_TA = (
    "இந்த அட்டவணையில் ஒரு பாடநெறி இடம்பெறுவது, தமிழ்நாட்டின் ஒவ்வொரு கல்லூரியும் அதை "
    "வழங்குகிறது என்றோ, குறிப்பிட்ட பிரிவின் ஒவ்வொரு மாணவரும் தகுதியுடையவர் என்றோ "
    "அர்த்தமல்ல. விண்ணப்பிப்பதற்கு முன் அதிகாரப்பூர்வ கையேட்டை உறுதிசெய்யவும். இது "
    "2026-27 ஆண்டுக்கான பொது வழிகாட்டி மட்டுமே - அதிகாரப்பூர்வ அறிவிப்புகளே இறுதி முடிவு."
)

# ---------------------------------------------------------------------------
# 22 categories A-V with every course from the PDF
# ---------------------------------------------------------------------------
CATEGORIES = [
    {
        "code": "A", "icon": "cog",
        "title_en": "Engineering & Technology", "title_ta": "பொறியியல் & தொழில்நுட்பம்",
        "desc_en": "B.E / B.Tech degrees across computing, electronics, mechanical, civil and more.",
        "desc_ta": "கணினி, மின்னணு, இயந்திர, சிவில் உள்ளிட்ட B.E / B.Tech பட்டங்கள்.",
        "courses": [
            {"name": "B.E./B.Tech Computer Science & Engineering", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Information Technology", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.Tech Artificial Intelligence", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.Tech AI & Machine Learning", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.Tech AI & Data Science", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.Tech Data Science", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Cyber Security", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.E. Computer Science & Business Systems", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.E. Computer Science & Design", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Electronics & Communication", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Electrical & Electronics Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Instrumentation & Control Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Mechanical Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Automobile Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Mechatronics Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Robotics & Automation", "bg": "PCM/CS", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Civil Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Chemical Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Biotechnology", "bg": "PCM/PCB", "route": "TNEA/UNI"},
            {"name": "B.E./B.Tech Biomedical Engineering", "bg": "PCM/PCB", "route": "TNEA/UNI"},
            {"name": "B.Tech Food Technology", "bg": "PCM/PCB", "route": "TNEA/UNI"},
            {"name": "B.Tech Agricultural Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Aerospace/Aeronautical Engineering", "bg": "PCM", "route": "UNI"},
            {"name": "B.E. Marine Engineering", "bg": "PCM", "route": "UNI/Entrance"},
            {"name": "B.Tech Petroleum Engineering", "bg": "PCM", "route": "UNI"},
            {"name": "B.Tech Mining Engineering", "bg": "PCM", "route": "UNI"},
            {"name": "B.Tech Metallurgical Engineering", "bg": "PCM", "route": "UNI"},
            {"name": "B.E. Production Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.E. Industrial/Manufacturing Engineering", "bg": "PCM", "route": "UNI"},
            {"name": "B.Tech Textile Technology", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.Tech Fashion Technology", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.Tech Polymer Technology", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.Tech Leather Technology", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.Tech Printing Technology", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.Tech Environmental Engineering", "bg": "PCM", "route": "UNI"},
            {"name": "B.Tech Internet of Things", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Tech Cloud Computing", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Tech Blockchain Technology", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Tech Information Security", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Tech Software Engineering", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Tech Embedded Systems", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Tech VLSI Design", "bg": "PCM", "route": "UNI"},
        ],
    },
    {
        "code": "B", "icon": "floor-plan",
        "title_en": "Architecture, Planning & Design", "title_ta": "கட்டிடக்கலை, திட்டமிடல் & வடிவமைப்பு",
        "desc_en": "B.Arch, B.Plan and the family of B.Des design degrees.",
        "desc_ta": "B.Arch, B.Plan மற்றும் B.Des வடிவமைப்பு பட்டங்கள்.",
        "courses": [
            {"name": "B.Arch", "bg": "PCM", "route": "NATA/approved route"},
            {"name": "B.Plan", "bg": "PCM/eligibility varies", "route": "Entrance/UNI"},
            {"name": "B.Des Product Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Communication Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Industrial Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Fashion Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Textile Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Interior Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Graphic Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Interaction/UX Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "B.Des Animation/Game Design", "bg": "ALL", "route": "UNI/portfolio"},
            {"name": "Bachelor of Interior Design", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Visual Design", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "C", "icon": "laptop",
        "title_en": "Computer / IT / Data", "title_ta": "கணினி / தகவல் தொழில்நுட்பம் / தரவு",
        "desc_en": "BCA and B.Sc programmes in computing, AI, data and cyber security.",
        "desc_ta": "BCA மற்றும் கணினி, AI, தரவு, சைபர் பாதுகாப்பு B.Sc பட்டங்கள்.",
        "courses": [
            {"name": "BCA", "bg": "CS/Maths/ALL*", "route": "UNI"},
            {"name": "BCA Data Science", "bg": "CS/Maths", "route": "UNI"},
            {"name": "BCA Artificial Intelligence", "bg": "CS/Maths", "route": "UNI"},
            {"name": "BCA Cyber Security", "bg": "CS/Maths", "route": "UNI"},
            {"name": "BCA Cloud Computing", "bg": "CS/Maths", "route": "UNI"},
            {"name": "BCA Software Development", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Computer Science", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Information Technology", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Data Science", "bg": "Maths/CS", "route": "UNI"},
            {"name": "B.Sc Artificial Intelligence", "bg": "Maths/CS", "route": "UNI"},
            {"name": "B.Sc Cyber Security", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Information Security", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Computer Applications", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Software Science", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Computer Technology", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Cloud Computing", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Internet of Things", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Multimedia", "bg": "CS/ALL", "route": "UNI"},
            {"name": "B.Sc Game Development", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Animation", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Web Technology", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Information Systems", "bg": "CS/Maths", "route": "UNI"},
            {"name": "B.Sc Mathematics & Computer Science", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Statistics & Computer Applications", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Computer Science & Data Analytics", "bg": "Maths/CS", "route": "UNI"},
            {"name": "B.Sc Computer Science & Business Analytics", "bg": "Maths/CS", "route": "UNI"},
            {"name": "B.Sc Computational Mathematics", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Computational Physics", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Bioinformatics", "bg": "PCB/Maths", "route": "UNI"},
        ],
    },
    {
        "code": "D", "icon": "medical-bag",
        "title_en": "Medicine", "title_ta": "மருத்துவம்",
        "desc_en": "MBBS, BDS, AYUSH systems and Pharm.D - mostly NEET based.",
        "desc_ta": "MBBS, BDS, ஆயுஷ் அமைப்புகள் மற்றும் Pharm.D - பெரும்பாலும் NEET அடிப்படையில்.",
        "courses": [
            {"name": "MBBS", "bg": "PCB", "route": "NEET"},
            {"name": "BDS", "bg": "PCB", "route": "NEET"},
            {"name": "BAMS", "bg": "PCB", "route": "NEET"},
            {"name": "BSMS", "bg": "PCB", "route": "NEET"},
            {"name": "BUMS", "bg": "PCB", "route": "NEET"},
            {"name": "BHMS", "bg": "PCB", "route": "NEET"},
            {"name": "BNYS", "bg": "PCB", "route": "State/approved route"},
            {"name": "Pharm.D", "bg": "PCB/PCM*", "route": "Rules vary"},
            {"name": "Pharm.D Post-baccalaureate", "bg": "Graduate", "route": "Later entry"},
        ],
    },
    {
        "code": "E", "icon": "heart-pulse",
        "title_en": "Allied Health / Healthcare", "title_ta": "துணை மருத்துவம் / சுகாதாரம்",
        "desc_en": "Nursing, Pharmacy, Physiotherapy and paramedical B.Sc programmes.",
        "desc_ta": "செவிலியம், மருந்தியல், பிசியோதெரபி மற்றும் துணை மருத்துவ B.Sc பாடநெறிகள்.",
        "courses": [
            {"name": "B.Sc Nursing", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Pharm", "bg": "PCB/PCM", "route": "State/UNI"},
            {"name": "BPT - Physiotherapy", "bg": "PCB", "route": "State/UNI"},
            {"name": "BOT - Occupational Therapy", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.ASLP - Audiology & Speech-Language Pathology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Optom Optometry", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.P.O. Prosthetics & Orthotics", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Medical Laboratory Science", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Medical Radiology & Imaging Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Radiation Therapy Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Cardiac Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Cardio-Pulmonary Perfusion Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Critical Care Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Dialysis Therapy Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Anaesthesia & Operation Theatre Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Respiratory Therapy", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Neuro Electro Physiology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Emergency Medical Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "Bachelor of Physician Associate", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Nuclear Medicine Technology", "bg": "PCB", "route": "State/UNI"},
            {"name": "B.Sc Medical Imaging Technology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Health Information Management", "bg": "PCB/ALL", "route": "UNI"},
            {"name": "B.Sc Medical Record Science", "bg": "PCB/ALL", "route": "UNI"},
            {"name": "B.Sc Operation Theatre Technology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Perfusion Technology", "bg": "PCB", "route": "UNI"},
        ],
    },
    {
        "code": "F", "icon": "atom",
        "title_en": "Pure Science", "title_ta": "அறிவியல்",
        "desc_en": "Core B.Sc degrees in Maths, Physics, Chemistry and the earth sciences.",
        "desc_ta": "கணிதம், இயற்பியல், வேதியியல் மற்றும் புவி அறிவியல் B.Sc பட்டங்கள்.",
        "courses": [
            {"name": "B.Sc Mathematics", "bg": "Maths", "route": "UNI/TNGASA"},
            {"name": "B.Sc Applied Mathematics", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Statistics", "bg": "Maths", "route": "UNI/TNGASA"},
            {"name": "B.Sc Physics", "bg": "PCM", "route": "UNI/TNGASA"},
            {"name": "B.Sc Applied Physics", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Chemistry", "bg": "PCM", "route": "UNI/TNGASA"},
            {"name": "B.Sc Industrial Chemistry", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Applied Chemistry", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Geology", "bg": "PCM/Science", "route": "UNI/TNGASA"},
            {"name": "B.Sc Geophysics", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Earth Science", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Environmental Science", "bg": "Science", "route": "UNI"},
            {"name": "B.Sc Electronics", "bg": "PCM/CS", "route": "UNI"},
            {"name": "B.Sc Electronics & Communication", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Materials Science", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Astronomy/Astrophysics", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Atmospheric Science", "bg": "PCM", "route": "UNI"},
            {"name": "B.Sc Oceanography", "bg": "Science", "route": "UNI"},
            {"name": "B.Sc Marine Science", "bg": "Science", "route": "UNI"},
            {"name": "B.Sc Forensic Science", "bg": "Science", "route": "UNI"},
            {"name": "B.Sc Industrial Physics", "bg": "PCM", "route": "UNI"},
        ],
    },
    {
        "code": "G", "icon": "microscope",
        "title_en": "Biology / Life Science", "title_ta": "உயிரியல் / வாழ்வியல் அறிவியல்",
        "desc_en": "Botany, Zoology, Biotech, Microbiology and life-science specialisations.",
        "desc_ta": "தாவரவியல், விலங்கியல், உயிரி தொழில்நுட்பம், நுண்ணுயிரியல் சிறப்புப் பிரிவுகள்.",
        "courses": [
            {"name": "B.Sc Botany", "bg": "PCB", "route": "UNI/TNGASA"},
            {"name": "B.Sc Zoology", "bg": "PCB", "route": "UNI/TNGASA"},
            {"name": "B.Sc Biotechnology", "bg": "PCB/PCM", "route": "UNI"},
            {"name": "B.Sc Microbiology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Biochemistry", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Genetics", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Molecular Biology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Biomedical Science", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Bioinformatics", "bg": "PCB/Maths", "route": "UNI"},
            {"name": "B.Sc Plant Biology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Plant Biotechnology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Advanced Zoology", "bg": "PCB", "route": "TNGASA/UNI"},
            {"name": "B.Sc Zoology & Biotechnology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Marine Biology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Fisheries Science", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Environmental Biology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Food Science", "bg": "PCB/PCM", "route": "UNI"},
            {"name": "B.Sc Food Technology", "bg": "PCB/PCM", "route": "UNI"},
            {"name": "B.Sc Nutrition & Dietetics", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Clinical Nutrition", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Neuroscience", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Biomedical Technology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Life Sciences", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Immunology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Microbial Technology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Biostatistics", "bg": "PCB/Maths", "route": "UNI"},
            {"name": "B.Sc Biotechnology & Biochemistry", "bg": "PCB", "route": "UNI"},
        ],
    },
    {
        "code": "H", "icon": "sprout",
        "title_en": "Agriculture & Animal Science", "title_ta": "வேளாண்மை & கால்நடை அறிவியல்",
        "desc_en": "B.Sc Agriculture, Horticulture, Forestry, Fisheries and Veterinary paths.",
        "desc_ta": "B.Sc வேளாண்மை, தோட்டக்கலை, வனவியல், மீன்வளம் மற்றும் கால்நடை பாதைகள்.",
        "courses": [
            {"name": "B.Sc Agriculture", "bg": "PCB/PCM", "route": "State/University"},
            {"name": "B.Sc Horticulture", "bg": "PCB", "route": "State/University"},
            {"name": "B.Sc Forestry", "bg": "PCB/PCM", "route": "State/University"},
            {"name": "B.F.Sc Fisheries Science", "bg": "PCB", "route": "State/University"},
            {"name": "B.Tech Agricultural Engineering", "bg": "PCM", "route": "TNEA/UNI"},
            {"name": "B.Tech Food Technology", "bg": "PCB/PCM", "route": "UNI/TNEA"},
            {"name": "B.Tech Dairy Technology", "bg": "PCB/PCM", "route": "UNI"},
            {"name": "B.V.Sc & Animal Husbandry", "bg": "PCB", "route": "NEET/approved route"},
            {"name": "B.Sc Sericulture", "bg": "Biology", "route": "UNI"},
            {"name": "B.Sc Agricultural Biotechnology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Agribusiness Management", "bg": "PCB/Commerce", "route": "UNI"},
            {"name": "B.Sc Agricultural Economics", "bg": "PCB/Maths", "route": "UNI"},
            {"name": "B.Sc Seed Technology", "bg": "PCB", "route": "UNI"},
            {"name": "B.Sc Soil Science", "bg": "PCB/PCM", "route": "UNI"},
            {"name": "B.Sc Plant Pathology", "bg": "PCB", "route": "UNI"},
        ],
    },
    {
        "code": "I", "icon": "calculator",
        "title_en": "Commerce & Accounting", "title_ta": "வணிகம் & கணக்கியல்",
        "desc_en": "B.Com general and specialised streams in finance, banking and taxation.",
        "desc_ta": "B.Com பொது மற்றும் நிதி, வங்கியியல், வரிவிதிப்பு சிறப்புப் பிரிவுகள்.",
        "courses": [
            {"name": "B.Com General", "bg": "Commerce", "route": "UNI/TNGASA"},
            {"name": "B.Com Accounting & Finance", "bg": "Commerce/Maths", "route": "UNI/TNGASA"},
            {"name": "B.Com Corporate Secretaryship", "bg": "Commerce", "route": "UNI/TNGASA"},
            {"name": "B.Com Corporate Accounting", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Banking & Insurance", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Computer Applications", "bg": "Commerce/CS", "route": "UNI"},
            {"name": "B.Com Information Systems", "bg": "Commerce/CS", "route": "UNI"},
            {"name": "B.Com Finance", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com International Business", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Marketing", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Business Analytics", "bg": "Commerce/Maths", "route": "UNI"},
            {"name": "B.Com E-Commerce", "bg": "Commerce/CS", "route": "UNI"},
            {"name": "B.Com Taxation", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Professional Accounting", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Cost & Management Accounting", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Financial Technology/FinTech", "bg": "Commerce/Maths", "route": "UNI"},
            {"name": "B.Com Logistics", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Travel & Tourism", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Retail Management", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Com Entrepreneurship", "bg": "Commerce", "route": "UNI"},
        ],
    },
    {
        "code": "J", "icon": "briefcase",
        "title_en": "Business & Management", "title_ta": "வணிகம் & மேலாண்மை",
        "desc_en": "BBA and management degrees open to most +2 streams.",
        "desc_ta": "பெரும்பாலான பிரிவுகளுக்கும் திறந்த BBA மற்றும் மேலாண்மை பட்டங்கள்.",
        "courses": [
            {"name": "BBA", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Finance", "bg": "Commerce/ALL", "route": "UNI"},
            {"name": "BBA Marketing", "bg": "Commerce/ALL", "route": "UNI"},
            {"name": "BBA Human Resource Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA International Business", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Business Analytics", "bg": "Maths/Commerce", "route": "UNI"},
            {"name": "BBA Digital Marketing", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Entrepreneurship", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Logistics", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Aviation Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Banking & Finance", "bg": "Commerce/ALL", "route": "UNI"},
            {"name": "BBA Hospital Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Retail Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Tourism Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Sports Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA FinTech", "bg": "Commerce/Maths", "route": "UNI"},
            {"name": "BMS - Bachelor of Management Studies", "bg": "ALL", "route": "UNI"},
            {"name": "BBM - Bachelor of Business Management", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Entrepreneurship", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of International Business", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "K", "icon": "chart-line",
        "title_en": "Economics, Mathematics & Finance", "title_ta": "பொருளியல், கணிதம் & நிதி",
        "desc_en": "Economics, Actuarial Science and quantitative finance degrees.",
        "desc_ta": "பொருளியல், ஆக்சூரியல் அறிவியல் மற்றும் அளவீட்டு நிதி பட்டங்கள்.",
        "courses": [
            {"name": "B.A. Economics", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.Sc Economics", "bg": "Maths/Commerce", "route": "UNI"},
            {"name": "B.A. Applied Economics", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Financial Economics", "bg": "Maths/Commerce", "route": "UNI"},
            {"name": "B.Sc Econometrics", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Actuarial Science", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Financial Mathematics", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Mathematics", "bg": "Maths", "route": "UNI/TNGASA"},
            {"name": "B.Sc Applied Mathematics", "bg": "Maths", "route": "UNI"},
            {"name": "B.Sc Statistics", "bg": "Maths", "route": "UNI/TNGASA"},
            {"name": "B.Sc Data Analytics", "bg": "Maths/CS", "route": "UNI"},
            {"name": "B.Sc Business Analytics", "bg": "Maths/Commerce", "route": "UNI"},
        ],
    },
    {
        "code": "L", "icon": "scale-balance",
        "title_en": "Law", "title_ta": "சட்டம்",
        "desc_en": "Integrated 5-year LL.B. programmes and law after graduation.",
        "desc_ta": "ஒருங்கிணைந்த 5 ஆண்டு LL.B. மற்றும் பட்டத்திற்குப் பிந்தைய சட்டப் படிப்பு.",
        "courses": [
            {"name": "B.A. LL.B.", "bg": "ALL", "route": "CLAT/UNI"},
            {"name": "B.B.A. LL.B.", "bg": "ALL", "route": "CLAT/UNI"},
            {"name": "B.Com LL.B.", "bg": "Commerce/ALL", "route": "CLAT/UNI"},
            {"name": "B.Sc LL.B.", "bg": "Science/ALL", "route": "UNI"},
            {"name": "5-year integrated LL.B.", "bg": "ALL", "route": "UNI"},
            {"name": "LL.B. after graduation", "bg": "Any degree", "route": "Entrance/UNI"},
        ],
    },
    {
        "code": "M", "icon": "brain",
        "title_en": "Psychology & Social Sciences", "title_ta": "உளவியல் & சமூக அறிவியல்",
        "desc_en": "Psychology, Sociology, Social Work and the social science degrees.",
        "desc_ta": "உளவியல், சமூகவியல், சமூகப் பணி மற்றும் சமூக அறிவியல் பட்டங்கள்.",
        "courses": [
            {"name": "B.A. Psychology", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Psychology", "bg": "ALL/Science", "route": "UNI"},
            {"name": "B.A. Applied Psychology", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Applied Psychology", "bg": "Science/ALL", "route": "UNI"},
            {"name": "B.A. Sociology", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.A. Social Work", "bg": "ALL", "route": "UNI"},
            {"name": "B.S.W. Social Work", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Political Science", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.A. Public Administration", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. History", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.A. Geography", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.A. Philosophy", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Anthropology", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. International Relations", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Public Policy", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Rural Development", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "N", "icon": "translate",
        "title_en": "Languages & Literature", "title_ta": "மொழிகள் & இலக்கியம்",
        "desc_en": "B.A. degrees in Tamil, English and world languages & literature.",
        "desc_ta": "தமிழ், ஆங்கிலம் மற்றும் உலக மொழிகள் & இலக்கிய B.A. பட்டங்கள்.",
        "courses": [
            {"name": "B.A. Tamil", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.A. English", "bg": "ALL", "route": "UNI/TNGASA"},
            {"name": "B.A. Hindi", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Sanskrit", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. French", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. German", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Spanish", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Arabic", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Persian", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Linguistics", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Comparative Literature", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Tamil Literature", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. English Literature", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "O", "icon": "bullhorn",
        "title_en": "Media, Communication & Content", "title_ta": "ஊடகம், தொடர்பு & உள்ளடக்கம்",
        "desc_en": "Journalism, Mass Communication, Visual Communication and media studies.",
        "desc_ta": "பத்திரிகையியல், வெகுஜன தொடர்பு, காட்சித் தொடர்பு மற்றும் ஊடகவியல்.",
        "courses": [
            {"name": "B.A. Journalism", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Mass Communication", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Visual Communication", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Media Studies", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Advertising", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Public Relations", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Digital Media", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Film Studies", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Film & Television Production", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Visual Communication", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Multimedia", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Journalism & Mass Communication", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Media Studies", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Advertising & Branding", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "P", "icon": "movie-open",
        "title_en": "Film, Animation & Creative Industries", "title_ta": "திரைப்படம், அனிமேஷன் & படைப்பாற்றல்",
        "desc_en": "Animation, VFX, Game Design and film production degrees.",
        "desc_ta": "அனிமேஷன், VFX, விளையாட்டு வடிவமைப்பு மற்றும் திரைப்படத் தயாரிப்பு பட்டங்கள்.",
        "courses": [
            {"name": "B.Sc Animation", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Animation & VFX", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Game Design", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Game Development", "bg": "CS/ALL", "route": "UNI"},
            {"name": "B.Sc Multimedia", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Visual Effects", "bg": "ALL", "route": "UNI"},
            {"name": "B.Des Animation", "bg": "ALL", "route": "Portfolio/UNI"},
            {"name": "B.Des Game Design", "bg": "ALL", "route": "Portfolio/UNI"},
            {"name": "B.A. Film Production", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Photography", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Cinematography", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Editing", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Sound Design", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "Q", "icon": "silverware-fork-knife",
        "title_en": "Hotel Management, Tourism & Hospitality", "title_ta": "ஹோட்டல் மேலாண்மை, சுற்றுலா & விருந்தோம்பல்",
        "desc_en": "Hotel Management, Culinary Arts, Tourism and aviation service degrees.",
        "desc_ta": "ஹோட்டல் மேலாண்மை, சமையல் கலை, சுற்றுலா மற்றும் விமான சேவை பட்டங்கள்.",
        "courses": [
            {"name": "BHM - Hotel Management", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Hospitality Management", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Hospitality & Hotel Administration", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Culinary Arts", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Culinary Arts", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Hospitality Management", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Tourism Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Tourism Management", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Travel & Tourism", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Travel & Tourism", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Aviation", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Airport Management", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Aviation", "bg": "ALL", "route": "UNI"},
            {"name": "Bachelor of Event Management", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "R", "icon": "airplane",
        "title_en": "Aviation", "title_ta": "விமானவியல்",
        "desc_en": "Pilot training, aviation degrees and aircraft maintenance pathways.",
        "desc_ta": "விமானி பயிற்சி, விமானவியல் பட்டங்கள் மற்றும் விமான பராமரிப்பு பாதைகள்.",
        "courses": [
            {"name": "Commercial Pilot Training", "bg": "PCM", "route": "DGCA-approved route"},
            {"name": "B.Sc Aviation", "bg": "PCM", "route": "UNI"},
            {"name": "BBA Aviation", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Airport Management", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Airport Management", "bg": "ALL", "route": "UNI"},
            {"name": "Aircraft Maintenance Engineering pathway", "bg": "PCM", "route": "DGCA-approved route"},
            {"name": "Aviation Management", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "S", "icon": "school",
        "title_en": "Education / Teaching", "title_ta": "கல்வி / ஆசிரியர் பணி",
        "desc_en": "Integrated B.Ed degrees and teaching qualification pathways.",
        "desc_ta": "ஒருங்கிணைந்த B.Ed பட்டங்கள் மற்றும் ஆசிரியர் தகுதி பாதைகள்.",
        "courses": [
            {"name": "B.El.Ed", "bg": "+2", "route": "Institution-specific"},
            {"name": "B.A. B.Ed Integrated", "bg": "Relevant stream", "route": "UNI"},
            {"name": "B.Sc B.Ed Integrated", "bg": "Science", "route": "UNI"},
            {"name": "B.Com B.Ed Integrated", "bg": "Commerce", "route": "UNI"},
            {"name": "B.Ed", "bg": "Usually after graduation", "route": "University"},
            {"name": "Special Education-related degree", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "T", "icon": "bank",
        "title_en": "Government / Public-Service Degrees", "title_ta": "அரசு / பொதுப்பணி சார்ந்த பட்டங்கள்",
        "desc_en": "Arts degrees favoured for civil service and public-service careers.",
        "desc_ta": "குடிமைப் பணி மற்றும் பொதுப்பணி வாழ்க்கைக்கு ஏற்ற கலைப் பட்டங்கள்.",
        "courses": [
            {"name": "B.A. Public Administration", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Political Science", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. History", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Economics", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Sociology", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Geography", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Defence Studies", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Criminology", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Police Administration", "bg": "ALL", "route": "UNI"},
            {"name": "B.Sc Criminology & Forensic Science", "bg": "Science", "route": "UNI"},
        ],
    },
    {
        "code": "U", "icon": "run",
        "title_en": "Sports & Physical Education", "title_ta": "விளையாட்டு & உடற்கல்வி",
        "desc_en": "Physical education, sports science and fitness degrees.",
        "desc_ta": "உடற்கல்வி, விளையாட்டு அறிவியல் மற்றும் உடற்தகுதி பட்டங்கள்.",
        "courses": [
            {"name": "B.P.Ed", "bg": "Eligibility varies", "route": "UNI"},
            {"name": "B.Sc Physical Education", "bg": "ALL", "route": "UNI"},
            {"name": "B.A. Sports Management", "bg": "ALL", "route": "UNI"},
            {"name": "BBA Sports Management", "bg": "ALL", "route": "UNI"},
            {"name": "Sports Science", "bg": "Science/ALL", "route": "UNI"},
            {"name": "Exercise Science", "bg": "Science/ALL", "route": "UNI"},
            {"name": "Fitness & Wellness", "bg": "ALL", "route": "UNI"},
        ],
    },
    {
        "code": "V", "icon": "certificate",
        "title_en": "Professional Accounting & Finance", "title_ta": "தொழில்முறை கணக்கியல் & நிதி தகுதிகள்",
        "desc_en": "CA, CMA, CS, ACCA and other professional finance qualifications.",
        "desc_ta": "CA, CMA, CS, ACCA மற்றும் பிற தொழில்முறை நிதி தகுதிகள்.",
        "courses": [
            {"name": "CA - Chartered Accountant", "bg": "Commerce/ALL", "route": "ICAI"},
            {"name": "CMA - Cost Accountant", "bg": "Commerce/ALL", "route": "ICMAI"},
            {"name": "CS - Company Secretary", "bg": "Commerce/ALL", "route": "ICSI"},
            {"name": "ACCA", "bg": "Commerce/ALL", "route": "ACCA"},
            {"name": "CFA pathway", "bg": "Eligibility varies", "route": "CFA Institute"},
            {"name": "Actuarial Science pathway", "bg": "Maths", "route": "Actuarial exams"},
        ],
    },
]

# Tokens that mean a course is open to essentially any +2 group.
_OPEN_TOKENS = [
    "ALL", "ANY", "ELIGIBILITY VARIES", "+2", "RELEVANT STREAM",
    "USUALLY AFTER GRADUATION", "GRADUATE", "ANY DEGREE", "INSTITUTION",
]

ALL_GROUP_CODES = ["PCM", "PCB", "CS", "COM", "ARTS"]

# Plain-language explanation for every admission-route token used in the chart.
ROUTE_GLOSSARY = {
    "TNEA": {
        "en": "TNEA — Tamil Nadu Engineering Admissions (Anna University counselling)",
        "ta": "TNEA — தமிழ்நாடு பொறியியல் சேர்க்கை (அண்ணா பல்கலை கவுன்சிலிங்)",
    },
    "TNGASA": {
        "en": "TNGASA — Tamil Nadu Govt Arts & Science Colleges admission",
        "ta": "TNGASA — தமிழ்நாடு அரசு கலை & அறிவியல் கல்லூரி சேர்க்கை",
    },
    "NEET": {
        "en": "NEET — national medical entrance exam + counselling",
        "ta": "NEET — தேசிய மருத்துவ நுழைவுத் தேர்வு + கவுன்சிலிங்",
    },
    "NATA": {
        "en": "NATA — National Aptitude Test in Architecture",
        "ta": "NATA — தேசிய கட்டிடக்கலை திறனாய்வுத் தேர்வு",
    },
    "CLAT": {
        "en": "CLAT — Common Law Admission Test",
        "ta": "CLAT — பொது சட்ட நுழைவுத் தேர்வு",
    },
    "ICAI": {
        "en": "ICAI — Chartered Accountancy (Foundation right after +2)",
        "ta": "ICAI — CA படிப்பு (+2க்குப் பின் Foundation)",
    },
    "ICMAI": {"en": "ICMAI — Cost & Management Accountancy", "ta": "ICMAI — CMA படிப்பு"},
    "ICSI": {"en": "ICSI — Company Secretary course", "ta": "ICSI — நிறுவன செயலாளர் படிப்பு"},
    "ACCA": {"en": "ACCA — global accounting qualification", "ta": "ACCA — சர்வதேச கணக்கியல் தகுதி"},
    "CFA INSTITUTE": {
        "en": "CFA Institute — investment & finance pathway",
        "ta": "CFA Institute — முதலீடு & நிதிப் பாதை",
    },
    "ACTUARIAL EXAMS": {
        "en": "Actuarial exams — professional papers",
        "ta": "Actuarial தேர்வுகள் — தொழில்முறைத் தேர்வுகள்",
    },
    "DGCA-APPROVED ROUTE": {
        "en": "DGCA-approved flying / maintenance training route",
        "ta": "DGCA அங்கீகரிக்கப்பட்ட விமானப் பயிற்சி வழி",
    },
    "UNI": {
        "en": "Direct university admission (merit / institution's own process)",
        "ta": "பல்கலைக்கழக நேரடி சேர்க்கை (தரவரிசை / சொந்தச் செயல்முறை)",
    },
    "ENTRANCE": {"en": "Entrance-exam based admission", "ta": "நுழைவுத் தேர்வு அடிப்படையில் சேர்க்கை"},
    "PORTFOLIO": {
        "en": "Portfolio / audition based admission",
        "ta": "போர்ட்ஃபோலியோ / திறனாய்வு அடிப்படையில் சேர்க்கை",
    },
    "STATE": {
        "en": "State admission process (counselling)",
        "ta": "மாநில சேர்க்கை செயல்முறை (கவுன்சிலிங்)",
    },
    "APPROVED ROUTE": {
        "en": "Approved admission route — verify with the institution",
        "ta": "அங்கீகரிக்கப்பட்ட சேர்க்கை வழி — நிறுவனத்திடம் உறுதிசெய்யவும்",
    },
    "UNIVERSITY": {"en": "University admission process", "ta": "பல்கலைக்கழக சேர்க்கை செயல்முறை"},
    "INSTITUTION-SPECIFIC": {
        "en": "Varies by institution — check the prospectus",
        "ta": "நிறுவனத்திற்கு ஏற்ப மாறும் — கையேட்டைப் பார்க்கவும்",
    },
    "LATER ENTRY": {
        "en": "Entry after completing the basic degree",
        "ta": "அடிப்படைப் பட்டத்திற்குப் பிந்தைய சேர்க்கை",
    },
    "RULES VARY": {
        "en": "Rules vary by university — verify",
        "ta": "விதிகள் பல்கலைக்கழகம் வாரியாக மாறும் — உறுதிசெய்யவும்",
    },
}


def course_matches_group(group_code: str, bg: str) -> bool:
    """Whether a course (with background string `bg`) is reachable by a +2 group."""
    b = (bg or "").upper()
    if any(tok in b for tok in _OPEN_TOKENS):
        return True
    if group_code == "PCM":
        return "PCM" in b or "MATHS" in b or "SCIENCE" in b
    if group_code == "PCB":
        return "PCB" in b or "BIOLOGY" in b or "SCIENCE" in b
    if group_code == "CS":
        return "CS" in b or "COMPUTER" in b or "MATHS" in b
    if group_code == "COM":
        return "COMMERCE" in b
    if group_code == "ARTS":
        return False  # only the open tokens above apply to Arts students
    return False


def course_groups(bg: str) -> list:
    """Which +2 groups can reach this course (per the chart's eligibility rules)."""
    return [g for g in ALL_GROUP_CODES if course_matches_group(g, bg)]


def build_categories(group_code: str | None = None):
    """Return categories with per-course match info (optionally filtered by group)."""
    # `group_code` may be a comma list (e.g. "PCM,CS") -> union of those groups.
    codes = [g.strip().upper() for g in (group_code or "").split(",") if g.strip()]
    out = []
    for cat in CATEGORIES:
        courses = []
        for idx, c in enumerate(cat["courses"]):
            matches = any(course_matches_group(g, c["bg"]) for g in codes) if codes else True
            if group_code and not matches:
                continue
            courses.append({
                "id": f"{cat['code']}-{idx}",
                "name": c["name"],
                "bg": c["bg"],
                "route": c["route"],
                "groups": course_groups(c["bg"]),
            })
        if group_code and not courses:
            continue
        out.append({
            "code": cat["code"],
            "icon": cat["icon"],
            "title_en": cat["title_en"],
            "title_ta": cat["title_ta"],
            "desc_en": cat["desc_en"],
            "desc_ta": cat["desc_ta"],
            "course_count": len(courses),
            "courses": courses,
        })
    return out


def total_course_count() -> int:
    return sum(len(c["courses"]) for c in CATEGORIES)
