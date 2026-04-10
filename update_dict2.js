const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/i18n/dictionaries/en.json');
const etPath = path.join(__dirname, 'src/i18n/dictionaries/et.json');

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const et = JSON.parse(fs.readFileSync(etPath, 'utf8'));

// Turundus additional texts
en.subpages.turundus.customSections.agencyLabel = "WE ARE NOT JUST AN AGENCY. WE ARE YOUR GROWTH PARTNER.";
en.subpages.turundus.customSections.agencyDesc1 = "We use data and psychology to create campaigns that don't just generate attention, but bring qualified leads.";
en.subpages.turundus.customSections.agencyDesc2 = "Every cent must work.";
en.subpages.turundus.customSections.cta = "START GROWTH ↗";

et.subpages.turundus.customSections.agencyLabel = "ME EI OLE LIHTSALT AGENTUUR. ME OLEME TEIE KASVUPARTNER.";
et.subpages.turundus.customSections.agencyDesc1 = "Kasutame andmeid ja psühholoogiat, et luua kampaaniaid, mis ei tekita lihtsalt tähelepanu, vaid toovad kvalifitseeritud müügivihjeid.";
et.subpages.turundus.customSections.agencyDesc2 = "Iga sent peab töötama.";
et.subpages.turundus.customSections.cta = "ALUSTA KASVU ↗";

fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + '\n');
fs.writeFileSync(etPath, JSON.stringify(et, null, 2) + '\n');
