const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/i18n/dictionaries/en.json');
const etPath = path.join(__dirname, 'src/i18n/dictionaries/et.json');

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const et = JSON.parse(fs.readFileSync(etPath, 'utf8'));

// Sundmused
en.subpages.sundmused.customSections.lead = "We don't just organize stops. We create atmospheres that stay in attendees' memories for years.";
et.subpages.sundmused.customSections.lead = "Me ei korralda lihtsalt peatusi. Me loome atmosfääri, mis jääb osalejate mällu aastateks.";
en.subpages.sundmused.customSections.prodLabel = "STRATEGIC PRODUCTION.";
et.subpages.sundmused.customSections.prodLabel = "STRATEEGILINE PRODUKTSIOON.";
en.subpages.sundmused.customSections.prodDesc = "From lighting to programs — every element is orchestrated to support your brand message and goals.";
et.subpages.sundmused.customSections.prodDesc = "Valgusest kavadeni — iga element on orkestreeritud toetama teie brändi sõnumit ja eesmärke.";
en.subpages.sundmused.customSections.cta = "PLAN AN EVENT ↗";
et.subpages.sundmused.customSections.cta = "PLANEERI SÜNDMUS ↗";

// Fotograafia
en.subpages.fotograafia.customSections.mainSlogan = "CLEAN.\nSHARP.\nKINETIC.";
et.subpages.fotograafia.customSections.mainSlogan = "PUHAS.\nTERAV.\nKINEMAATILINE.";
en.subpages.fotograafia.customSections.desc = "We don't just shoot objects. We capture the emotion and core of the brand that sells without words.";
et.subpages.fotograafia.customSections.desc = "Me ei pildista lihtsalt objekte. Me püüame kinni emotsiooni ja brändi olemuse, mis müüb ilma sõnadeta.";

// Arendus
en.subpages.arendus.customSections.mainSlogan = "MODERN STACK.\nLIMITLESS POWER.";
et.subpages.arendus.customSections.mainSlogan = "MODERNE STACK.\nPIIRITU VÕIMEKUS.";
en.subpages.arendus.customSections.desc = "We don't just build code. We build systems that work for your business 24/7. Scalability, security and speed are the pillars of our development.";
et.subpages.arendus.customSections.desc = "Me ei ehita lihtsalt koode. Me ehitame süsteeme, mis töötavad teie äri heaks 24/7. Skaleeritavus, turvalisus ja kiirus on meie arenduse alustalad.";
en.subpages.arendus.customSections.nextGenTitle = "NEXT-GEN PERFORMANCE";
et.subpages.arendus.customSections.nextGenTitle = "NEXT-GEN PERFORMANCE";
en.subpages.arendus.customSections.nextGenDesc = "We use world-class technologies (Next.js, React, Node) to ensure your application's success both today and ten years from now.";
et.subpages.arendus.customSections.nextGenDesc = "Kasutame maailma tipptehnoloogiaid (Next.js, React, Node), et tagada teie rakenduse edu nii täna kui ka kümne aasta pärast.";
en.subpages.arendus.customSections.cta = "CONSULTATION ↗";
et.subpages.arendus.customSections.cta = "KONSULTATSIOON ↗";

// UGC
en.subpages.ugc.customSections.agencyLabel = "WE BELIEVE IN ORGANIC\nGROWTH THROUGH\nREAL PEOPLE.";
et.subpages.ugc.customSections.agencyLabel = "ME USUME ORGAANILISSE\nKASVU LÄBI\nPÄRIS INIMESTE.";

// Portfolio
en.subpages.portfolio.customSections.desc = "A selection of projects where design, engineering and marketing coalesce into a kinetic force.";
et.subpages.portfolio.customSections.desc = "Valik projekte, kus disain, arendus ja turundus sulanduvad üheks kineetiliseks jõuks.";

fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + '\n');
fs.writeFileSync(etPath, JSON.stringify(et, null, 2) + '\n');
