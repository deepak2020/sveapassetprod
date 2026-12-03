// Extra övningsmeningar så att varje regel har minst 20 meningar.
// Meningarna i SUBSTANTIV_PARTS återanvänds först, sedan fylls banken på härifrån.
import { SUBSTANTIV_RULES, findSubstantivItem } from "@/data/substantivD";

const EXTRA = {
  // Obestämd form – en eller ett
  r1: [
    { text: "Jag behöver ___ till jobbet.", hints: ["en bil"], answers: ["en bil"] },
    { text: "Vi bor i ___ med trädgård.", hints: ["ett hus"], answers: ["ett hus"] },
    { text: "Kan du ge mig ___ vatten?", hints: ["ett glas"], answers: ["ett glas"] },
    { text: "Jag vill låna ___ på biblioteket.", hints: ["en bok"], answers: ["en bok"] },
    { text: "Det står ___ i köket.", hints: ["en stol"], answers: ["en stol"] },
    { text: "Han har fått ___ nytt jobb.", hints: ["ett jobb"], answers: ["ett jobb"] },
    { text: "Vi ska köpa ___ nästa år.", hints: ["en lägenhet"], answers: ["en lägenhet"] },
    { text: "Det sitter ___ i trädet.", hints: ["en fågel"], answers: ["en fågel"] },
    { text: "Jag äter ___ varje dag.", hints: ["ett äpple"], answers: ["ett äpple"] },
    { text: "Hon skriver ___ till sin mamma.", hints: ["ett brev"], answers: ["ett brev"] },
    { text: "Vi behöver ___ i matsalen.", hints: ["ett bord"], answers: ["ett bord"] },
    { text: "Han kör ___ i stan.", hints: ["en buss"], answers: ["en buss"] },
    { text: "Jag har ___ till dig.", hints: ["en fråga"], answers: ["en fråga"] },
    { text: "Det ligger ___ på golvet.", hints: ["ett papper"], answers: ["ett papper"] },
    { text: "Hon vill ha ___ kaffe.", hints: ["en kopp"], answers: ["en kopp"] },
    { text: "Jag har köpt ___ skor.", hints: ["ett par"], answers: ["ett par"] },
  ],

  // Plural av en-ord
  r2: [
    { text: "Det finns många ___ i parken.", hints: ["en bänk"], answers: ["bänkar"] },
    { text: "Hon har två ___.", hints: ["en syster"], answers: ["systrar"] },
    { text: "Vi köpte tre ___ på marknaden.", hints: ["en blomma"], answers: ["blommor"] },
    { text: "Jag har läst många ___ om Sverige.", hints: ["en artikel"], answers: ["artiklar"] },
    { text: "Det sitter fyra ___ vid bordet.", hints: ["en gäst"], answers: ["gäster"] },
    { text: "Skorna passar inte mina ___.", hints: ["en fot"], answers: ["fötter"] },
    { text: "Det finns många ___ i staden.", hints: ["en restaurang"], answers: ["restauranger"] },
    { text: "Jag har tre ___ i morgon.", hints: ["en lektion"], answers: ["lektioner"] },
    { text: "Vi behöver fler ___ i laget.", hints: ["en spelare"], answers: ["spelare"] },
    { text: "Hon älskar ___.", hints: ["en hund"], answers: ["hundar"] },
    { text: "Det växer ___ i trädgården.", hints: ["en ros"], answers: ["rosor"] },
    { text: "Han samlar på ___.", hints: ["en klocka"], answers: ["klockor"] },
    { text: "Vi har två ___ hemma.", hints: ["en katt"], answers: ["katter"] },
    { text: "Det står många ___ utanför sjukhuset.", hints: ["en ambulans"], answers: ["ambulanser"] },
    { text: "Jag måste köpa nya ___.", hints: ["en sko"], answers: ["skor"] },
    { text: "Det finns många ___ i Sverige.", hints: ["en sjö"], answers: ["sjöar"] },
    { text: "Hon har många ___ på jobbet.", hints: ["en kollega"], answers: ["kollegor"] },
  ],

  // Plural av ett-ord
  r3: [
    { text: "Vi har två ___.", hints: ["ett barn"], answers: ["barn"] },
    { text: "Det finns många ___ i Europa.", hints: ["ett land"], answers: ["länder"] },
    { text: "Jag köpte tre ___.", hints: ["ett äpple"], answers: ["äpplen"] },
    { text: "Hon har många ___ i staden.", hints: ["ett hus"], answers: ["hus"] },
    { text: "Vi behöver fler ___.", hints: ["ett rum"], answers: ["rum"] },
    { text: "Han har arbetat i tio ___.", hints: ["ett år"], answers: ["år"] },
    { text: "Det finns många ___ på sjukhuset.", hints: ["ett yrke"], answers: ["yrken"] },
    { text: "Jag har läst många ___.", hints: ["ett brev"], answers: ["brev"] },
    { text: "Vi har två ___ i vardagsrummet.", hints: ["ett fönster"], answers: ["fönster"] },
    { text: "Hon har sparat alla ___.", hints: ["ett kvitto"], answers: ["kvitton"] },
    { text: "Vi har fyra ___ till bilen.", hints: ["ett däck"], answers: ["däck"] },
    { text: "Vi har två ___ skor.", hints: ["ett par"], answers: ["par"] },
    { text: "Det finns många ___ i lägenheten.", hints: ["ett problem"], answers: ["problem"] },
    { text: "Hon har skrivit tre ___.", hints: ["ett meddelande"], answers: ["meddelanden"] },
    { text: "Vi har bokat två ___.", hints: ["ett hotellrum"], answers: ["hotellrum"] },
    { text: "Det växer många ___ i skogen.", hints: ["ett träd"], answers: ["träd"] },
    { text: "Jag har många ___ kvar.", hints: ["ett mål"], answers: ["mål"] },
    { text: "Vi har två ___ i familjen.", hints: ["ett syskon"], answers: ["syskon"] },
  ],

  // Bestämd form singular av en-ord
  r4: [
    { text: "Jag har läst ___ du gav mig.", hints: ["en bok"], answers: ["boken"] },
    { text: "___ ligger på bordet.", hints: ["en tidning"], answers: ["tidningen"] },
    { text: "Hon sitter på ___ i köket.", hints: ["en stol"], answers: ["stolen"] },
    { text: "Vi bor i ___ nära centrum.", hints: ["en lägenhet"], answers: ["lägenheten"] },
    { text: "___ går till Stockholm varje morgon.", hints: ["en buss"], answers: ["bussen"] },
    { text: "Jag väntar på ___.", hints: ["en vän"], answers: ["vännen"] },
    { text: "___ är stängd idag.", hints: ["en affär"], answers: ["affären"] },
    { text: "Han arbetar på ___ i stan.", hints: ["en fabrik"], answers: ["fabriken"] },
    { text: "Kan du stänga ___?", hints: ["en dörr"], answers: ["dörren"] },
    { text: "Hon läser på ___.", hints: ["en kurs"], answers: ["kursen"] },
    { text: "Vi promenerar i ___.", hints: ["en park"], answers: ["parken"] },
    { text: "Jag har tappat ___.", hints: ["en nyckel"], answers: ["nyckeln"] },
    { text: "___ börjar klockan nio.", hints: ["en lektion"], answers: ["lektionen"] },
    { text: "Han har ont i ___.", hints: ["en arm"], answers: ["armen"] },
    { text: "Det är kallt i ___.", hints: ["en källare"], answers: ["källaren"] },
    { text: "Hon är med i ___.", hints: ["en förening"], answers: ["föreningen"] },
  ],

  // Bestämd form singular av ett-ord
  r5: [
    { text: "Jag har köpt ___ du tipsade om.", hints: ["ett bord"], answers: ["bordet"] },
    { text: "Hon sitter vid ___.", hints: ["ett fönster"], answers: ["fönstret"] },
    { text: "Vi har målat ___.", hints: ["ett hus"], answers: ["huset"] },
    { text: "Han har läst ___.", hints: ["ett brev"], answers: ["brevet"] },
    { text: "Det ligger under ___.", hints: ["ett täcke"], answers: ["täcket"] },
    { text: "Jag har fått ___.", hints: ["ett jobb"], answers: ["jobbet"] },
    { text: "Hon äter ___ varje morgon.", hints: ["ett äpple"], answers: ["äpplet"] },
    { text: "Vi har bokat ___.", hints: ["ett rum"], answers: ["rummet"] },
    { text: "Han har tappat ___.", hints: ["ett papper"], answers: ["pappret"] },
    { text: "Jag har skrivit ___.", hints: ["ett meddelande"], answers: ["meddelandet"] },
    { text: "Vi har sett ___.", hints: ["ett program"], answers: ["programmet"] },
    { text: "Det står i ___.", hints: ["ett avtal"], answers: ["avtalet"] },
    { text: "Hon har fått ___.", hints: ["ett stipendium"], answers: ["stipendiet"] },
    { text: "Jag har glömt ___.", hints: ["ett lösenord"], answers: ["lösenordet"] },
    { text: "Vi har besökt ___.", hints: ["ett museum"], answers: ["museet"] },
    { text: "Hon har bokat ___.", hints: ["ett hotell"], answers: ["hotellet"] },
  ],

  // Bestämd plural av en-ord
  r6: [
    { text: "___ står parkerade utanför.", hints: ["en bil"], answers: ["bilarna"] },
    { text: "Jag har läst ___.", hints: ["en bok"], answers: ["böckerna"] },
    { text: "___ sitter i klassrummet.", hints: ["en elev"], answers: ["eleverna"] },
    { text: "Hon vattnar ___.", hints: ["en blomma"], answers: ["blommorna"] },
    { text: "Vi har köpt ___.", hints: ["en stol"], answers: ["stolarna"] },
    { text: "___ kommer klockan åtta.", hints: ["en buss"], answers: ["bussarna"] },
    { text: "Jag tycker om ___.", hints: ["en hund"], answers: ["hundarna"] },
    { text: "___ ligger på bordet.", hints: ["en tidning"], answers: ["tidningarna"] },
    { text: "Han har städat ___.", hints: ["en garderob"], answers: ["garderoberna"] },
    { text: "___ är slut.", hints: ["en biljett"], answers: ["biljetterna"] },
    { text: "Hon har tvättat ___.", hints: ["en tröja"], answers: ["tröjorna"] },
    { text: "Vi besöker ___ i sommar.", hints: ["en stad"], answers: ["städerna"] },
    { text: "___ sover nu.", hints: ["en katt"], answers: ["katterna"] },
    { text: "Jag har läst alla ___.", hints: ["en artikel"], answers: ["artiklarna"] },
    { text: "___ är dyra i år.", hints: ["en lägenhet"], answers: ["lägenheterna"] },
    { text: "Hon har glömt ___.", hints: ["en nyckel"], answers: ["nycklarna"] },
    { text: "Vi har bjudit ___.", hints: ["en granne"], answers: ["grannarna"] },
  ],

  // Bestämd plural av ett-ord
  r7: [
    { text: "___ ligger i skogen.", hints: ["ett hus"], answers: ["husen"] },
    { text: "Jag har läst ___.", hints: ["ett brev"], answers: ["breven"] },
    { text: "___ leker i parken.", hints: ["ett barn"], answers: ["barnen"] },
    { text: "Vi har städat ___.", hints: ["ett rum"], answers: ["rummen"] },
    { text: "Hon har köpt ___.", hints: ["ett äpple"], answers: ["äpplena"] },
    { text: "Jag har sett ___.", hints: ["ett program"], answers: ["programmen"] },
    { text: "___ är stängda idag.", hints: ["ett kontor"], answers: ["kontoren"] },
    { text: "Vi har bokat ___.", hints: ["ett hotellrum"], answers: ["hotellrummen"] },
    { text: "Hon har skrivit ___.", hints: ["ett meddelande"], answers: ["meddelandena"] },
    { text: "___ växer i skogen.", hints: ["ett träd"], answers: ["träden"] },
    { text: "Jag har läst alla ___.", hints: ["ett avtal"], answers: ["avtalen"] },
    { text: "Han har glömt ___.", hints: ["ett lösenord"], answers: ["lösenorden"] },
    { text: "Vi har besökt ___.", hints: ["ett museum"], answers: ["museerna"] },
    { text: "___ är dyra i Stockholm.", hints: ["ett hotell"], answers: ["hotellen"] },
    { text: "Jag har jämfört ___.", hints: ["ett pris"], answers: ["priserna"] },
    { text: "Vi har sett ___.", hints: ["ett land"], answers: ["länderna"] },
    { text: "Hon har diskat ___.", hints: ["ett glas"], answers: ["glasen"] },
    { text: "Jag har sparat ___.", hints: ["ett kvitto"], answers: ["kvittona"] },
  ],

  // Efter vissa ord – obestämd form
  r8: [
    { text: "Jag har inte någon ___.", hints: ["en bil"], answers: ["bil"] },
    { text: "Hon har inga ___.", hints: ["en syster"], answers: ["systrar"] },
    { text: "Vilket ___ vill du ha?", hints: ["ett rum"], answers: ["rum"] },
    { text: "Vilka ___ har du läst?", hints: ["en bok"], answers: ["böcker"] },
    { text: "Min ___ är lärare.", hints: ["en mamma"], answers: ["mamma"] },
    { text: "Mitt ___ ligger i Västerås.", hints: ["ett hus"], answers: ["hus"] },
    { text: "Deras ___ bor i Lund.", hints: ["en son"], answers: ["son"] },
    { text: "Samma ___ gäller för alla.", hints: ["ett problem"], answers: ["problem"] },
    { text: "Många ___ kommer idag.", hints: ["en gäst"], answers: ["gäster"] },
    { text: "Några ___ har redan gått.", hints: ["en elev"], answers: ["elever"] },
    { text: "Inga ___ finns kvar.", hints: ["en biljett"], answers: ["biljetter"] },
    { text: "Vår ___ börjar i september.", hints: ["en kurs"], answers: ["kurs"] },
    { text: "Hans ___ är mycket bra.", hints: ["ett uttal"], answers: ["uttal"] },
    { text: "Hennes ___ ligger på bordet.", hints: ["en väska"], answers: ["väska"] },
    { text: "Vilken ___ tar du?", hints: ["en buss"], answers: ["buss"] },
  ],

  // Den, det, de – när vi pekar tillbaka
  r9: [
    { text: "Den nya ___ kostar mycket.", hints: ["en bil"], answers: ["bilen"] },
    { text: "Det stora ___ ligger vid sjön.", hints: ["ett hus"], answers: ["huset"] },
    { text: "De gamla ___ står i källaren.", hints: ["en stol"], answers: ["stolarna"] },
    { text: "Den här ___ är min.", hints: ["en bok"], answers: ["boken"] },
    { text: "Det här ___ är trasigt.", hints: ["ett fönster"], answers: ["fönstret"] },
    { text: "De där ___ är dyra.", hints: ["en sko"], answers: ["skorna"] },
    { text: "Den röda ___ är söt.", hints: ["en jordgubbe"], answers: ["jordgubben"] },
    { text: "Det lilla ___ sover.", hints: ["ett barn"], answers: ["barnet"] },
    { text: "De nya ___ börjar i morgon.", hints: ["en elev"], answers: ["eleverna"] },
    { text: "Den gamla ___ är stängd.", hints: ["en affär"], answers: ["affären"] },
    { text: "Det kalla ___ smakar gott.", hints: ["ett vatten"], answers: ["vattnet"] },
    { text: "De små ___ leker ute.", hints: ["en katt"], answers: ["katterna"] },
    { text: "Den långa ___ tar en timme.", hints: ["en resa"], answers: ["resan"] },
    { text: "Det nya ___ fungerar bra.", hints: ["ett system"], answers: ["systemet"] },
    { text: "De vackra ___ blommar nu.", hints: ["en blomma"], answers: ["blommorna"] },
    { text: "Den stora ___ ligger nära stationen.", hints: ["en park"], answers: ["parken"] },
  ],
};

// Varje regel får de egna meningarna från quizbanken plus de extra, med nya id:n.
export const RULE_ITEMS = Object.fromEntries(
  SUBSTANTIV_RULES.map((rule) => {
    const own = rule.itemIds.map(findSubstantivItem).filter(Boolean);
    const all = [...own, ...(EXTRA[rule.id] || [])];
    return [rule.id, all.map((item, i) => ({ ...item, id: `${rule.id}-${i + 1}` }))];
  })
);