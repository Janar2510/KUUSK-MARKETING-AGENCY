const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/i18n/dictionaries/en.json');
const etPath = path.join(__dirname, 'src/i18n/dictionaries/et.json');

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const et = JSON.parse(fs.readFileSync(etPath, 'utf8'));

// Meist text
en.subpages.meist.customSections = {
  heroVariable1: "BRAND",
  heroVariable2: "ARCHITECTS",
  mainSlogan: "WE BUILD SYSTEMS.\nNOT JUST\nADS.",
  bodyPara: "6K was born from a desire to offer more than just superficial marketing. Our approach is strategic, data-driven, and kinetic.",
  philosophyLabel: "/ OUR PHILOSOPHY",
  philosophyText: "We believe that every brand is kinetic energy. Once set in motion with the right strategy, its impact is unstoppable.",
  philosophyVars: {
    "q": "Quality",
    "s": "Speed",
    "r": "Real results"
  },
  strategyTitle: "STRATEGY",
  strategyDesc: "In-depth analysis before a single line of code or design.",
  executionTitle: "EXECUTION",
  executionDesc: "World-class visuals and technical solutions.",
  analysisTitle: "ANALYSIS",
  analysisDesc: "Continuous optimization for maximum ROI.",
  faqTitle: "QUESTIONS YOU MIGHT ASK",
  faqLabel: "/FAQ",
  teamTitle: "WHO'S BEHIND",
  teamLabel: "/TEAM",
  teamDesc1: "We don't run marketing — we build systems that bring results. No vanity, no chaos, no guessing.",
  teamDesc2: "We focus on clarity, outcomes, and structure. Every message, post, or ad you'll see — has real thinking behind it.",
  teamCta: "LETS DISCUSS YOUR CASE ↗",
  thankYouLabelRows: ["ARE YOU", "INTERESTED IN", "STARTING PROJECT", "WITH ME?"],
  thankYouTitleCols: ["THANK", "YOU", "FOR WATCHING!"],
  thankYouTextSide: "I'M OPEN TO NEW PROJECTS AND READY TO WORK WITH YOU!"
};

et.subpages.meist.customSections = {
  heroVariable1: "BRÄNDI",
  heroVariable2: "ARHITEKTID",
  mainSlogan: "LOOME SÜSTEEME.\nMITTE LIHTSALT\nREKLAAME.",
  bodyPara: "6K sündis soovist pakkuda enamat kui lihtsalt pindmist turundust. Meie lähenemine on strateegiline, andmepõhine ja kineetiline.",
  philosophyLabel: "/ MEIE FILOSOOFIA",
  philosophyText: "Me usume, et iga bränd on kineetiline energia. Kui see kord liikuma lükata õige strateegiaga, on selle mõju peatamatu.",
  philosophyVars: {
    "q": "Kvaliteet",
    "s": "Kiirus",
    "r": "Reaalsed tulemused"
  },
  strategyTitle: "STRATEEGIA",
  strategyDesc: "Põhjalik analüüs enne esimestki rida koodi või disaini.",
  executionTitle: "TEOSTUS",
  executionDesc: "Maailmatasemel visuaalid ja tehnilised lahendused.",
  analysisTitle: "ANALÜÜS",
  analysisDesc: "Pidev optimeerimine maksimaalse ROI saavutamiseks.",
  faqTitle: "KÜSIMUSED MIDA VÕIKSID KÜSIDA",
  faqLabel: "/KKK",
  teamTitle: "KES ON SELLE TAGA",
  teamLabel: "/MEESKOND",
  teamDesc1: "Me ei tee lihtsalt turundust — me ehitame süsteeme, mis toovad tulemusi. Ei mingit tühja müra ega oletamist.",
  teamDesc2: "Meie fookuses on selgus, tulemused ja struktuur. Igal sõnumil ja reklaamil on reaalne mõte taga.",
  teamCta: "ARUTAME SINU PROJEKTI ↗",
  thankYouLabelRows: ["OLED", "HUVITATUD", "PROJEKTI", "ALUSTAMISEST?"],
  thankYouTitleCols: ["AITÄH", "ETTE", "VAATAMAST!"],
  thankYouTextSide: "OLEN AVATUD UUTELE PROJEKTIDELE NING VALMIS KOOSTÖÖKS!"
};

