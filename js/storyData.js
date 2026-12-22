export let gameMode = "menu";
export let curChapter = 0;

export function changeMode(mode) {
    gameMode = mode;
}

export let storyIndex = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0
}

export let giftShapes = {
    0: ["hidden", "hidden", "hidden"],
    1: ["triangle", "rectangle", "triangle"],
    2: ["rectangle", "circle", "circle"],
    3: ["triangle", "triangle", "circle"],
    4: ["circle", "rectangle", "circle"],
    5: ["triangle", "rectangle", "circle"],
    6: ["rectangle", "circle", "triangle"],
    7: ["circle", "triangle", "rectangle"],
}

export function incrementIndex(chapter) {
    storyIndex[chapter]++;
}

export function resetIndex(chapter) {
    storyIndex[chapter] = 0;
}

export function selectChapter(chapter) {
    curChapter = chapter;
}

export const CHP0 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["SYS", "Vajutage, et dialoogis edasi liikuda. All paremal nurgas on näha, kes räägib."],
    3: ["wait", "_ACT"],
    4: ["Seal", "Eek! Kes sa oled? Mis sa siin teed? Ma arvasin, et olin siin üksi."],
    5: ["wait", "_ACT"],
    6: ["Seal", "Sa oled inimene? Mida see tähendab? Ma ei tea ühtegi looma, keda sedasi kutsutakse. Kust sa pärit oled?"],
    7: ["wait", "_ACT"],
    8: ["Seal", "Sa oled pärit teisest maailmast? Nii lahe! Aga, kuidas sa siia said?"],
    9: ["wait", "_ACT"],
    10: ["Seal", "Seega... sul on sellises asjas nagu \"telefon\", asi nimega \"veebileht\" ja said siia seda kasutades?"],
    11: ["Seal", "Kui sa poleks nii kummaline olend, siis ma ei usuks ühtegi su sõna."],
    12: ["wait", "_ACT"],
    13: ["Seal", "Tead. Mul tuleb meelde üks huvitav asi, mis ma ühel päeval leidsin. See oli nii keerulise ehitusega nagu keegi poleks suutnud seda luua."],
    14: ["Seal", "Aga sul tundub olevat osavad käed. Kas saaksid aidata mul seda lähemalt uurida?"],
    15: ["SYS", "Mõnikord on dialoogi asemel vaja mingit tegevust teha. Vajuta kinnitusnupule, et edasi liikuda."],
    16: ["confirmContinue", "_ACT"],
    17: ["Seal", "Vägev! Hakkame liikuma. See on päris kaugel seega meil on liikumise ajal palju aega tuttavaks saada!"],
    18: ["endChapter", "_ACT"]
}

export const CHP1 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Okei, ma mäletan, kus see objekt oli, aga kahjuks ei mäleta, kuidas sinna tagasi liikuda."],
    3: ["Seal", "See oli päris kaugel seega ma kahtlen, et suudan õige tee lihtsalt leida."],
    4: ["Seal", "Oh ei, me pole isegi liikuma hakanud ja juba on nii suur probleem."],
    5: ["Seal", "Kas sul on sinu maailmas muid maagilisi vahendeid nagu \"telefon\", mis saaks siin abiks olla?"],
    6: ["Seal", "Kaart oleks praegu väga kasulik. Kas sul on enda asjade hulgas meie maailma kaart?"],
    7: ["wait", "_ACT"],
    8: ["Seal", "Miks ma üldse selle peale lootsin. See oleks ebaloogiline, kui sul lihtsalt juhtuks olema meie maailma kaart."],
    9: ["SYS", "Leia oma asjade hulgast kaart ja sisesta õiged liikumissuunad õiges järjekorras põhja ilmakaare suhtes."],
    10: ["inputDirection", "_ACT"],
    11: ["Seal", "Oot, kas sul päriselt oli oma asjade hulgas kaart?"],
    12: ["Seal", "KUIDAS?"],
    13: ["wait", "_ACT"],
    14: ["Seal", "Tead, see pole oluline. Lihtsalt lähme selles suunas, mida näitasid."],
    15: ["Seal", "Ma usaldan sind, sa ei tundu olevat ebausaldusväärne. Ära meid lihtsalt mingisse ohtlikku olukorda juhata."],
    16: ["endChapter", "_ACT"]
}

