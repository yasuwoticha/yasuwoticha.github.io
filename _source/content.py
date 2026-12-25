# -*- coding: utf-8 -*-
"""Everything the website says. Edit this file, then run:  python _source/build.py"""

SITE = {
    "name": "Yasin Woticha Nure",
    "short": "Yasin Nure",
    "monogram": "YN",
    "url": "https://yasuwoticha.github.io",  # set to the public address, e.g. "https://your-name.github.io"
    "base": "",  # leave empty for name.github.io; use "/folder" for a project site
    "location": "Oromia, Ethiopia",
    "email": "yasin.w.nure@gmail.com",
    "telegram": "Yaasssee",  # the username without @; a Telegram link appears when filled in
    "github": "",
    "portrait": "yasin.webp",  # a square picture in assets/img/
    "role": "AI and software learner \u00b7 Founder, Ethiopian Scholars Initiative \u00b7 Oromia, Ethiopia",
    "tagline": "Learning to build, and helping rural students learn.",
    "description": (
        "Yasin Woticha Nure, a self-taught software and AI learner from Oromia, Ethiopia, and founder "
        "of the Ethiopian Scholars Initiative for students in rural areas and small towns."
    ),
}

NAV = [
    ("Home", "/"),
    ("Story", "/story/"),
    ("Projects", "/projects/"),
    ("Experience", "/experience/"),
    ("Awards", "/awards/"),
    ("Contact", "/contact/"),
]

# The four picture tiles on the first screen: title, small text, picture, page.
GLANCE = [
    ("Builds software", "Python, Java and the web", "photo/code.webp", "/projects/java-applications/"),
    ("Builds machines", "Models made from scratch", "models/helicopter-cover.webp", "/projects/mechanical-prototypes/"),
    ("Founded an initiative", "150+ rural students", "photo/phone.webp", "/projects/scholars-initiative/"),
    ("Teaches", "Mathematics and aptitude", "photo/chalk.webp", "/experience/"),
]

ABOUT = (
    "I'm Yasin Woticha Nure, from Oromia, Ethiopia. I finished high school at Dodola Ifa Boru Special "
    "Boarding School in 2025. Since then I have been teaching myself computer science and AI, volunteering as a "
    "tutor and with the Red Cross, helping my family on our farm, and running the Ethiopian Scholars "
    "Initiative for students in rural areas and small towns who have few learning materials."
)

QUICK = [
    ("From", "Oromia, Ethiopia"),
    ("I build", "Python, Java and web software, simulations and physical prototypes"),
    ("I teach", "Mathematics, STEM subjects and digital literacy"),
    ("Next", "University study in software and AI"),
]

SKILLS = [
    ("Programming", ["Python", "Java", "JavaScript", "PHP", "HTML5 / CSS3", "SQL (MySQL)"]),
    ("AI and computing", ["Prompt engineering", "Algorithm design", "AI fundamentals",
                          "Object-oriented programming", "Data structures", "State machines"]),
    ("Engineering", ["Aerodynamic prototyping", "Hydraulics and magnetics", "Computational modelling"]),
    ("Working with people", ["Mentoring", "Remote facilitation", "Kaizen", "Human-centred design"]),
]

LANGUAGES = [
    ("Afaan Oromo", "Native"),
    ("Amharic", "Native"),
    ("English", "C1"),
    ("Arabic", "B1"),
    ("French", "A2 understanding, A1 speaking and writing"),
]

# Full-screen story on the home page. kind: signal, photo, poster, portrait
SCENES = [
    {"kind": "signal", "image": "hero-1920.webp", "alt": "A web of connected lines",
     "title": "A network for students far from the city",
     "text": "The Ethiopian Scholars Initiative connects mentors with rural students across four zones of Oromia."},
    {"kind": "photo", "image": "photo/desk.webp", "alt": "A study desk at night with a laptop and books",
     "title": "2021: Dodola Ifa Boru boarding school",
     "text": "Four years on a full-ride merit scholarship, finishing with a 95.48% average."},
    {"kind": "poster", "image": "cover-aircraft.svg", "alt": "Line drawing of a small aircraft",
     "title": "Recycled materials that flew",
     "text": "A motorized model aircraft, a live flight demonstration and a 30,000 ETB grant."},
    {"kind": "photo", "image": "photo/laptop.webp", "alt": "Program code on a laptop screen",
     "title": "Teaching myself to build software",
     "text": "Python, Java, JavaScript, PHP and MySQL."},
    {"kind": "photo", "image": "photo/chalk.webp", "alt": "A hand writing mathematics on a chalkboard",
     "title": "Helping the next students in",
     "text": "Mathematics and logic drills for boarding school entrance exams."},
    {"kind": "portrait", "image": "portrait", "alt": "Yasin Woticha Nure",
     "title": "Next: software and AI at university",
     "text": "To build useful tools for places with few resources."},
]

