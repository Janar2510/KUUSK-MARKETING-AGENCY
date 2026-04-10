const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/i18n/dictionaries/en.json');
const etPath = path.join(__dirname, 'src/i18n/dictionaries/et.json');

const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const et = JSON.parse(fs.readFileSync(etPath, 'utf8'));

// UGC part 2
en.subpages.ugc.customSections.impactLabel = "/ REAL IMPACT";
en.subpages.ugc.customSections.impactTitle = "WE CREATE VIDEO,\nTHAT STOPS\nTHE SCROLL.";
en.subpages.ugc.customSections.impactDesc = "Today's consumer doesn't trust advertising, they trust other people. Our UGC network brings content to your brand that feels native and brings conversions.";
en.subpages.ugc.customSections.examplesTitle = "LATEST EXAMPLES";

et.subpages.ugc.customSections.impactLabel = "/ REAALNE MÕJU";
et.subpages.ugc.customSections.impactTitle = "LOOME VIDEOT,\nMIS PEATAB\nSKROLLIMISE.";
et.subpages.ugc.customSections.impactDesc = "Tänapäeva tarbija ei usalda reklaami, ta usaldab teisi inimesi. Meie UGC võrgustik toob teie brändini sisu, mis tundub omana ja toob konversioone.";
et.subpages.ugc.customSections.examplesTitle = "VIIMASED NÄITED";

// KKK (FAQ)
en.subpages.kkk.customSections.sideText = "EVERYTHING,\nYOU NEED\nTO KNOW.";
en.subpages.kkk.customSections.noAnswer = "DIDN'T FIND AN ANSWER?";
en.subpages.kkk.customSections.askDirectly = "ASK US DIRECTLY ↗";

et.subpages.kkk.customSections.sideText = "KÕIK,\nMIDA PEAD\nTEADMA.";
et.subpages.kkk.customSections.noAnswer = "EI LEIDNUD VASTUST?";
et.subpages.kkk.customSections.askDirectly = "KÜSI MEILT OTSE ↗";

fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + '\n');
fs.writeFileSync(etPath, JSON.stringify(et, null, 2) + '\n');