export const CHP2 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Ugh, kas me oleme varsti kohal?"],
    3: ["Seal", "AAAHHH!"],
    4: ["wait", "_ACT"],
    5: ["Seal", "Ma isegi ei näinud seda nõlva..."],
    6: ["Seal", "Ma just peaaegu kukkusin! Miks sa meid siia juhatasid? Kas tõesti paremat teed polnud?"],
    7: ["wait", "_ACT"],
    8: ["Seal", "See oli tõesti ainuke tee? Ja kaart näitas, et siin on sild?"],
    9: ["Seal", "Noh, siin silda kindlasti ei ole seega ma ei tea missugune jama kaart sul on."],
    10: ["Seal", "Seal teisel mäetipul on mingi silla moodi asi. Võibolla läks see kunagi katki."],
    11: ["Seal", "Kui muud teed edasi pole, kuidas me siis sinna teise mäetipu peale saame?"],
    12: ["wait", "_ACT"],
    13: ["Seal", "Äkki peaks lihtsalt tagasi pöörduma..."],
    14: ["wait", "_ACT"],
    15: ["Seal", "Hm? Mille poole sa näitad."],
    16: ["Swan", "Mida kaks maapealset looma nii kõrgel ja ohtlikus kohas teevad?"],
    17: ["Seal", "Me ei proovinud just siia tulla! Me lihtsalt järgisime mingit halba kaarti ja siitmööda oli ainuke tee edasi."],
    18: ["Swan", "Kuidas te siit siis edasi lähete?"],
    19: ["Seal", "..."],
    20: ["Seal", "Ma tean! Sa saad ju lennata. Sa saaksid meid teisele mäetipule viia!"],
    21: ["Swan", "Miks ma nõus peaksin olema?"],
    22: ["Seal", "Sest..."],
    23: ["Seal", "Sa oled heatahtlik ja alati nõus aitama teisi ohus!"],
    24: ["Swan", "..."],
    25: ["Swan", "Okei, aga ainult see kord."],
    26: ["Seal", "(Oot, see töötas? Miks see nii lihtne oli?)"],
    27: ["Seal", "Suured tänud!"],
    28: ["Swan", "Kuid mul pole sadulat. Te peate ise selle valmistama."],
    29: ["Seal", "!?!?!"],
    30: ["Seal", "Millest me peaksime sellises kohas sadula valmistama?"],
    31: ["wait", "_ACT"],
    32: ["Seal", "Huh? Kas sa tõesti oskad siin millestki sadulat valmistada?"],
    33: ["Seal", "Okei, ütle kui valmis oled!"],
    34: ["SYS", "Leia üles kõik tükid ja pane kokku sadul. Kui on valmis, siis vajuta kinnitusnupule."],
    35: ["confirmContinue", "_ACT"],
    36: ["Seal", "Vägev! Sa ei valmista kunagi pettumust! Hakkame minema siis!"],
    37: ["Swan", "Noh, ronige peale."],
    38: ["wait", "_ACT"],
    39: ["Seal", "Me oleme valmis! Võid lendama hakata."],
    40: ["wait", "_ACT"],
    41: ["Seal", "(Siit on nii suur kukkumine... Kas see tõesti oli parim idee?)"],
    42: ["endChapter", "_ACT"],
}

export const CHP3 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Ugh, lõpuks oleme kohal! Noh, mida arvad? Mis see võib olla?"],
    3: ["wait", "_ACT"],
    4: ["Seal", "Sa ei tea?"],
    5: ["Seal", "..."],
    6: ["wait", "_ACT"],
    7: ["Seal", "Seega me tegime kõike seda, et siia jõuda..."],
    8: ["Seal", "Ilma põhjuseta."],
    9: ["wait", "_ACT"],
    10: ["Seal", "Miks ma üldse lootsin? Tundub, et me ei saagi kunagi teada, mis see on."],
    11: ["wait", "_ACT"],
    12: ["Seal", "Hm? Mis sa leidsid?"],
    13: ["wait", "_ACT"],
    14: ["Seal", "!"],
    15: ["Seal", "Kas see võib olla raamat, mis räägib sellest objektist?"],
    16: ["Seal", "Mis selle pealkiri on?"],
    17: ["Seal", "\"Koka entsüklopeedia\"?"],
    18: ["wait", "_ACT"],
    19: ["Seal", "Mis mõttes see pole raamatu pealkiri?"],
    20: ["Seal", "Selle pealkiri on \"Porta: Enchiridion\"..."],
    21: ["wait", "_ACT"],
    22: ["Seal", "Vabandust, et vale pealkirja ütlesin."],
    23: ["Seal", "Ma ei oska lugeda."],
    24: ["wait", "_ACT"],
    25: ["Seal", "Okei, keda hoolib? Hakkame lihtsalt lugema juba!"],
    26: ["wait", "_ACT"],
    27: ["wait", "_ACT"],
    28: ["wait", "_ACT"],
    29: ["Seal", "Seega see objekt on portaal ja selle töötamiseks on vaja, et raam oleks korras."],
    30: ["Seal", "Et oleks piisavalt tugev toiteallikas."],
    31: ["Seal", "Et stabilisaatorid töötaksid."],
    32: ["Seal", "Ja käivitusmehhanism oleks õige."],
    33: ["wait", "_ACT"],
    34: ["Seal", "Noh, mida raamat, siis detailsemalt nende kõigi kohta ütleb?"],
    35: ["SYS", "Jätka kui oled valmis õigesti vastama."],
    36: ["multipleChoice", "_ACT"],
    37: ["Seal", "Vägev! Seega me teame täpselt, mida meil vaja on, et portaal korda teha."],
    38: ["Seal", "Jätkame homme! Me oleme täna juba piisavalt tööd teinud."],
    39: ["endChapter", "_ACT"]
    
}