# "From a problem to a project": problem, result, picture, page.
PATH = [
    ("Rural students are short of learning materials", "Ethiopian Scholars Initiative", "photo/phone.webp",
     "/projects/scholars-initiative/"),
    ("Boarding school entrance exams are hard to prepare for", "Mathematics and aptitude mentoring",
     "photo/chalk.webp", "/experience/"),
    ("An idea for a machine, and recycled materials to hand", "Model aircraft prototype",
     "cover-aircraft.svg", "/projects/recycled-aircraft/"),
    ("Equations are easier to understand when they move", "Computer simulations",
     "cover-simulations.svg", "/projects/simulations/"),
]

EXPERIENCE = [
    {"tab": "Scholars Initiative", "role": "Founder and General Coordinator",
     "place": "Ethiopian Scholars Initiative, Oromia", "period": "July 2025 to present",
     "url": "/projects/scholars-initiative/",
     "points": [
         "Founded a virtual network connecting volunteer mentors with 150+ rural students.",
         "90% of them succeeded in their exams with the team's support.",
         "Works across the West Arsi, East Arsi, Bale and East Shewa zones of Oromia.",
         "Structured and delivered live Zoom sessions on STEM subjects, digital literacy and academic advising.",
         "Organized a student assembly in Nagele Metema in November 2026 to launch peer tutoring for Grades 5 to 10.",
     ]},
    {"tab": "Independent tutoring", "role": "Volunteer tutor, working independently",
     "place": "Dodola and surrounding areas", "period": "2023 to July 2025",
     "points": [
         "Tutored students on my own for the Grade 8 ministry examination and the boarding school entrance examination.",
         "Designed problem-solving drills in mathematics and spatial logic.",
         "Taught Grade 9 students during the summer while I was at boarding school.",
     ]},
    {"tab": "Charity and Red Cross", "role": "Founder and Community Lead",
     "place": "School Charity Club and Ethiopian Red Cross", "period": "2022 to present",
     "points": [
         "Organized a fundraising drive that supplied books and learning materials to 150+ students.",
         "Served more than a year with the Ethiopian Red Cross in community health and youth emergency support.",
     ]},
    {"tab": "Lab technician", "role": "Student Lab Technician (volunteer)",
     "place": "Dodola Ifa Boru Special Boarding School", "period": "During secondary school",
     "points": [
         "Looked after 50+ computer terminals.",
         "Diagnosed hardware and firmware faults and brought five broken desktop PCs back to work.",
     ]},
    {"tab": "Family farm", "role": "Family responsibility",
     "place": "Our family farm, Oromia", "period": "2025 to present",
     "points": [
         "Help my family with the work on our farm, alongside study and volunteering.",
     ]},
]

