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
    "role": "Self-taught AI, programming and robotics learner \u00b7 Founder, Ethiopian Scholars Initiative \u00b7 Oromia, Ethiopia",
    "tagline": "Self-started learner: I build, I experiment, and I help rural students learn.",
    "description": (
        "Yasin Woticha Nure, a self-started learner of AI, programming and robotics from Oromia, Ethiopia, and founder "
        "of the Ethiopian Scholars Initiative for students in rural areas and small towns."
    ),
}

NAV = [
    ("Home", "/"),
    ("Story", "/story/"),
    ("Projects", "/projects/"),
    ("Lab", "/lab/"),
    ("Experience", "/experience/"),
    ("Awards", "/awards/"),
    ("Contact", "/contact/"),
]

# The four picture tiles on the first screen: title, small text, picture, page.
GLANCE = [
    ("Builds software", "Python, Java and the web", "work/meditrack-tile.jpg", "/projects/java-applications/"),
    ("Builds machines", "Models made from scratch", "models/helicopter-cover.webp", "/projects/mechanical-prototypes/"),
    ("Founded an initiative", "150+ rural students", "work/esi-home-tile.jpg", "/projects/scholars-initiative/"),
    ("Teaches", "Mathematics, aptitude and coding", "work/esi-code-tile.jpg", "/experience/"),
]

ABOUT = (
    "I'm Yasin Woticha Nure, from Oromia, Ethiopia. I finished high school at Dodola Ifa Boru Special "
    "Boarding School in 2025. My passion is self-started learning. I teach myself "
    "AI and programming languages, and I practise mechatronics and robotics by building with simple recycled "
    "materials, on my own and in teams. Alongside that I am volunteering as a "
    "tutor and with the Red Cross, helping my family on our farm, and running the Ethiopian Scholars "
    "Initiative for students in rural areas and small towns who have few learning materials."
)

QUICK = [
    ("From", "Oromia, Ethiopia"),
    ("I build", "Python, Java and web software, simulations and physical prototypes"),
    ("I teach", "Mathematics, STEM subjects and digital literacy"),
    ("How I learn", "I start on my own: self-study, hands-on building and team work"),
    ("Next", "Robotics, alongside software and AI"),
]

SKILLS = [
    ("Programming", ["Python", "Java", "JavaScript", "PHP", "HTML5 / CSS3", "SQL (MySQL)"]),
    ("AI and computing", ["Prompt engineering", "Algorithm design", "AI fundamentals",
                          "Object-oriented programming", "Data structures", "State machines"]),
    ("Mechatronics and robotics", ["Building with recycled materials", "Motorized models"]),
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
    {"kind": "photo", "image": "cover-school.svg", "alt": "2021 to 2025, average 95.48 percent",
     "title": "2021: Dodola Ifa Boru boarding school",
     "text": "Four years on a full-ride merit scholarship, finishing with a 95.48% average."},
    {"kind": "poster", "image": "models/aircraft.webp", "back": "work/aircraft-wide.jpg", "alt": "My model aircraft made from recycled materials, with the Ethiopian flag on its tail",
     "title": "Recycled materials that flew",
     "text": "A motorized model aircraft, a live flight demonstration and a 30,000 ETB grant."},
    {"kind": "photo", "image": "work/maglev.jpg", "alt": "My magnetic levitation simulation",
     "title": "Self-started: AI, code and robotics",
     "text": "I teach myself AI and programming, and practise mechatronics and robotics with simple recycled materials."},
    {"kind": "photo", "image": "work/esi-home.jpg", "alt": "The Ethiopian Scholars Initiative learning site, showing Grades 7 to 12",
     "title": "Helping the next students in",
     "text": "Mathematics and logic drills for boarding school entrance exams."},
    {"kind": "portrait", "image": "portrait", "alt": "Yasin Woticha Nure",
     "title": "Next: software, AI and robotics",
     "text": "To build useful tools for places with few resources."},
]

