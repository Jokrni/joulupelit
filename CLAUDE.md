# Joulupelit

Suomenkielisiä joulupelejä puhelimen selaimeen. Käyttäjä kehittää projektia puhelimella: vastaa suomeksi, lyhyesti ja ilman turhaa jargonia.

## Rakenne
- `index.html`: pelivalikko. Avaa pelin iframeen, jonka nimi on `joulupeli`.
- `porolento.html`: lentopeli (tarina, loputon lento, kokoelma, saavutukset, reen paja, takahuone, arvonimet, tilastot).
- `paja.html`: Pukin paja, liukuhihnapeli (päivät 19.–24.12., ylityöt, parannukset).
- `tonttutehdas.html`: Tonttutehdas, mini-Factorio 8 x 10 ruudukolla (viisi pulmakenttää `LEVELS`-listassa, niiden jälkeen vapaa rakentelu `FREE`: toiveet `WISHES`-listassa ja `wishAt()`-funktiossa).
- `piippuposti.html`: Piippuposti, pakettien pudottelu savupiippuihin (viisi kylää, Loputon yö).
- `maatila.html`: Muorin maatila, Hay Day -tyylinen tila (kasvit, eläimet, leipomo, keittiö, kutomo, tilaukset, joulupöytä). Kaikki sisältö on `ITEMS`-, `ANIMALS`-, `SHOPS`- ja `TABLE`-listoissa.
- `joulukeittio.html`: Joulukeittiö, tilausten kokkausta (kuusi iltaa `LEVELS`-listassa, Loputon ilta, reseptit `DISHES`-listassa, parannukset `UPS`-listassa). Mikään resepti ei saa olla toisen alku. Ruokien ja hahmojen piirrokset ovat samat kuin maatilalla.
- `tonttukortit.html`: Tonttukortit, korttipeli kolmella polulla (24 korttia `CARDS`-listassa, niistä yhdeksän avautuu muista peleistä `GUESTS`-listan ehdoilla, viisi vastustajaa ja niiden pakat `FOES`-listassa, vapaa peli). Säännöt ovat `sneak()`- ja `act()`-funktioissa, ja sama koodi palvelee peliä ja tietokoneen harkintaa (`think()`). Suunnitelma: `TONTTUKORTIT.md`.
- `joulumarkkinat.html`: Joulumarkkinat, vuoropohjainen kauppapeli (viisi viikkoa `LEVELS`-listassa, Suurmarkkinat `GRAND`, torit ja hintakertoimet `PLACES`-listassa, tavarat `GOODS`-listassa). Myyntihinta on aina alle ostohinnan, ettei samalla torilla voi tienata. Jokainen läpäisty viikko lisää musiikkiin soittimen.
- `pukintalo.html`: Pukin talo (`GAMES`-listassa `talo`), 2D-leikkauskuva talosta. Pukki käyttää huonekaluja, jotka ostetaan pipareilla. Sen tarpeet ovat nälkä, uni, viihde ja joulumieli.
- `tonttukaupunki.html`: Tonttukaupunki, kylänrakennus (12 paikkaa, 12 tonttua, neljä tarvetta, 14 tavoitetta `GOALS`-listassa).
- `tunturiretki.html`: Tunturiretki, selviytymispeli ylhäältä (lämpö, nälkä, nuotiot, pyry; laakso, metsä ja jäärinne samalla kartalla, yhdeksän tavoitetta `goals()`-funktiossa, kolme salaisuutta `SECRETS`-listassa).
- `kelkkamaki.html`: Kelkkamäki, yhden napautuksen mäenlasku (viisi mäkeä `LEVELS`-listassa, loputon mäki, kymmenen kelkkaa `SLEDS`-listassa: kertoimet vauhdille, hypylle ja volteille sekä avautumisehto). Mäki syntyy siemenluvusta, joten säätöjen muutos muuttaa myös esteiden paikkoja: aja botti uudelleen.
- `suksipeli.html`: Suksipeli, temppuhyppyjä sivusta (yhdeksän rataa `LEVELS`-listassa: hyppyrit, toivotut voltit ja kierteet, voltin suunta, tuuli, painovoima, pimeys). Iso Hyppää-nappi keskellä, pieni Kyykky vasemmalla. Ruudun reuna pohjassa pyörittää voltteja jatkuvasti siihen suuntaan, ja irrotuksen jälkeen Pukki suoristuu hitaasti (`HELP`). Kaksi Kierre-nappia tekevät kierteen pystyakselin ympäri, myös voltin aikana. Yksi nappi, yksi tehtävä. Suunnitelma ja jatkoideat: `SUKSIPELI.md`.
- `makihyppy.html`: Mäkihyppy, kolme hyppyä suurmäestä, pituus ratkaisee (mäet `HILLS`-listassa: K-piste, koko, tuuli ja puuskat kierroksittain, tähtirajat). Iso nappi on vuorollaan Lähde, Ponnista ja Telemark, sivunapit nojaavat eteen ja taakse. Lennon kaava on `fly()`-funktiossa, ja sama koodi ennustaa laskukohdan (`eta()`). `RATE` on pelin nopeus ja `SLOW` hidastus hyppyrin nokalla.
- `bigair.html`: Big air, temppuhyppyjä isoista hyppyreistä (kuusi hyppyriä `HILLS`-listassa, joista jokainen opettaa yhden uuden asian: perushyppy, tuomarien toiveet, takavoltti ja tuuli, takaperin lähtö, leijunta, finaali neljällä hypyllä). Voltti ja Kierre pyörivät nappi pohjassa, yhtä aikaa hitaammin (`MIXED`, muuten kaikki napit pohjassa voittaa aina). Iso nappi on Lähde, Ponnista ja Ote, ja otteen laji (`GRABS`) riippuu siitä, pyöriikö voltti, kierre vai ei kumpikaan. Voltin suunta ja lähtöasento valitaan ennen lähtöä omista napeista (`plan()`). Toiveet ovat `ASKS`-listassa ja 12 erikoistemppua `FEATS`-listassa. Tuisku antaa pisteet volteista, Nappi kierteistä ja Muori laskusta ja otteista. Sama temppu uudestaan antaa puolet (`same()`). Temppukirjassa on lisäksi 24 yhdistelmää (0–4 volttia ja 0–4 kierrettä).
- `maastohiihto.html`: Maastohiihto, rytmipeli ja kilpailu (viisi latua `LEVELS`-listassa: tahti `bpm`, maasto ja mutkat `seg`, mehupisteet, Tuiskun aika `two` ja Napin aika `three`). Vasen ja Oikea vuorotellen musiikin tahdissa, laskuissa levätään. Tahtikello `S.b` ohjaa myös musiikkia, `S.t` on kisa-aika, ja `S.off` tottuu pelaajan viiveeseen. Liike on `glide()`- ja `kick()`-funktioissa, ja Tuisku ja Nappi käyttävät samoja.
- `porotalli.html`: Porotalli (kuusi poroa `DEER`-listassa, `need` = palasia talliin, viisi ominaisuutta `STATS`, luonteet `NATURE`, hoidot `CARE`-listassa ja niiden odotusaika `COOL`, harjoitus `train()` ja sen odotusaika `REPEAT`, kolme rataa `TRACKS` ja viisi kisaa `RACES`-listassa, `need` = mikä kisa avaa tämän). Mestaruussarja: kolme sarjaa `CUPS`-listassa (`lift` = vastustajien lisävoima), vastustajat `RIVALS`, pisteet `POINTS` ja kisojen järjestys `TOUR`. Kisa lasketaan kerralla valmiiksi `sim()`-funktiossa, tulos tallentuu heti, ja ruutu näyttää sen tallenteena. Sama funktio tekee ennusteen (`odds()`). Porojen haku on samassa tiedostossa (`stepHunt()`). Palasista ja uusista poroista vastaavat `gain()` ja `join()`. Suunnitelma: `PORO-TALLI.md`, laajennus: `POROMAAILMA.md`.
- `lumipallolinko.html`: Lumipallolinko, fysiikkapeli (kymmenen linnaa `LEVELS`-listassa: palikat `bits`, pallot `balls`, tähtiraja `par`; kolme palloa `BALLS`-listassa). Veto taaksepäin ja irrotus heittää. Oma fysiikkamoottori on `physics()`-funktiossa: palikat nukkuvat, kunnes pallo osuu. Lumi murenee, jää säröilee ja aukeaa, hirsi ja kallio kestävät. Jos säädät painoja tai voimia, tarkista automaattipelaajalla, että linnat pysyvät pystyssä ennen heittoa ja että ne pääsee läpi.
- `tonttukoodi.html`: Tonttukoodi, ohjelmointipulmia (16 pulmaa `LEVELS`-listassa, Loputon polku `invent()`-funktiossa). Kortit ovat Askel, Vasen, Oikea, Nosta ja Loitsu (aliohjelma, joka saa lausua itsensä). Säännöt ovat `act()`- ja `trace()`-funktioissa, ja sama koodi palvelee peliä, ratkaisijaa (`shortest()`) ja arvontaa. `par` on kolmen tähden korttimäärä: tarkista ratkaisijalla, että se on saavutettavissa niillä keinoilla, jotka on jo opetettu.
- `kalenteri.html`: Joulukalenteri. 24 luukkua `DAYS`-listassa: eläinparit, kuvapalapeli, revontulirytmi, kuusen koristelu ja tehtävät muissa peleissä (`GOALS`). Avaa toisen pelin viestillä `avaa-<peli>`, ja valikko palaa siitä takaisin kalenteriin.
- `*.jpg`: valikon kuvat pelien omasta grafiikasta, 840 x 480.
- Tulostaulu (`index.html`, `firestore.rules`, `firebase.json`, testit `test/`): Firebase-projekti `joulupukkipeli`. Näkyy vain osoitteessa https://joulupukkipeli.web.app (`BOARD`), sillä artefakti estää yhteydet ulos. Kaikkea voi pelata ilman kirjautumista. Välilehdet: Kaikki (vieraiden lista `vieraat`, nimi valmiista sanoista `VIERAS`; Google-kirjautuneille myös profiilit `profiilit`, joissa nimimerkki, Porolennon ennätys ja edistyminen `EDISTYS`), Ryhmä (kutsukoodi) ja Profiili (Google-kirjautuminen: nimetön tunnus liitetään tiliin, ja ryhmän jäsenyys siirtyy tunnuksen vaihtuessa, `vaihdaTunnus()`). Valikko lähettää ennätyksen ja edistymisen aina, kun pelistä palataan (`laheta()`), joten pelit eivät tiedä tulostaulusta. `VIERAS`-sanat ja `EDISTYS`-avaimet ovat myös säännöissä: muuta molemmat. Uusi peli ryhmän tulostauluun: sääntöjen `peli in [...]`, testit ja `laheta()`.
- Ratojen tulostaulut pelin loppuruudussa (nyt Suksipeli): peli kutsuu `parent.joulutaulu({peli, rata})` vasta tallennettuaan tuloksen ja piirtää palautetun listan (`taulu()` ja `piirraTaulu()` Suksipelissä). Valikko lähettää ennätykset pelin omasta tallennuksesta (`RADAT`, `ratoihin()`): vieraat listaan `radat/<peli>_<rata>/vieraat`, kirjautuneet profiilin nimellä listaan `kirjautuneet`. Vieras näkee vain vieraat, kirjautunut molemmat. Isompi tulos on parempi. Uusi peli: lisää se `RADAT`-listaan, sääntöjen `rataOk()`-ehtoon ja testeihin, ja lisää loppuruutuun samat kaksi funktiota. Artefaktissa `joulutaulu` puuttuu, joten lista ei näy. Paikallinen testi emulaattoreilla: `firebase emulators:exec --only auth,firestore,hosting ...` ja osoite `http://127.0.0.1:5000/?emu`.