# group: software, engineering, simulation, community
PROJECTS = [
    {"slug": "scholars-initiative", "title": "Ethiopian Scholars Initiative", "group": "community",
     "category": "Community", "featured": True, "cover": "photo/phone.webp",
     "cover_alt": "A person using a smartphone",
     "summary": "A virtual network of mentors for students in rural areas and small towns.",
     "why": "Many students outside the cities have little access to learning materials or someone to ask. I started this to change that.",
     "how": ["Live Zoom sessions on STEM, digital literacy and academic advising",
             "150+ students across four zones of Oromia", "90% of them succeeded in their exams"],
     "tags": ["Founder", "Zoom", "STEM", "Mentoring"],
     "facts": [("Students", "150+"), ("Zones", "4"), ("Succeeded", "90%"), ("Since", "July 2025")],
     "body": """
<h2>Why I started it</h2>
<p>Students in rural areas and small towns in Ethiopia often lack learning materials and guidance that students elsewhere take for granted. The Ethiopian Scholars Initiative connects them with strong academic mentors online.</p>
<p>It began in 2023, when I was tutoring students on my own for the ministry and boarding school entrance examinations. In July 2025 I formed a team and founded the Initiative, and the idea grew from there.</p>
<h2>What happens</h2>
<p>Mentors run live, interactive sessions on STEM subjects and digital literacy, and advise students about their studies. The network reaches students in the West Arsi, East Arsi, Bale and East Shewa zones of Oromia.</p>
<h2>What comes next</h2>
<p>In November 2026 a student assembly in Nagele Metema launched peer tutoring for Grades 5 to 10, so that students can also learn from one another between sessions.</p>
<p><a class="button" href="/learn/">Open the free learning platform</a></p>
"""},
    {"slug": "recycled-aircraft", "title": "Recycled-material model aircraft", "group": "engineering",
     "category": "Engineering", "featured": True, "cover": "cover-aircraft.svg",
     "cover_alt": "Line drawing of a small aircraft",
     "summary": "A motorized model aircraft designed and assembled from repurposed materials.",
     "why": "A working aircraft made from what was available, shown in live flight.",
     "how": ["Led the design and assembly", "Built from repurposed materials", "Demonstrated in flight"],
     "tags": ["Aerodynamics", "Prototyping", "Innovation"],
     "facts": [("Grant", "30,000 ETB"), ("Built from", "Reused parts")],
     "body": """
<h2>The idea</h2>
<p>I led the design and assembly of a motorized model aircraft made from repurposed materials.</p>
<h2>The demonstration</h2>
<p>The aircraft was shown at the Oromia Regional Science and Technology Innovation Festival. After a live flight demonstration, Regional President Obbo Shimelis Abdisa awarded a 30,000 ETB grant.</p>
"""},
    {"slug": "simulations", "title": "Computer simulations", "group": "simulation",
     "category": "Simulation", "featured": True, "cover": "cover-simulations.svg",
     "cover_alt": "Waveforms on a dark grid",
     "summary": "Python and browser models of waves, levitation, energy and water.",
     "why": "Turning equations into something you can run and change.",
     "how": ["Seismic wave propagation in Python", "Magnetic levitation in the browser",
             "A fourth-order Runge-Kutta equation solver"],
     "tags": ["Python", "JavaScript", "Numerical methods"],
     "body": """
<h2>Waves and motion</h2>
<ul>
<li><strong>Seismic activity:</strong> a Python model of how waves travel and how the shock spreads.</li>
<li><strong>Magnetic levitation:</strong> an interactive simulation that runs in a web browser.</li>
<li><strong>Differential equations:</strong> a fourth-order Runge-Kutta solver.</li>
</ul>
<h2>Energy and water</h2>
<ul>
<li>A scenario model of wind turbine output.</li>
<li>A model of solar Stirling engine thermal efficiency.</li>
<li>A model of irrigation using seasonal river flow.</li>
</ul>
"""},
    {"slug": "web-applications", "title": "Database-driven web applications", "group": "software",
     "category": "Software", "featured": True, "cover": "photo/laptop.webp",
     "cover_alt": "Program code on a laptop screen",
     "summary": "Web platforms with responsive front ends and PHP and MySQL behind them.",
     "why": "Building the whole path, from the page a person sees to the data kept behind it.",
     "how": ["HTML, CSS and JavaScript front ends", "PHP server logic", "MySQL storage"],
     "tags": ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
     "body": """
<h2>What I built</h2>
<p>Responsive web interfaces in HTML5, CSS3 and JavaScript, connected to server-side logic in PHP and a relational MySQL database.</p>
"""},
    {"slug": "java-applications", "title": "Java applications", "group": "software",
     "category": "Software", "cover": "photo/code.webp", "cover_alt": "Program code on a computer screen",
     "summary": "MediTrack hospital records, built with a team, and a 20-file Java application.",
     "why": "Learning to write code that fits cleanly with code other people wrote.",
     "how": ["MedicalRecord and MedicalRecordManager classes", "Record creation, retrieval and checks",
             "A 20-file, multi-module codebase"],
     "tags": ["Java", "Object-oriented programming", "Teamwork"],
     "body": """
<h2>MediTrack: hospital records</h2>
<p>A team project. I wrote <code>MedicalRecord.java</code> and <code>MedicalRecordManager.java</code>, which create and retrieve records and check that they are valid.</p>
<h2>A multi-class application</h2>
<p>I structured and packaged a Java codebase of 20 files using encapsulation, class hierarchies and separate modules.</p>
"""},
    {"slug": "blackjack-engine", "title": "Blackjack engine", "group": "software",
     "category": "Software", "cover": "cover-blackjack.svg", "cover_alt": "Two playing cards",
     "summary": "A command-line card game in Python with a dealer that follows a strategy.",
     "why": "A small game that is really an exercise in program state and decisions.",
     "how": ["Shuffled deck and automatic scoring", "Hit or stand loop and dealer strategy",
             "Aces count as 1 or 11 as needed"],
     "tags": ["Python", "Logic", "State machines"],
     "body": """
<h2>How it works</h2>
<p>The game keeps track of its state from the deal to the result. It shuffles the cards, keeps score, switches the value of an Ace when needed, lets the player hit or stand, runs the dealer's decisions and checks unexpected input.</p>
"""},
    {"slug": "mechanical-prototypes", "title": "Mechanical engineering models", "group": "engineering",
     "category": "Engineering", "cover": "models/helicopter-cover.webp", "cover_alt": "A blue model helicopter on a workbench",
     "summary": "Working models of levitation, hydraulics, thrust and wind energy.",
     "why": "Building a principle by hand is the fastest way to find out whether you understand it.",
     "how": ["Magnetic levitation", "Hydraulic excavator arm", "Helicopter thrust", "Wind turbine"],
     "tags": ["Magnetics", "Hydraulics", "Energy"],
     "body": """
<h2>The models</h2>
<ul>
<li><strong>Maglev:</strong> magnetic levitation.</li>
<li><strong>Excavator:</strong> hydraulic linkages.</li>
<li><strong>Helicopter:</strong> kinetic thrust.</li>
<li><strong>Wind turbine:</strong> turning movement into energy.</li>
</ul>
<h2>Creativity from scratch</h2>
<div class="story-shots">
<figure><img src="/assets/img/models/helicopter.webp" alt="A blue model helicopter on a workbench" loading="lazy"><figcaption>A helicopter built from scratch</figcaption></figure>
<figure><img src="/assets/img/models/aircraft.webp" alt="A small silver model aircraft with wheels on a table" loading="lazy"><figcaption>A model aircraft built from scratch</figcaption></figure>
</div>
"""},
]

