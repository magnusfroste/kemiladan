/* data.js – Kemilådan. Vanliga kemikalier i hemmet: märkning, hantering och var resten hamnar.
   Kemi åk 4–6 (Lgr22 KE.4-6.1.8). Verifieras av verify.cjs mot en handskriven faktatabell. */
(function () {
  'use strict';

  /* faropiktogrammen enligt CLP/GHS – det som sitter på flaskorna hemma */
  const PIKTO = {
    frätande:    'Frätande',
    brandfarligt:'Brandfarligt',
    giftigt:     'Giftigt',
    miljofarligt:'Miljöfarligt',
    oxiderande:  'Oxiderande'
  };

  /* platserna i nivå 3 */
  const PLATS = {
    apotek:      'Apoteket',
    miljostation:'Miljöstationen',
    batteri:     'Batterilådan',
    avlopp:      'Avloppet'
  };

  /* ---------- uppgifterna ----------
     niva 1: scen = behållare + piktogram, frågan gäller märket
     niva 2: scen = situationen, frågan gäller vad man gör
     niva 3: scen = föremålet, frågan gäller var det hamnar
     ratt: rätt svarsnyckel   alt: korten i visad ordning */
  const FRAGOR = [
    /* ---- Nivå 1: vad betyder märket? ---- */
    { niva:1, scen:{form:'flaska', farg:'#D6554A', pikto:'frätande'}, ratt:'a',
      fraga:'Flaskan har ett märke med droppar som fräter hål på en yta. Vad betyder märket?',
      alt:[{k:'a', t:'Den fräter hål på hud och material'},
           {k:'b', t:'Den doftar starkt av citron'},
           {k:'c', t:'Den är bara för vuxna att dricka'}],
      forkl:'Frätande ämnen, som avloppsrens, fräter bort hud och tyg. Använd handskar och skyddsglasögon och häll aldrig i vasken.' },

    { niva:1, scen:{form:'dunk', farg:'#E08A2E', pikto:'brandfarligt'}, ratt:'b',
      fraga:'Tändvätskan har ett märke med en låga. Vad betyder märket?',
      alt:[{k:'a', t:'Den ska förvaras i frysen'},
           {k:'b', t:'Den tar lätt eld – håll den borta från lågor'},
           {k:'c', t:'Den släcker bränder'}],
      forkl:'Brandfarliga vätskor avger ånga som kan antändas av en gnista. Ställ dem svalt, stängt och långt från grill, spis och levande ljus.' },

    { niva:1, scen:{form:'burk', farg:'#7A5AA6', pikto:'giftigt'}, ratt:'c',
      fraga:'Råttgiftet har ett märke med en dödskalle. Vad betyder märket?',
      alt:[{k:'a', t:'Det är farligt bara för råttor'},
           {k:'b', t:'Det är starkt men ofarligt för människor'},
           {k:'c', t:'Det är giftigt även i en liten mängd'}],
      forkl:'Giftiga ämnen skadar människor och djur även i små mängder. Förvara dem inlåsta och aldrig i en flaska som ser ut som saft.' },

    { niva:1, scen:{form:'burk', farg:'#3E7FA6', pikto:'miljofarligt'}, ratt:'a',
      fraga:'Färgburken har ett märke med ett dött träd och en fisk. Vad betyder märket?',
      alt:[{k:'a', t:'Den skadar växter, djur och vatten i naturen'},
           {k:'b', t:'Den är gjord av återvunnen skog'},
           {k:'c', t:'Den får bara användas utomhus'}],
      forkl:'Miljöfarliga ämnen gör skada långt efter att de lämnat hemmet. Färgrester lämnas på miljöstationen – aldrig i vasken eller i trädgården.' },

    { niva:1, scen:{form:'flaska', farg:'#4C8C6B', pikto:'oxiderande'}, ratt:'b',
      fraga:'Väteperoxiden har ett märke med en cirkel och en låga. Vad betyder märket?',
      alt:[{k:'a', t:'Den släcker eld snabbt'},
           {k:'b', t:'Den kan få en brand att börja eller bli värre'},
           {k:'c', t:'Den är ofarlig när den bubblar'}],
      forkl:'Oxiderande ämnen avger syre och kan sätta fart på en brand utan att själva brinna. Förvara dem åtskilda från brännbara saker.' },

    /* ---- Nivå 2: vad gör du? ---- */
    { niva:2, scen:{situation:'hink'}, ratt:'a',
      fraga:'Du häller klorin i hinken och tänker hälla ättika efter, för att det ska rena bättre.',
      alt:[{k:'a', t:'Låt bli – det bildas giftig klorgas'},
           {k:'b', t:'Gör det – blandningen blir starkare'},
           {k:'c', t:'Gör det, men öppna fönstret först'}],
      forkl:'Klorin och syra (ättika, citronsyra, avkalkning) bildar klorgas som skadar lungorna. Använd ett medel i taget och skölj emellan.' },

    { niva:2, scen:{situation:'munnen'}, ratt:'c',
      fraga:'Ett mindre syskon har fått en diskmaskinstablett i munnen.',
      alt:[{k:'a', t:'Vänta och se om det går över'},
           {k:'b', t:'Ge mjölk och lägg barnet att sova'},
           {k:'c', t:'Skölj munnen med vatten och ring 112'}],
      forkl:'Diskmaskinstabletter är frätande. Skölj munnen, låt barnet dricka lite vatten och ring 112 – giftinformationen finns där.' },

    { niva:2, scen:{situation:'ljus'}, ratt:'b',
      fraga:'Du målar naglarna vid ett levande ljus. Nagellacket är brandfarligt.',
      alt:[{k:'a', t:'Det går bra – lacket är inte farligt'},
           {k:'b', t:'Släck ljuset och måla någon annanstans'},
           {k:'c', t:'Häll vatten i lackflaskan'}],
      forkl:'Nagellack och nagellacksborttagning innehåller lättantändlig vätska. Måla på en plats utan lågor, spis eller tändstickor.' },

    { niva:2, scen:{situation:'vask'}, ratt:'a',
      fraga:'Du sköljer penseln med oljefärg i vasken.',
      alt:[{k:'a', t:'Tvätta penseln i en burk och lämna resten på miljöstationen'},
           {k:'b', t:'Spola med varmt vatten så löses färgen'},
           {k:'c', t:'Häll färgvattnet i toaletten'}],
      forkl:'Färg och lösningsmedel ska inte ner i avloppet – reningen klarar dem inte. Tvätta i en burk, låt färgen sjunka och lämna burken på miljöstationen.' },

    { niva:2, scen:{situation:'hink2'}, ratt:'c',
      fraga:'Kvar i hinken är vatten med lite miljövänligt diskmedel efter städningen.',
      alt:[{k:'a', t:'Bär ut det i trädgården'},
           {k:'b', t:'Häll det i soppåsen'},
           {k:'c', t:'Häll det i avloppet med mycket vatten'}],
      forkl:'Små mängder disk- och tvättmedel får gå i avloppet, spädda med mycket vatten. Färg, lack, olja och lösningsmedel får aldrig följa med.' },

    /* ---- Nivå 3: var hamnar resten? ---- */
    { niva:3, scen:{foremal:'medicin'}, ratt:'a',
      fraga:'En burk tabletter har gått ut. Var lämnar du den?',
      alt:[{k:'a', t:'Apoteket', p:'apotek'},
           {k:'b', t:'Miljöstationen', p:'miljostation'},
           {k:'c', t:'Avloppet', p:'avlopp'}],
      forkl:'Apoteken tar emot läkemedelsavfall. Medicin i avloppet eller soppåsen kan hamna i vattendrag och hos djur.' },

    { niva:3, scen:{foremal:'farg'}, ratt:'b',
      fraga:'Det är färg, lack och thinner kvar i burkarna. Var lämnar du dem?',
      alt:[{k:'a', t:'Avloppet', p:'avlopp'},
           {k:'b', t:'Miljöstationen', p:'miljostation'},
           {k:'c', t:'Batterilådan', p:'batteri'}],
      forkl:'Färg, lack, thinner och lösningsmedel är farligt avfall. Kommunens miljöstation (återvinningscentral) tar emot dem.' },

    { niva:3, scen:{foremal:'batteri'}, ratt:'c',
      fraga:'Fjärrkontrollen är slut och två lösa batterier ligger på bordet. Var lämnar du dem?',
      alt:[{k:'a', t:'Apoteket', p:'apotek'},
           {k:'b', t:'Avloppet', p:'avlopp'},
           {k:'c', t:'Batterilådan i affären', p:'batteri'}],
      forkl:'Batterier innehåller metaller som ska återvinnas och inte läcka ut. Alla affärer som säljer batterier har en batterilåda.' },

    { niva:3, scen:{foremal:'ogras'}, ratt:'b',
      fraga:'Ogräsmedlet i garaget ska bort. Var lämnar du det?',
      alt:[{k:'a', t:'Batterilådan', p:'batteri'},
           {k:'b', t:'Miljöstationen', p:'miljostation'},
           {k:'c', t:'Soppåsen', p:null}],
      forkl:'Bekämpningsmedel är giftiga för både människor och miljö och räknas som farligt avfall. Lämna dem på miljöstationen i originalförpackningen.' },

    { niva:3, scen:{foremal:'diskvatten'}, ratt:'a',
      fraga:'I baljan står vatten med lite diskmedel efter disken. Var häller du det?',
      alt:[{k:'a', t:'Avloppet', p:'avlopp'},
           {k:'b', t:'Miljöstationen', p:'miljostation'},
           {k:'c', t:'Batterilådan', p:'batteri'}],
      forkl:'Diskvatten med lite diskmedel hälls i avloppet. Det är bara färg, lack, olja, lösningsmedel och medicin som ska till miljöstation eller apotek.' }
  ];

  const FRASER = {
    start: 'Kemilådan. Titta på märket eller scenen och tryck på det som stämmer. Rätt svar ger en stjärna, fel kostar inget – försök igen.',
    niva: ['Nivå 1. Vad betyder märket på flaskan?',
           'Nivå 2. Vad gör du?',
           'Nivå 3. Var ska resten hamna?'],
    fel1: 'Nästan. Läs eller lyssna en gång till och tänk på vad märket varnar för.',
    fel2: 'Titta på kortet som pulserar – det är rätt svar.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan märkena i hemmet!',
    ratt: 'Rätt!'
  };

  /* sägs när rätt kort pulserar efter två fel */
  function rattSvar(f) {
    const r = f.alt.find((x) => x.k === f.ratt);
    return r.t + '.';
  }

  function allaMeningar() {
    const ut = [FRASER.start];
    FRASER.niva.forEach((s) => ut.push(s));
    ['fel1', 'fel2', 'klarniva', 'klar'].forEach((k) => ut.push(FRASER[k]));
    Object.keys(PIKTO).forEach((k) => ut.push(PIKTO[k]));
    Object.keys(PLATS).forEach((k) => ut.push(PLATS[k]));
    FRAGOR.forEach((f) => { ut.push(f.fraga); ut.push(f.forkl); ut.push(rattSvar(f)); });
    return ut;
  }

  window.KL = { PIKTO, PLATS, FRAGOR, FRASER, rattSvar, allaMeningar };
})();