Jokainen peli on yksi itsenäinen HTML-tiedosto: ei koontivaihetta, kirjastoja eikä minifiointia. Säädöt ovat tiedoston alussa. Grafiikka piirretään canvasille ja äänet syntetisoidaan Web Audiolla.

## Uusi peli
1. Tee `peli.html` ja lisää se `index.html`:n `GAMES`-listaan sekä kortti ja kuva valikkoon.
2. Kun `window.name === 'joulupeli'`, peli hakee keskeytyneen tilan kutsulla `parent.takeData?.()` ja lähettää sitten viestin `peli-valmis`. Talokuvake lähettää viestin `peli-valikko`.
3. Peli tarjoaa `window.snap()`, joka palauttaa keskeneräisen tilan pelkkänä JSONina.
4. Nimeä tallennus muotoon `<peli>-peli` ja lisää peli `index.html`:n `NAMES`-listaan, niin se tulee mukaan varmuuskopioon.
5. Lisää korttiin edistymisteksti `stats()`-funktiossa.
6. Lisää peli README.md:hen, tämän tiedoston Rakenne- ja Tallennukset-kohtiin ja IDEAT.md:n Valmiina-listaan.

## Tallennukset: älä riko
Edistyminen on pelaajan localStoragessa. Älä muuta näitä avaimia äläkä niissä olevia id-arvoja. Uudet kentät saavat oletusarvon, ja vanhan tallennuksen pitää aina latautua.
- Porolento: `porolento-best`, `porolento-tarina`, `porolento-kokoelma`, `porolento-artefaktit`, `porolento-saavutukset` (myös tilastot), `porolento-paja` (myös varusteet)
- Pukin paja: `paja-peli`. Porolento lukee siitä `made`-luvun Matkanallea varten.
- Tonttutehdas: `tonttutehdas-peli` (`stars`, `belts` = paras hihnamäärä, `lay` = kenttien rakennelmat, vapaan avain `vapaa`, `free` = täytetyt toiveet ja ennätysteho, `made`). Rakennelma viittaa ruutuihin ja koneiden id-arvoihin, joten kentän esteiden siirto voi pudottaa siitä osia.
- Piippuposti: `piippuposti-peli` (`stars`, `best` = Loputtoman yön ennätys, `made`, `bull` = täysosumat)
- Muorin maatila: `maatila-peli` (`inv`, `plots`, `animals`, `shops`, `orders`, `table`, `did`). Ajat ovat kellonaikoja sekunteina, joten sato kypsyy pelin ollessa kiinni. Valikon `stats()` toistaa `TABLE`-määrät: muuta molemmat.
- Joulukeittiö: `joulukeittio-peli` (`stars`, `coins`, `up` = parannukset, `made` = annokset, `best` = Loputtoman illan ennätys, `dish` ja `perf` = tarjoillut ja juuri sopivat annokset ruoan id:n mukaan). Peli lukee maatilan `made`-luvun (korit) ja Pukin talon `it`-listan (uuni antaa lisää pipareita).
- Tonttukortit: `tonttukortit-peli` (`stars` = tähdet vastustajien järjestyksessä, avaavat myös kortit; `deck` = pakan kymmenen kortin id-arvot, `wins`, `stops` = pysäytetyt hiiviskelijät, `streak` ja `best` = vapaan pelin putki, `own` = muista peleistä saadut kortit, jotka jäävät pysyvästi). Peli lukee pajan, Piippupostin ja Joulukeittiön `made`-luvut, maatilan `sent`-luvun, Porolennon `st.gifts`-luvun, Tonttukaupungin `elves`-listan, Tunturiretken `g`-, Kelkkamäen `lit`- ja Suksipelin `spins`-luvun. Uudet kortit ja vastustajat lisätään listojen loppuun.
- Joulumarkkinat: `joulumarkkinat-peli` (`stars`, `best` = Suurmarkkinoiden ennätys, `made` = myydyt tavarat, `earn` = tienatut kolikot, `run` = kesken oleva viikko, jossa on torien ja tavaroiden id-arvoja). Peli lukee maatilan `made`-luvun ja Tonttukaupungin `elves`-listan (tuliaisia rekeen).
- Pukin talo: `talo-peli` (`w` = piparit, `it` = kuusi paikkaa huonekaluille, `nd` = tarpeet, `kal` = kalenterin luukut, joista piparit on jo saatu, `ts` = tallennushetki)
- Tonttukaupunki: `tonttukaupunki-peli` (koko kylän tila). Talojen ja tonttujen id-arvot sekä tonttien ja tavoitteiden järjestys ovat tallennuksessa. Kylä lukee pajan `made`-luvun (piparit) ja Porolennon `st.gifts`-luvun (lahjat), ja `seen` muistaa, mitä on jo tuotu.
- Joulukalenteri: `kalenteri-peli` (`done` = avatut luukut, `base` = tehtävien lähtöluvut). Pukin talo lukee `done`-listan.
- Tunturiretki: `tunturi-peli` (koko retken tila, `g` = tehdyt tavoitteet, `seen` = tutkittu kartta, `sec` = salaisuudet). Kartta syntyy siemenluvusta, ja tallennus viittaa sen ruutuihin ja tavaroiden järjestykseen (`picked`): älä muuta siementä, kokoa, `P`-paikkoja tai satunnaislukujen järjestystä. Uudet alueet lisätään niin, että vanha kartta pysyy samana.
- Kelkkamäki: `kelkka-peli` (`stars`, `best` = loputtoman ennätys metreinä, `lit` = sytytetyt lyhdyt, `flips`, `dbl` = tuplavoltit, `full` = mäet kaikilla lyhdyillä, `clean` = kaatumatta lasketut mäet, `sled` ja `seen` = kelkkojen id-arvoja)
- Suksipeli: `suksi-peli` (`stars` ja `best` ratojen järjestyksessä, `spins` = voltit, `twists` = kierteet, `rolls` = vanha, ei käytössä). Uudet radat lisätään listan loppuun.
- Mäkihyppy: `makihyppy-peli` (`stars`, `best` = paras kisa pisteinä ja `far` = pisin pystyssä pysynyt lento metreinä, kaikki mäkien järjestyksessä; `made` = hypyt, `tele` = onnistuneet telemarkit). Uudet mäet lisätään listan loppuun.
- Big air: `bigair-peli` (`stars`, `best` = paras kisa ja `top` = paras hyppy hyppyrien järjestyksessä, `made` = hypyt, `book` = tehdyt temput muodossa `v2k1`, `feat` = tehtyjen erikoistemppujen id-arvot). Uudet hyppyrit lisätään listan loppuun.
- Maastohiihto: `hiihto-peli` (`stars` ja `best` = paras aika sekunteina latujen järjestyksessä, `made` = kisat, `perf` = täydelliset potkut, `far` = hiihdetyt metrit). Uudet ladut lisätään listan loppuun.
- Porotalli: `porotalli-peli` (`deer` = kotona olevat porot id:n mukaan: `s` = nopeus, ylämäki, kestävyys, alamäki ja loppukiri tässä järjestyksessä (vanhoissa vain kolme ensimmäistä), `food`, `rest`, `warm`, `cd` = hoitojen ja harjoituksen (`train`) kellonajat millisekunteina (`day`, `tr` ja `used` = vanhoja, ei käytössä); `bits` = palaset, `pick` = edustaja, `aim` = kenen palasia kerätään, `stars` kisojen järjestyksessä, `made`, `wins`, `hunts`, `moss` = eväsjäkälä, `last` = vielä katsomaton tulos, `cup` = kesken oleva mestaruussarja (`n` = sarja, `at` = juostut kisat, `pts` ja `fin` = pisteet ja viime kisan sijat, oma talli viimeisenä, `who` = viimeksi juossut poro), `cups` = sarjojen tähdet järjestyksessä, `ts` = kellonaika millisekunteina). Porot lepäävät myös pelin ollessa kiinni. Uudet porot, kisat ja sarjat lisätään listojen loppuun.
- Lumipallolinko: `lumipallolinko-peli` (`stars` ja `best` = vähiten palloja linnojen järjestyksessä, `made` = läpäistyt linnat, `free` = halkaistut jäät). Uudet linnat lisätään listan loppuun.
- Tonttukoodi: `tonttukoodi-peli` (`stars` ja `best` = vähiten kortteja pulmien järjestyksessä, `made` = ratkaisut, `trail` = Loputtoman polun pulmat, `fast` = nopea kulku päällä). Uudet pulmat lisätään listan loppuun.
- Tulostaulu: `tulostaulu` (`ryhma` = kutsukoodi, `nimi` = ryhmän nimi, `nick`, `sent` = ryhmään viimeksi lähetetty ennätys, `vieras` = {`nimi`, `on`, `sent`}, `google`, `pnick` = profiilin nimimerkki, `rsent` = radoille viimeksi lähetetyt tulokset muodossa `suksipeli_0`). Laitekohtainen, ei mukana varmuuskopiossa.
- Varmuuskopiokoodi (`JOULU1.<g|p>.<tarkiste>.<sisältö>`, `index.html`) sisältää kaikki yllä olevat avaimet. Vanhojen koodien pitää aina kelvata.