// Veebidisain text
en.subpages.veebidisain.customSections = {
  processTitle: "OUR PROCESS IS BUILT FOR RESULTS",
  galleryTitle: "/ SELECTED WORK",
  ctaSlogan: "READY TO TRANSFORM YOUR IMAGE?",
  ctaLink: "START HERE ↗"
};
et.subpages.veebidisain.customSections = {
  processTitle: "MEIE PROTSESS ON LOODUD TULEMUSTEKS",
  galleryTitle: "/ VALITUD TÖÖD",
  ctaSlogan: "VALMIS OMA KUVANDIT MUUTMA?",
  ctaLink: "ALUSTA SIIT ↗"
};

// Fotograafia text
en.subpages.fotograafia.customSections = {
  galleryHeading: "OUR GALLERY"
};
et.subpages.fotograafia.customSections = {
  galleryHeading: "MEIE GALERII"
};

// Arendus text
en.subpages.arendus.customSections = {
  mainSlogan: "BEAUTIFUL AND\nFAST."
};
et.subpages.arendus.customSections = {
  mainSlogan: "ILUS JA\nKIIRE."
};

// UGC text
en.subpages.ugc.customSections = {
  mainSlogan: "AUTHENTIC CONTENT.\nMORE ATTENTION.\nLOWER COSTS.",
  processTitle: "HOW OUR UGC WORKS"
};
et.subpages.ugc.customSections = {
  mainSlogan: "AUTENTNE SISU.\nROHKEM TÄHELEPANU.\nMADALAM KULU.",
  processTitle: "KUIDAS MEIE UGC TÖÖTAB"
};

// Turundus text
en.subpages.turundus.customSections = {
  mainSlogan: "OUR SERVICES"
};
et.subpages.turundus.customSections = {
  mainSlogan: "MEIE TEENUSED"
};

// Sundmused text
en.subpages.sundmused.customSections = {
  mainSlogan: "WE CREATE EXPERIENCES.\nTHAT ARE\nMEMORABLE."
};
et.subpages.sundmused.customSections = {
  mainSlogan: "LOOME ELAMUSI.\nMIS JÄÄVAD\nMEELDE."
};

// Portfolio text
en.subpages.portfolio.customSections = {
  mainSlogan: "RESULTS THAT\nSPEAK FOR THEMSELVES.",
  ctaSlogan: "WANT SIMILAR RESULTS?",
  ctaLink: "CONTACT US ↗",
  heroVariable1: "OUR",
  heroVariable2: "PORTFOLIO"
};
et.subpages.portfolio.customSections = {
  mainSlogan: "TULEMUSED, MIS\nKÕNELEVAD ISEENDA EEST.",
  ctaSlogan: "SOOVID SARNAST TULEMUST?",
  ctaLink: "VÕTA ÜHENDUST ↗",
  heroVariable1: "MEIE",
  heroVariable2: "PORTFOOLIO"
};

// KKK has the main text
en.subpages.kkk.customSections = {
  mainSlogan: "QUESTIONS\nYOU MIGHT\nASK"
};
et.subpages.kkk.customSections = {
  mainSlogan: "KÜSIMUSED\nMIDA\nVÕIKSID KÜSIDA"
};

// Missing translation fixes
et.home.audience.items[2].name = "STARTUP / UUS BRÄND";
et.subpages.fotograafia.gallery[0].title = "PORTREED";
et.subpages.fotograafia.gallery[1].title = "TOOTED";
et.subpages.turundus.features[0].title = "SOTSIAALMEEDIA REKLAAM";
et.footer.links.whatWeDo = "MIDA ME TEEME";
et.footer.links.howWeWork = "KUIDAS ME TÖÖTAME";
et.footer.links.portfolio = "PORTFOOLIO";

fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + '\n');
fs.writeFileSync(etPath, JSON.stringify(et, null, 2) + '\n');

console.log("Dictionary updated!");