# mark is the big word or number.
RECOGNITION = [
    ("Awards", [
        ("30,000", "Regional innovation grant (ETB)",
         "For a recycled-material model aircraft, from Regional President Obbo Shimelis Abdisa after a live flight demonstration.", ""),
        ("Gold", "Gold Medal for Academic Excellence", "Dodola Ifa Boru Special Boarding School.", "2025"),
        ("Stars", "Ibnu Khaldun Stars Award", "Highest overall academic distinction.", "2025"),
        ("Merit", "Nurul-Ummah Excellence Award", "For academic excellence.", "2025"),
        ("4 yr", "Full-ride boarding scholarship", "A four-year merit award for secondary school.", "2021 to 2025"),
    ]),
    ("Examinations and study", [
        ("95.48", "High school average", "Four-year average, Grades 9 to 12. Top two in class.", "2025"),
        ("565.72", "Ethiopian school leaving examination, out of 600",
         "Mathematics 98.33, Chemistry 97.5, Physics 93.22, Biology 93, English 92, Scholastic Aptitude 91.67.", "2025"),
    ]),
]

CERTIFICATES = [
    ("Prompt Engineering", "Dubai Future Foundation"),
    ("Artificial intelligence training", "Ethiopian AI programmes and national initiatives"),
    ("Kaizen strategy", "Process improvement"),
    ("Human-centred design", "Training at Oromia State University"),
    ("Web development: HTML, CSS, JavaScript, PHP and MySQL", "Dodola Ifa Boru Special Boarding School"),
    ("Red Cross service", "Volunteer leadership and emergency preparedness"),
]

