# Kemilådan – koncept

**Mål (en sak):** eleven ska kunna läsa faromärkena hemma, veta vad man gör när en kemikalie
används fel och veta var resten lämnas.
**Målgrupp:** kemi åk 4–6.
**Kärnmekanik:** en ritad behållare/scen och tre kort, ett rätt. Touch först, inga drag.
**Session:** 15 frågor i tre nivåer, cirka fem minuter.
**Belöning:** stjärnor per nivå och en slutrad ("Du kan märkena i hemmet!") som barnet kan berätta.
**Lgr22:** KE.4-6.1.8 "Vanliga kemikalier i hemmet. Deras användning och påverkan på miljön och
människan samt hur de är märkta och bör hanteras."
**iPad:** allt ritas i kod (SVG), ingen bildfil, 0 px scroll i alla fyra storlekar, tryckytor ≥ 64 px.

## Testplan (mätbar)
1. Alla 15 frågor har ett rätt kort som inte står i frågan – `node verify.cjs` mot handskrivet facit.
2. Varje mening appen säger har en mp3-fil; `grep -c speechSynthesis` = 0.
3. Hel runda spelbar med `Input.dispatchTouchEvent` till slutrutan.
4. Felvägen: fel 1 = ledtråd utan stjärnförlust, fel 2 = puls + rätt svar.
5. 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900; minsta tryckyta ≥ 44 px.
6. Kottens 80×80-hörn tomt i start, spel och slutruta.

## Utfall
Alla sex punkter uppfyllda; verify 154 kontroller 0 fel, hela rundan 15/15 spelad med äkta touch,
omtestad på driftsatt URL. Två fel hittade i testet: platssymbolerna ritades inte (korten saknade
platsnyckel) och korten blev 200 px höga i telefonläge (flex-grow) så sidan scrollade 172 px.
