/* Islamic studies: its own section beside the school grades (grade key 100).
   Questions written for this site from the Akkaadaamii Afriikaa course books. A teacher should check them. */
(function () {
  var ESI = window.ESI;
  ESI.words.islamic = ['Islamic studies', 'Barnoota Islaamaa'];
  ESI.subjects.aqiidaa = ['Aqeedah', 'Aqiidaa', '#1f5c40', 'Aq'];

  ESI.unit(100, 'aqiidaa', 'Boqonnaa 1: Seensa waa\'ee Aqiidaa',
`- Aqiidaan sirriin bu'uura dalagaan gaariin ittiin qeebalamuuti.
- Ergamoonni hundi jalqaba gara Aqiidaa sirriitti waaman.
- Maddoonni Aqiidaa: Qur'aana, Sunnaa Sahiiha, Ijmaa'a fi kkf.`,
[['Dalagaan gaariin Rabbiin biratti akka qeebalamuuf maaltu jiraachuu qaba?', 'Aqiidaa sirrii', 'Qabeenya baay\'ee', 'Beekamtii namootaa', 'Umurii dheeraa', 'Barbaachisummaa Aqiidaa keessaa isa jalqabaa: bu\'uura qeebalamuu hojii gaariiti.'],
 ['Ergamoonni Rabbii jalqaba ummata isaanii gara maaliitti waaman?', 'Aqiidaa sirriitti', 'Daldala balʼisuutti', 'Mootummaa dhaabuutti', 'Manneen ijaaruutti', 'Aqiidaan sirriin bu\'uura waamicha ergamootaati.'],
 ['Akka barnoota kanaatti, Aqiidaan ilma namaaf maal caalaa barbaachisaadha?', 'Qilleensaa fi bishaan caalaa', 'Uffata caalaa qofa', 'Qabeenya caalaa qofa', 'Hirriba caalaa qofa', 'Aqiidaa malee gaaffilee gurguddaa jireenyaatiif deebii dhugaa argachuun hin danda\'amu.'],
 ['Gaaffilee gurguddaa Aqiidaan sirriin deebisu keessaa kami?', 'Eessaan dhufe? Maaliif uumame?', 'Gatiin gabaa meeqa?', 'Qilleensi har\'aa akkami?', 'Daandiin kun eessa geessa?', 'Eessaan dhufe, maaliif uumame, du\'a booda eessa deema.'],
 ['Suuraa Al-An\'aam keessatti "iimaana isaanii zulmiin hin makin" jechuun maal jechuudha?', 'Shirkiin hin makin', 'Daldalaan hin makin', 'Beekumsaan hin makin', 'Hojiin hin makin', 'Kitaabni zulmii as jirtu shirkii jedhee ibsa.'],
 ['Amala Aqiidaa sirrii keessaa kami?', 'Ifaa fi salphaa taʼuu', 'Wal-xaxaa taʼuu', 'Iccitii qabaachuu', 'Dhalootaan jijjiiramuu', 'Aqiidaan sirriin ifaa fi salphaadha; iccitii hin qabdu.'],
 ['"Wasaxiyyaa" jechuun maal agarsiisa?', 'Giddu-galeessa taʼuu', 'Daangaa dabruu', 'Dantaa dhabuu', 'Haaraa uumuu', 'Ifraax (daangaa dabruu) fi Tafriix (dantaa dhabuu) hin qabdu.'],
 ['Aqiidaan "dhaabbattuu" dha jechuun maali?', 'Dhaloota wal-dabruun hin jijjiiramtu', 'Bakka tokko qofatti hojjetti', 'Yeroo yeroon haaromfamti', 'Nama tokkoof qofa kennamte', 'Itti dabaluu fi irraa hirʼisuu hin qeebaltu.'],
 ['"Al-Fixraa" jechuun maali?', 'Uumama qajeelaa Haqa qeebaluuf qophaaʼe', 'Aadaa abbootii hordofuu', 'Beekumsa barumsaan argamu qofa', 'Seera mootummaa', 'Amala sirrii fi uumama qajeelaa Rabbiin namoota irratti uume.'],
 ['Hadiisa Bukhaarii fi Muslim akka jedhutti, daaʼimni hundi maal irratti dhalata?', 'Fixraa irratti', 'Beekumsa guutuu irratti', 'Amantii hin qabne irratti', 'Aadaa naannoo irratti', 'Sana booda maatiin isaa karaa biraatti isa geessuu dandaʼu.'],
 ['"Haniif" jechuun nama akkamiiti?', 'Amantii sobaa irraa gara Fixraa Islaamaatti qajeelu', 'Nama amantii hundumaa hordofu', 'Nama beekumsa dhiisu', 'Nama falmii qofa jaallatu', '"Hunafaaʼ" baayʼina "haniif" ti.'],
 ['Madda Aqiidaa isa jalqabaa kami?', 'Qurʼaana Kabajamaa', 'Abjuu namootaa', 'Aadaa biyyaa', 'Yaada namoota beekamoo', 'Madda 1ffaa Qurʼaana, 2ffaan Sunnaa Sahiiha.'],
 ['Madda Aqiidaa lammaffaan kami?', 'Sunnaa Nabiyyii kan Sahiiha taate', 'Seenaa mootota durii', 'Walaloo fi oduu durii', 'Murtii fedhii lubbuu', 'Sunnaan: jecha, dalagaa yookaan mirkaneessa isaanii sanada sahiihaan dhufe.'],
 ['"Taqriira" jechuun maali?', 'Waan arganii yookaan dhagahanii callisan', 'Waan dhoowwan qofa', 'Waan barreeffame qofa', 'Waan abjuun argan', 'Sunnaan jecha, dalagaa fi taqriira of keessaa qabdi.'],
 ['Qurʼaanni maaliif "Al-Furqaan" jedhame?', 'Haqaa fi Baaxila waan adda baasuuf', 'Baatii tokkotti waan buʼeef', 'Fuula baayʼee waan qabuuf', 'Sagalee gaarii waan qabuuf', 'Furqaan jechuun adda baasaa haqaa fi sobaa.'],
 ['Yeroo wal dhabdee, murtii eessatti deebisna?', 'Gara Rabbii fi Ergamaa Isaa', 'Gara nama sooressaa', 'Gara baayʼina namootaa', 'Gara aadaa durii', 'Suuraa An-Nisaa 59.'],
 ['"Ijmaaʼa" jechuun maali?', 'Walii galtee', 'Wal dhabdee', 'Gaaffii', 'Seenaa', 'Ijmaaʼni walii galtee Salafaa ragaa Aqiidaati.'],
 ['Jechi "Salaf" jedhu afaaniin maal agarsiisa?', 'Garee dabran', 'Garee dhufuuf jiran', 'Garee daldalaa', 'Garee barattootaa har\'aa', 'Salaf: abbootii fi warra nu dura dabran.'],
 ['"Ahlus-Sunnah wal-Jamaaʼah" maaliif "Sunnaa" waliin moggaafaman?', 'Sunnaa Nabiyyii waan qabataniif', 'Magaalaa tokko keessa waan jiraataniif', 'Lakkoofsaan waan xiqqaataniif', 'Afaan tokko waan dubbataniif', 'Sunnaa qabachuu fi irratti walitti qabamuu.'],
 ['Nabiyyiin (SAW) yeroo wal-dhabdeen baayʼatu maal qabadhaa jedhan?', 'Sunnaa isaanii fi Sunnaa Khulafaaʼa Raashidiinaa', 'Yaada nama dhiyeenya jiruu', 'Aadaa haaraa', 'Fedhii lubbuu', 'Hadiisa Irbaad bin Saariyaa (R.A).']]);

  ESI.bank['100:aqiidaa'] = {};

  // Markaza: the subject is listed now; its lessons and questions come later.
  ESI.subjects.markaza = ['Markaza', 'Markaza', '#6b4f8a', 'Mk'];
  ESI.bank = ESI.bank || {};
  ESI.bank['100:markaza'] = ESI.bank['100:markaza'] || {};
  ESI.units['100:markaza'] = ESI.units['100:markaza'] || [];
})();