export const CHP4 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hei! Sa oled lõpuks ärkvel. Ma olen juba mitu tundi ootanud."],
    3: ["Seal", "Meil on palju teha, seega alustame kohe!"],
    4: ["Seal", "Proovime täna portaali raami korda saada."],
    5: ["Seal", "Tundub, et see vajab palju füüsilist tööd..."],
    6: ["Seal", "Seega, ma olen nii kena ja luban sul selle töö teha!"],
    7: ["Seal", "Ma niikaua teen sama tähtsat tööd: otsin mugavama magamiskoha!"],
    8: ["Seal", "Mida paremini ma saan magada, seda rohkem ma saan järgmistel päevadel aidata."],
    9: ["Seal", "Noh, hakka pihta! Kõik portaali endised tükid tunduvad siin kõrval olevat seega vähemalt me ei pea ise midagi uut valmistama."],
    10: ["SYS", "Vajuta nuppu, kuni number muutub nulliks, et portaali raam korda teha."],
    11: ["spam", "_ACT"],
    12: ["wait", "_ACT"],
    13: ["Seal", "Vägev! Sellega on esimene tükk küljes. Lihtsalt kolm veel teha!"],
    14: ["spam", "_ACT"],
    15: ["wait", "_ACT"],
    16: ["Seal", "Hästi! Ainult kaks veel!"],
    17: ["spam", "_ACT"],
    18: ["wait", "_ACT"],
    19: ["Seal", "Ainult üks veel!"],
    20: ["spam", "_ACT"],
    21: ["wait", "_ACT"],
    22: ["Seal", "Tead, sa oled ikka päris hea füüsilises töös. Ma hoian seda tulevikuks meeles."],
    23: ["Seal", "Ja portaali raam ongi valmis. See on vist piisavalt tööd tänaseks."],
    24: ["Seal", "Ma leidsin ka uue magamiskoha, seega me mõlemad tegutsesime täna edukalt!"],
    25: ["Seal", "Jätkame homme!"],
    26: ["endChapter", "_ACT"]
}

export const CHP5 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["NAR", "Ärgates, sa näed, et su kaaslane Hüljes ei ole veel ärganud."],
    3: ["NAR", "Kuid, lähemalt uurides sa näed, et ta kõrval on maas paberitükk tekstiga."],
    4: ["NAR", "Sa hakkad seda lugema."],
    5: ["Seal", "\"Maas eij jaka tännäna hurkama, etst puuksima tjännaa kovimtusmihansmismi kurta teegma.\""],
    6: ["NAR", "Tundub, et ta ei oska ka kirjutada. Lõpuks sa saad aru mida ta tahtis öelda."],
    7: ["Seal", "\"Ma ei hakka täna ärkama, sest peaksime täna käivitusmehhanismi korda tegema.\""],
    8: ["Seal", "\"Nupp selle jaoks on portaali kõrval. See on mitmes tükis.\""],
    9: ["Seal", "\"Tee see palun korda, et me saaksime homme hakata toiteallikat otsima.\""],
    10: ["Seal", "\"Ma kirjutasin siia üles juhised, kuidas nuppu parandada.\""],
    11: ["Seal", "\"Ei taha jätta mulje, et ma ei tee üldse mitte midagi.\""],
    12: ["Seal", "\"Jäta meelde: →↑↓→→↑←←↓↓↓→↑→↓\""],
    13: ["NAR", "Sa jätad meedle selle kombinatsiooni ja kõnnid nupu juurde, et see korda teha, sest Hüljes kindlasti seda ei plaani teha."],
    14: ["NAR", "Nupu tükid on kõik laiali."],
    15: ["NAR", "Sa korjad need kokku ja hakkad neid üksteise külge asetama."],
    16: ["inputDirection5", "_ACT"],
    17: ["NAR", "Nupu tükid on nüüd õigesti paigutatud."],
    18: ["NAR", "Nüüd on ainult vaja need kokku lüüa."],
    19: ["spamBig", "_ACT"],
    20: ["wait", "_ACT"],
    21: ["NAR", "Kord veel."],
    22: ["spamBig", "_ACT"],
    23: ["wait", "_ACT"],
    24: ["NAR", "Ja nupp ongi valmis."],
    25: ["NAR", "Nüüd tuleb ainult loota, et Hüljes homme ikka ka kaasa aitab."],
    26: ["endChapter", "_ACT"]

    
}

export const CHP6 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHP7 = {
    0: ["startChapter", "_ACT"],
    1: ["wait", "_ACT"],
    2: ["Seal", "Hello"],
    3: ["Seal", "I'm the seal."],
    4: ["endChapter", "_ACT"]
}

export const CHAPTERS = { /*UK, Germany, Finland, Russia, Norway, US, Greenland, Estonia*/
    0: "Tutorial",
    1: "Der Anfang",
    2: "Ylitä kuilu",
    3: "Собрать разведданные",
    4: "Følg tegningen",
    5: "Knappi aaqqissuutikkit",
    6: "",
    7: ""
}