## Maailma ja tyyli
- Nappi on poro, Tuisku tonttu. Pukki on juonessa mukana, mutta Muori ei saa tietää takahuoneesta ("Hys, Muori...").
- Muru on hiiri, joka paljastuu vasta kalenterin viimeisestä luukusta. Älä mainitse sitä muualla ennen sitä.
- Maatilan joulupossut ovat lemmikkejä: ne tonkivat manteleita, eikä niistä tehdä ruokaa.
- Sävy on lämmin ja leikkisä. Älä arvaa hahmojen sukupuolta.
- Fontti Grandstander, litteät muodot, valkoinen paneeli ja punainen pääpainike. Ei emojeja peleissä.
- Vain vapaita sävelmiä, omat sovitukset.
- Kaikki ääni kulkee jokaisessa pelissä `mix()`-kanavan läpi (kompressori ja rajoitin), ei suoraan `ac.destination`iin. `LOUD` on pelin voimakkuus: säädä se niin, että peli soi noin tasolla -22 LUFS, kuten muutkin.
- Salaisuuksista annetaan pelissä vihje. Kerro ratkaisu käyttäjälle vasta, jos hän pyytää.

## Testaus
- Avaa palvelimen kautta (`python3 -m http.server`), sillä valikon iframe ei toimi `file://`-osoitteessa kunnolla.
- Testaa Playwrightilla koot 390 x 760 ja 360 x 640: ei sivuttaista ylivuotoa, ei konsolivirheitä, valikko, peli ja paluu valikkoon.
- Pelin muuttujat ovat lohkon sisällä. Simulointia varten tee väliaikainen kopio, johon lisäät `window`-funktion.
- Aja tasapainomuutoksille automaattipelaaja ja varmista, että kentät pääsee läpi ja jokaisen saavutuksen voi saada.
- Kokeile myös vanhalla tallennuksella.
- Kokeile myös pelin päättymistä kesken tehosteen. Rajaa kutistuvien ympyröiden säde nollaan (`Math.max(0, ...)`), sillä negatiivinen säde kaataa piirron.

## Julkaisu
- Pelejä tehdään useassa keskustelussa yhtä aikaa. Hae uusin `main` ennen aloitusta ja uudelleen ennen vientiä, ja säilytä muiden muutokset.
- Vie muutokset `main`-haaraan pienin, suomenkielisin commitein.
- Peli on myös Claude-artefaktina: https://claude.ai/artifact/3ZUFEUZtwuhZb1wA4C1oqq. Päivitä se samaan osoitteeseen, älä luo uutta. Lähetä vain muuttuneet tiedostot. Lue sen nykyinen `index.html` ensin ja lisää omat rivisi siihen, sillä se voi olla uudempi kuin `main`. MD-tiedostoja ei viedä sinne.
- Kun peli valmistuu, päivitä samalla `README.md`, `IDEAT.md` ja tämän tiedoston rakenne- ja tallennuslistat.
- Oma osoite: `firebase deploy --only hosting` (MD-tiedostot, testit ja `.git` jäävät pois, ks. `firebase.json`). Säännöt: `firebase deploy --only firestore:rules`, aja testit ensin.
- Repo on julkinen: ei henkilötietoja eikä avaimia. Firebasen web-asetukset (`FB` valikossa) ovat julkisia tietoja, eivät salaisuuksia.
