/* What the guided tour says and does, in English and Afaan Oromo.
   Each step: id, say [English, Afaan Oromo], and what to do:
   go (open a page), at (point at something), click, type, select, optional (skip the words too if it is not there).
   To add a real Afaan Oromo voice: record a line, save it as learn/audio/om/<id>.mp3 and put the id in ESI.omAudio. */
ESI.omAudio = [];

ESI.tour = [
  { id: 'signin', name: ['Signing up and signing in', 'Galmaa\'uu fi seenuu'], steps: [
    { id: 'in1', go: '#/signin', say: ['Welcome. This is the Ethiopian Scholars Initiative: free classes for Grade 7 to 12. First, you need an account.', 'Baga nagaan dhuftan. Kun Ethiopian Scholars Initiative dha: barnoota bilisaa kutaa 7 hanga 12. Jalqaba herrega qabaachuu qabda.'] },
    { id: 'in2', at: '#view a[href="#/signup"]', click: true, say: ['New student? Press Sign up.', 'Barataa haaraa? "Herrega bani" tuqi.'] },
    { id: 'in3', at: 'input[name="username"]', type: '@name', say: ['Write a username. For this demonstration I use a made-up one.', 'Maqaa fayyadamaa barreessi. Agarsiisa kanaaf maqaa uumame fayyadama.'] },
    { id: 'in4', at: 'input[name="password"]', type: '@pass', say: ['Then choose a password of at least 6 characters. Keep it secret.', 'Sana booda jecha darbii mallattoo 6 ol ta\'e filadhu. Iccitiin eeggadhu.'] },
    { id: 'in5', at: '#showpw', click: true, say: ['Tick Show password to check what you wrote.', 'Waan barreessite ilaaluuf "Jecha darbii agarsiisi" tuqi.'] },
    { id: 'in6', at: '#authform button[type="submit"]', click: true, say: ['Press Sign up. Your account is saved on this phone or computer only.', '"Herrega bani" tuqi. Herregni kee bilbila yookaan kompiitara kana qofa irratti kuufama.'] },
    { id: 'in7', at: '#signout', click: true, say: ['When you finish, you can sign out here.', 'Yeroo xumurtu asirraa ba\'uu dandeessa.'] },
    { id: 'in8', at: 'input[name="username"]', type: '@name', say: ['Next time, sign in with the same username', 'Yeroo itti aanu maqaa fayyadamaa sanuma barreessi'] },
    { id: 'in9', at: 'input[name="password"]', type: '@pass', say: ['and the same password.', 'fi jecha darbii sanuma.'] },
    { id: 'in10', at: '#authform button[type="submit"]', click: true, say: ['Press Sign in. You are inside.', '"Seeni" tuqi. Amma keessa jirta.'] }
  ] },
  { id: 'lessons', name: ['Lessons and practice', 'Barnoota fi shaakala'], steps: [
    { id: 'le1', go: '#/', at: '.grades a[href="#/grade/12"]', click: true, say: ['This is the home page. Choose your grade. I choose Grade 12.', 'Kun fuula jalqabaati. Kutaa kee filadhu. Ani kutaa 12 nan filadha.'] },
    { id: 'le2', at: '.tabs', say: ['Grades 11 and 12 choose Natural Science or Social Science.', 'Kutaan 11 fi 12 Saayinsii Uumamaa yookaan Saayinsii Hawaasaa filatu.'] },
    { id: 'le3', at: 'a.card.subject[href="#/subject/12/maths"]', click: true, say: ['Each card is a subject, with the name of its teacher. I open Mathematics.', 'Kaardiin tokkoon tokkoon gosa barnootaa fi maqaa barsiisaa isaa agarsiisa. Herrega nan bana.'] },
    { id: 'le4', at: 'a[href="#/unit/12/maths/0"]', click: true, say: ['Every unit has a note and practice questions. Open the note first.', 'Boqonnaan hundi yaadannoo fi gaaffii shaakalaa qaba. Dursa yaadannoo bani.'] },
    { id: 'le5', at: '.sheet-link', optional: true, say: ['This button makes the note and its questions into a PDF you can keep.', 'Mallattoon kun yaadannoo fi gaaffii isaa PDF godhee akka kuuftu si gargaara.'] },
    { id: 'le6', at: '#view a[href="#/practice/12/maths/0"]', click: true, say: ['Read the note, then press Practise.', 'Yaadannoo dubbisi, sana booda "Shaakali" tuqi.'] },
    { id: 'le7', at: '#view .option', click: true, say: ['Choose an answer. You see at once if it is right, and why.', 'Deebii filadhu. Sirrii ta\'uu fi sababa isaa battaluma argita.'] },
    { id: 'le8', at: '[data-act="next"]', click: true, say: ['Press Next for the next question. At the end you get your score.', 'Gaaffii itti aanuuf "Itti aanu" tuqi. Dhuma irratti qabxii kee argita.'] }
  ] },
  { id: 'exams', name: ['Exams', 'Qormaata'], steps: [
    { id: 'ex1', go: '#/exams', at: '#view .exam-banner', say: ['The Exams page shows the date of the next Saturday exam. There is one every two weeks.', 'Fuulli qormaataa guyyaa qormaata Sanbataa itti aanu agarsiisa. Torban lama lamaan ni jira.'] },
    { id: 'ex0', go: '#/weekly', at: '#view a.card', say: ['Weekly practice and exams: one unit a week. Practice gives hints and explanations; the exam is timed.', 'Shaakala fi qormaata torbanii: torbanitti boqonnaa tokko. Shaakalli gorsa fi ibsa kenna; qormaatni sa\'aatii qaba.'] },
    { id: 'ex1b', go: '#/exams', at: '#view h1', say: ['Now back to the Exams page.', 'Amma gara fuula qormaataatti deebina.'] },
    { id: 'ex2', at: '#view a[href="#/mock"]', click: true, say: ['You can also practise a whole exam at any time. Press Mock exam.', 'Yeroo barbaaddetti qormaata guutuus shaakaluu dandeessa. "Qormaata shaakalaa" tuqi.'] },
    { id: 'ex3', go: '#/mock/12', at: 'a.card.subject[href="#/mock/12/maths"]', click: true, say: ['Choose a subject.', 'Gosa barnootaa filadhu.'] },
    { id: 'ex4', at: '[data-x="start"][data-v="study"]', click: true, say: ['Study mode shows the answer after each question. Timed exam has a clock, like the real one. I start study mode.', 'Haalli barachuu gaaffii hunda booda deebii agarsiisa. Qormaanni sa\'aatii akka isa dhugaa sa\'aatii qaba. Haala barachuu nan jalqaba.'] },
    { id: 'ex5', at: '#view [data-x="pick"]', click: true, say: ['Tap your answer.', 'Deebii kee tuqi.'] },
    { id: 'ex6', at: '[data-x="om"]', click: true, optional: true, say: ['In Grade 12 Mathematics and Physics you can ask for the reason in Afaan Oromo.', 'Herregaa fi Fiiziksii kutaa 12 irratti ibsa Afaan Oromootiin gaafachuu dandeessa.'] },
    { id: 'ex7', at: '[data-x="flag"]', say: ['Mark a hard question and come back to it later.', 'Gaaffii ulfaataa mallatteessi, booda itti deebi\'i.'] },
    { id: 'ex8', at: '.examnav button:last-child', click: true, say: ['Move to the next question.', 'Gaaffii itti aanutti darbi.'] },
    { id: 'ex9', at: '[data-x="submit"]', click: true, say: ['When you finish, press Submit exam,', 'Yeroo xumurtu "Qormaata galchi" tuqi,'] },
    { id: 'ex10', at: '[data-x="submit"]', click: true, say: ['and press it again to be sure. You see your score, your results by unit and every answer.', 'mirkaneessuuf irra deebi\'ii tuqi. Qabxii kee, bu\'aa boqonnaa fi deebii hunda argita.'] },
    { id: 'ex11', go: '#/check5/12', at: '[data-x="start"]', say: ['There is also a short test of 5 questions, one from each of five subjects.', 'Qormaanni gabaabaan gaaffii 5 qabus ni jira, gosa barnootaa shan irraa tokko tokko.'] }
  ] },
  { id: 'files', name: ['Files and past exam papers', 'Faayiloota fi waraqaa qormaataa'], steps: [
    { id: 'fi1', go: '#/papers', at: 'select[data-paper="grade"]', say: ['Past exam papers. Choose the grade,', 'Waraqaa qormaata darbe. Kutaa filadhu,'] },
    { id: 'fi2', at: 'select[data-paper="subject"]', select: 'maths', say: ['the subject and the year.', 'gosa barnootaa fi bara.'] },
    { id: 'fi3', at: '#view .btn.dl', say: ['Press Download to save the file on your phone or computer. No Telegram account is needed.', 'Faayilii bilbila yookaan kompiitara kee irratti kuusuuf "Buufadhu" tuqi. Telegraamiin hin barbaachisu.'] },
    { id: 'fi4', at: '#view .tg', optional: true, say: ['A few files are not on the site yet. They are marked Group members only.', 'Faayiloonni muraasni hanga ammaatti marsariitii irra hin jiran. "Miseensota garee qofaaf" jedhanii mallatteeffamaniiru.'] },
    { id: 'fi5', go: '#/library', at: '#view a.card.person', click: true, say: ['Files are also sorted by teacher. I open the first teacher.', 'Faayiloonni barsiisaadhaanis qoodamaniiru. Barsiisaa jalqabaa nan bana.'] },
    { id: 'fi6', at: '#view details.fold summary', click: true, say: ['Open a list of exam papers or notes,', 'Tarree waraqaa qormaataa yookaan yaadannoo bani,'] },
    { id: 'fi7', at: '#view details[open] .btn.dl', optional: true, say: ['and download what you need.', 'kan barbaaddu buufadhu.'] }
  ] },
  { id: 'live', name: ['Live class and coding', 'Barnoota kallattii fi koodii'], steps: [
    { id: 'li1', go: '#/live', at: '#view h1', say: ['Live class: when a teacher plans a Zoom lesson, the join button appears on this page.', 'Barnoota kallattii: yeroo barsiisaan barnoota Zoom qopheessu, mallattoon ittiin seenan fuula kana irratti mul\'ata.'] },
    { id: 'li2', go: '#/code', at: 'a.card.subject[href="#/code/html"]', click: true, say: ['Coding for Grades 11 and 12: HTML, CSS, JavaScript, Python, Java and PHP. I open HTML.', 'Koodiin kutaa 11 fi 12: HTML, CSS, JavaScript, Python, Java fi PHP. HTML nan bana.'] },
    { id: 'li3', at: '#view a[href="#/try/html"]', click: true, say: ['Read the lesson, then try the code yourself.', 'Barnoota dubbisi, sana booda koodii ofii keetii yaali.'] },
    { id: 'li4', at: '[data-act="run"]', click: true, say: ['Press Run and the result appears below. You can change the code and run it again.', '"Hojjechiisi" tuqi, bu\'aan gaditti mul\'ata. Koodii jijjiirtee irra deebitee hojjechiisuu dandeessa.'] }
  ] },
  { id: 'people', name: ['Teachers, registration and attendance', 'Barsiisota, galmee fi hirmaannaa'], steps: [
    { id: 'pe1', go: '#/tutors', at: '#view .chips', say: ['Our tutors are volunteers. Filter them by subject and ask for a session.', 'Barsiisonni keenya tola ooltota. Gosa barnootaan calalii barnoota gaafadhu.'] },
    { id: 'pe2', go: '#/team', at: '#view .card.person', say: ['The Teachers page shows who teaches what, and in which grades.', 'Fuulli barsiisotaa eenyu maal, kutaa meeqa akka barsiisu agarsiisa.'] },
    { id: 'pe3', go: '#/register', at: '#view .card .btn', say: ['Register: students and new volunteer teachers each have their own form.', 'Galmee: barattoonni fi barsiisonni tola ooltota haaraan unka mataa isaanii qabu.'] },
    { id: 'pe4', go: '#/attendance', at: '#view .card .btn', say: ['Attendance is filled in after each class.', 'Hirmaannaan barnoota hunda booda guutama.'] },
    { id: 'pe5', go: '#/about', at: '#view h1', say: ['About us tells the story of the Initiative.', '"Waa\'ee keenya" seenaa Initiative himata.'] }
  ] },
  { id: 'more', name: ['Progress, programme, language and help', 'Adeemsa, sagantaa, afaan fi gargaarsa'], steps: [
    { id: 'mo1', go: '#/progress', at: '#view .card', say: ['My progress keeps your points, days in a row, weak topics and a study timer.', '"Adeemsa koo" qabxii, guyyoota walitti aanan, mata duree irra deebi\'uu qabdu fi sa\'aatii qo\'annoo qaba.'] },
    { id: 'mo2', go: '#/programme', at: '#view .tabs', say: ['The study programme shows what to study each day and each week of the year.', 'Sagantaan qo\'annoo guyyaa fi torban hundatti maal akka qo\'attu agarsiisa.'] },
    { id: 'mo3', go: '#/', at: '#lang', click: true, say: ['This button changes the language of the whole site.', 'Mallattoon kun afaan marsariitii guutuu jijjiira.'] },
    { id: 'mo4', at: '#lang', click: true, say: ['Press it again to change back.', 'Deebisuuf irra deebi\'ii tuqi.'] },
    { id: 'mo5', at: 'a[href="download/esi-learn.apk"]', optional: true, say: ['Android users can download the app. Lessons and mock exams then work without internet.', 'Fayyadamtoonni Android appii buufachuu danda\'u. Barnoonni fi qormaanni shaakalaa interneetii malee hojjetu.'] },
    { id: 'mo6', at: '.guide-help', say: ['Stuck? Press Help and tell the helper what is difficult for you.', 'Rakkatte? "Gargaarsa" tuqiitii waan sitti ulfaate itti himi.'] }
  ] }
];