# "From a problem to a project": problem, result, picture, page.
PATH = [
    ("Rural students are short of learning materials", "Ethiopian Scholars Initiative", "work/esi-home.jpg",
     "/projects/scholars-initiative/"),
    ("Boarding school entrance exams are hard to prepare for", "Mathematics and aptitude mentoring",
     "work/esi-code.jpg", "/experience/"),
    ("An idea for a machine, and recycled materials to hand", "Model aircraft prototype",
     "work/aircraft-wide.jpg", "/projects/recycled-aircraft/"),
    ("Equations are easier to understand when they move", "Engineering Lab",
     "work/maglev.jpg", "/lab/"),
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
     "category": "Community", "featured": True, "cover": "work/esi-home.jpg",
     "cover_alt": "The Ethiopian Scholars Initiative learning site, showing Grades 7 to 12",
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
     "category": "Engineering", "featured": True, "cover": "work/aircraft-wide.jpg",
     "cover_alt": "My model aircraft made from recycled materials, with the Ethiopian flag on its tail",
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
    {"slug": "simulations", "title": "Engineering Lab", "group": "simulation",
     "category": "Simulation", "featured": True, "cover": "work/maglev.jpg",
     "cover_alt": "My magnetic levitation simulation",
     "summary": "Interactive browser models of levitation, wind power, earthquakes and an assisted wheelbarrow.",
     "why": "Turning equations into something you can run and change, especially where there is no physical laboratory.",
     "how": ["Tune a maglev controller, push it or switch it off",
             "Estimate a highland wind turbine's energy month by month",
             "Locate an earthquake from three records"],
     "tags": ["Python", "JavaScript", "Control", "Numerical methods"],
     "body": """
<p><a class="button accent" href="/lab/">Open the Engineering Lab</a></p>
<h2>Why it exists</h2>
<p>Many students meet levitation, wind power or earthquakes only as formulas on a page. Each model in the Lab states its purpose, shows its equations and says what it leaves out.</p>
<h2>In the Lab</h2>
<ul>
<li><a href="/lab/maglev/">Magnetic levitation</a>: why a magnet needs feedback control to hold a steady gap.</li>
<li><a href="/lab/wind-turbine/">Wind micro-turbine</a>: how much electricity a highland site can really give.</li>
<li><a href="/lab/seismograph/">Find the earthquake</a>: how seismologists locate a source.</li>
<li><a href="/lab/wheelbarrow/">Assisted wheelbarrow</a>: drive force, battery, tipping and unloading.</li>
</ul>
<h2>Other models</h2>
<ul>
<li><strong>Seismic activity:</strong> a Python model of how waves travel and how the shock spreads.</li>
<li><strong>Differential equations:</strong> a fourth-order Runge-Kutta solver.</li>
<li>A model of solar Stirling engine thermal efficiency.</li>
<li>A model of irrigation using seasonal river flow.</li>
</ul>
"""},
    {"slug": "electric-wheelbarrow", "title": "Assisted wheelbarrow", "group": "engineering",
     "category": "Engineering design", "cover": "work/wheelbarrow.jpg",
     "cover_alt": "Side view of a two-wheel barrow with its centre of gravity marked",
     "summary": "A team design study of a two-wheel barrow with motor drive and a hand-cranked tipping tray.",
     "why": "To let one person move a heavy load up a slope with a light push, turn in a tight space and unload without lifting.",
     "how": ["My part: mass centre, inertia, drive torque and power, lifting torque and stability",
             "Team simulation checked against hand calculations, within 0.39%",
             "A browser model of the report's equations"],
     "tags": ["Mechanical design", "Dynamics", "Stability"],
     "facts": [("Design load", "100 kg"), ("Design slope", "10%"), ("Drive", "2 × 250 W")],
     "body": """
<p><a class="button accent" href="/lab/wheelbarrow/">Try the wheelbarrow model</a></p>
<h2>The design problem</h2>
<p>A loaded barrow on a slope is hard to push and easy to tip. The design gives each of two wheels a motor and tips the tray with a hand crank and screw.</p>
<h2>What the model checks</h2>
<p>With 100 kg on a 10% slope, an ordinary barrow needs a calculated push of 164 N. With the motors doing the work, the operator only guides it, assumed to take 20 N. The model also checks motor torque, battery trips and whether the barrow stays upright.</p>
<h2>My part</h2>
<p>The kinetics of rigid bodies: mass centre and moments of inertia, torque and power of the drive, lifting torque and stability. My teammates did the rest of the analysis and the simulation.</p>
<h2>Limits</h2>
<p>This is a calculated design. It has not been built or tested. It was a team design study.</p>
"""},
    {"slug": "web-applications", "title": "Database-driven web applications", "group": "software",
     "category": "Software", "featured": True, "cover": "cover-web.svg",
     "cover_alt": "Diagram of a browser, a PHP server and a MySQL database",
     "summary": "Web platforms with responsive front ends and PHP and MySQL behind them.",
     "why": "Building the whole path, from the page a person sees to the data kept behind it.",
     "how": ["HTML, CSS and JavaScript front ends", "PHP server logic", "MySQL storage"],
     "tags": ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
     "body": """
<h2>What I built</h2>
<p>Responsive web interfaces in HTML5, CSS3 and JavaScript, connected to server-side logic in PHP and a relational MySQL database.</p>
"""},
    {"slug": "java-applications", "title": "MediTrack and Java applications", "group": "software",
     "category": "Software", "featured": True, "cover": "work/meditrack.jpg",
     "cover_alt": "A locked record card with a medical cross",
     "summary": "MediTrack, a team-built hospital records app where I wrote the record classes, and a 20-file Java application.",
     "why": "Patient records have to be quick to find and open only to the right people.",
     "how": ["MedicalRecord and MedicalRecordManager classes", "Record creation, retrieval and checks",
             "A 20-file, multi-module codebase"],
     "tags": ["Java", "Object-oriented programming", "Teamwork"],
     "body": """
<p><a class="button accent" href="/lab/meditrack/">Watch MediTrack work</a></p>
<h2>MediTrack: hospital records</h2>
<p><strong>Purpose:</strong> keep patient records easy to find, and only open to staff.</p>
<p>A team project. I wrote <code>MedicalRecord.java</code> and <code>MedicalRecordManager.java</code>, which create and retrieve records and check that they are valid.</p>
<p>The team's web version asks staff to sign in, with an optional one-time code. It is a prototype and is not for real patient data.</p>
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
<figure><img src="/assets/img/models/aircraft.webp" alt="My model aircraft made from recycled materials, with the Ethiopian flag on its tail" loading="lazy"><figcaption>A model aircraft built from scratch</figcaption></figure>
</div>
"""},
]