TIMELINE = [
    ("2021", "Ifa Boru", "Entering boarding school in Dodola on a full-ride merit scholarship.", False),
    ("2022", "Community service", "Starting the school Charity Club and serving with the Red Cross.", False),
    ("2023", "Teaching on my own", "Preparing students for Grade 8 and boarding entrance exams in my town and nearby areas.", False),
    ("2025", "Graduation", "A 95.48% four-year average and 565.72 out of 600 in the school leaving examination.", False),
    ("July 2025", "The Initiative", "Founding the Ethiopian Scholars Initiative with a team of volunteer students.", False),
    ("2025 to now", "Self-study and service", "Computer science and AI, volunteer tutoring, Red Cross service and helping on the family farm.", False),
    ("Next", "University", "Studying software and AI.", True),
]

QUESTIONS = [
    ("How can a student with few books and a weak connection keep learning?",
     "The Ethiopian Scholars Initiative", "/projects/scholars-initiative/"),
    ("What makes software something an ordinary person can understand and trust?",
     "Working on shared records in Java", "/projects/java-applications/"),
    ("What can you build from the materials already around you?",
     "The recycled-material aircraft", "/projects/recycled-aircraft/"),
]

# Photos of models Yasin built. Each one: file, description, caption, which part to keep when cropped.
MODEL_PHOTOS = [
    ("models/helicopter.webp", "A blue model helicopter on a workbench", "A helicopter built from scratch", "50% 50%"),
    ("models/aircraft.webp", "A small silver model aircraft with wheels on a table",
     "A model aircraft built from scratch", "50% 50%"),
]

STORY = [
    ("Dodola", "photo/desk.webp", "A study desk at night", [
        "In 2021 I entered Dodola Ifa Boru Special Boarding School on a full-ride merit scholarship.",
        "I looked after the computer lab as a student volunteer, and stayed in the top two of my class from Grade 9 to Grade 12. I graduated in 2025 with a four-year average of 95.48%.",
    ]),
    ("Making things", MODEL_PHOTOS, "", [
        "I like to build the thing and see whether it works. I have made models of magnetic levitation, a hydraulic excavator, a helicopter and a wind turbine.",
        "My motorized aircraft made from repurposed materials earned a 30,000 ETB grant from the Regional President after it was demonstrated in flight.",
    ]),
    ("Other students", "photo/chalk.webp", "A hand writing on a chalkboard", [
        "I prepared younger students for boarding school entrance exams, and organized books and materials for students who could not afford them.",
        "From 2023 I taught on my own in my town and the surrounding areas. In July 2025, after finishing high school, I formed a team of volunteer students and founded the Ethiopian Scholars Initiative, because students in rural areas and small towns too often have no learning materials and nobody to ask. The idea has grown to reach four zones of Oromia.",
    ]),
    ("Since school", "photo/laptop.webp", "Program code on a laptop screen", [
        "Since finishing school I have been teaching myself computer science and AI: Python, Java, web technologies, algorithms and simulation. Alongside it I tutor as a volunteer, serve with the Red Cross, run the Initiative and help my family on our farm.",
    ]),
    ("What's next", "", "", [
        "I want to study software and artificial intelligence at university, and bring that back to build useful tools for places with few resources.",
    ]),
]

BEYOND = [
    ("Red Cross", "Community health and youth emergency support."),
    ("Charity Club", "Books and learning materials for students who needed them."),
    ("Family farm", "Helping my family with the work on our farm."),
    ("Five languages", "Afaan Oromo, Amharic, English, Arabic and some French."),
]

WELCOME = [
    "Educational technology projects",
    "Volunteer mentors for rural students",
    "Software collaboration",
    "Mentorship and university opportunities",
]

# The free tutoring website, shown on the Contact page. The same group links are in learn/js/config.js.
TUTORING = {
    "title": "Free tutoring for Grades 7-12",
    "text": "Lessons and exam practice from the Ethiopian Scholars Initiative.",
    "page": "/learn/",
    "groups": [
        ("Study group on Telegram", "https://t.me/+32ymt0FXAVE4OWFk"),
        ("Programming group on Telegram", "https://t.me/wi4fPOHkHdUyNTA0"),
    ],
}