# Engineering Lab pages. The page text is in _source/lab/<file>.html, the code in assets/js/lab/.
# (file, address, title, category, opening line, script or None)
LAB = [
    ("index", "/lab/", "Engineering Lab", "",
     "Working demonstrations of engineering and software problems. Watch each one present itself, then try it.", None),
    ("maglev", "/lab/maglev/", "Magnetic levitation", "Control systems",
     "An electromagnet pulls harder the closer it gets. Keeping a steady gap is a control problem.", "maglev"),
    ("wind-turbine", "/lab/wind-turbine/", "Wind micro-turbine", "Renewable energy",
     "Thin highland air and gentle winds. How much electricity is really there?", "wind"),
    ("seismograph", "/lab/seismograph/", "Find the earthquake", "Earth science",
     "Two waves leave together and arrive apart. The gap between them tells you how far away the earthquake was.", "seismo"),
    ("wheelbarrow", "/lab/wheelbarrow/", "Assisted wheelbarrow", "Mechanical design",
     "Two motor wheels and a hand-cranked tray: less push, and unloading without lifting.", "barrow"),
    ("meditrack", "/lab/meditrack/", "MediTrack", "Health software",
     "Sign in, find a record, add one. Watch it work, then try it.", "meditrack"),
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
    ("Next", "University", "Studying software, AI and robotics.", True),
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
    ("models/aircraft.webp", "My model aircraft made from recycled materials, with the Ethiopian flag on its tail",
     "A model aircraft built from scratch", "50% 50%"),
]

STORY = [
    ("Dodola", "cover-school.svg", "2021 to 2025, average 95.48 percent", [
        "In 2021 I entered Dodola Ifa Boru Special Boarding School on a full-ride merit scholarship.",
        "I looked after the computer lab as a student volunteer, and stayed in the top two of my class from Grade 9 to Grade 12. I graduated in 2025 with a four-year average of 95.48%.",
    ]),
    ("Making things", MODEL_PHOTOS, "", [
        "Nobody had to push me to start. I practise mechatronics and robotics with simple recycled materials: I like to build the thing and see whether it works. I have made models of magnetic levitation, a hydraulic excavator, a helicopter and a wind turbine.",
        "My motorized aircraft made from repurposed materials earned a 30,000 ETB grant from the Regional President after it was demonstrated in flight.",
    ]),
    ("Other students", "work/esi-home.jpg", "The Ethiopian Scholars Initiative learning site, showing Grades 7 to 12", [
        "I prepared younger students for boarding school entrance exams, and organized books and materials for students who could not afford them.",
        "From 2023 I taught on my own in my town and the surrounding areas. In July 2025, after finishing high school, I formed a team of volunteer students and founded the Ethiopian Scholars Initiative, because students in rural areas and small towns too often have no learning materials and nobody to ask. The idea has grown to reach four zones of Oromia.",
    ]),
    ("Since school", "work/esi-code.jpg", "Programming lessons on the Initiative's learning site", [
        "Since finishing school I have kept teaching myself: AI, programming languages such as Python and Java, web technologies, algorithms and simulation. Alongside it I tutor as a volunteer, serve with the Red Cross, run the Initiative and help my family on our farm. I also keep practising mechatronics and robotics with recycled materials. I learn this way, by myself and with others, because I want to.",
    ]),
    ("What's next", "", "", [
        "I want to study software, artificial intelligence and robotics, and bring that back to build useful tools for places with few resources.",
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
