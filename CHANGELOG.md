# Muutosloki

Yhteenveto repon muutoksista. Tarkat muutokset löytyvät commit-historiasta (`git log`).
Kaikki muutokset tehtiin 23.–28.12.2026.

## Pelit valikossa

**Porolento** (23.12., korjattu 24.12.)
- Lentopeli, jossa on viisi tarinakenttää, loputon lento ja oma musiikki kentittäin.
- Keräilyesineet, saavutukset (myös salaiset), tilastot ja satunnaiset salaiset artefaktit.
- Reen paja ja arvonimet, joiden kautta kerätyt paketit avaavat sisältöä.
- Takahuone, joka aukeaa tarinan läpäisystä. Varaosat kerätään lennoilta.

**Pukin paja** (23.12., korjattu 24.12.)
- Liukuhihnapeli, jossa on kuusi työpäivää ja ylityöt.
- Pipareilla ostettavat parannukset ja Muorin ovi.
- Pelin tallennus ja tapa, jolla lahjat tuovat pipareita muihin peleihin.

**Tonttutehdas** (24.12.)
- Mini-Factorio 8 x 10 ruudukolla, viisi pulmakenttää ja vapaa rakentelu.

**Piippuposti** (23.12.)
- Pakettien pudottelu savupiippuihin, viisi kylää ja Loputon yö.
- Kylät tuovat uutta yksi kerrallaan: tähtäin, toivotut paketit, tuuli, takkatulet ja kerrostalot.
- Tähdet, täysosumat, putket ja ennätys tallentuvat. Paketit erottaa myös kuviosta.

**Pukin talo** (24.12.)
- 2D-talo, jossa Pukki käyttää huonekaluja. Tarpeet ovat nälkä, uni, viihde ja joulumieli.
- Huonekalut ostetaan pipareilla ja myydään takaisin puolella hinnasta.

**Tonttukaupunki** (24.12.)
- Mökit ja neljä palvelua (leipomo, sauna, kirjasto ja tanssilava), kolme tasoa kussakin. Tapahtumat näkyvät muutamana rivinä kerrallaan.
- Kyläkuusi, 12 tonttua ja 14 tavoitetta. Jokaisella tontulla on neljä tarvetta ja lempipaikka.
- Tontut ystävystyvät, ja tyytymätön tonttu voi muuttaa pois ja palata myöhemmin.
- Pukin pajan lahjat tuovat kylään pipareita ja Porolennon paketit lahjoja tontuille. Pipareita kertyy vähän myös pelin ollessa kiinni.
- Yksi salaisuus, josta peli antaa vihjeen.
- Musiikkina oma sovitus sävelmästä O Tannenbaum.
- Tasapaino säädettiin automaattipelaajalla: kaikki tavoitteet veivät noin 24 minuuttia ilman pikakelausta. Oikea pelikokemus ja äänet ovat vielä kokeilematta.

**Muorin maatila** (24.12.)
- Hay Day -tyylinen tila Korvatunturilla: kahdeksan kasvia ja neljä eläintä. Kylvö ja sadonkorjuu tehdään pyyhkäisemällä.
- Leipomo, keittiö ja kutomo, joissa syntyy kymmenen jouluruokaa ja käsityötä. Tilaukset kylän väeltä tuovat kolikoita.
- Tavoitteena kymmenen herkun ja koristeen joulupöytä. Lopussa on yllätys.
- Joulupossut ovat lemmikkejä: ne tonkivat manteleita riisipuuroon, eikä niistä tehdä ruokaa.
- Sato kypsyy, vaikka peli olisi kiinni. Alussa keltaiset vihjeet neuvovat ensimmäiset vaiheet.
- Testattu 390 ja 360 px leveillä näytöillä, vajailla ja rikkinäisillä tallennuksilla sekä automaattipelaajalla, joka sai pöydän valmiiksi noin 1,5 tunnissa.
- Vielä tekemättä: vaakanäyttö (tila näkyy pienenä), porot ja jäkälä sekä aikojen ja hintojen viilaus.

**Tunturiretki** (24.12.)
- Leppoisa selviytymispeli ylhäältä: Pukki etsii tunturiin pudonnutta valoa. Laakso, metsä ja jäärinne ovat samalla kartalla, joka paljastuu sumusta.
- Käyttäjän päätökset: kun lämpö loppuu, Nappi hakee Pukin viimeiselle nuotiolle ja osa tavaroista jää hankeen. Kartta on aina sama. Peli on leppoisa, mutta pyry voi yllättää.
- Lämpö ja nälkä, nuotiot, laavut, jäkälätee ja kuuden paikan reppu. Lapaset, lyhty ja lumikengät auttavat eteenpäin. Vihollisia ei ole, ja susi on ystävä.
- Yhdeksän tavoitetta, viisi kirjettä, ensimmäinen valon palanen ja kolme salaisuutta.
- Ensimmäinen versio oli liian lyhyt: automaattipelaaja pääsi sen läpi kolmessa minuutissa. Siksi jäärinteelle lisättiin kolme merkkitulta, susi tarvitsee enemmän puolukoita ja kävelyä hidastettiin.
- Testattu 390 ja 360 px leveillä näytöillä, vaakanäytöllä sekä vajailla ja rikkinäisillä tallennuksilla. Automaattipelaaja pääsi läpi joka kerralla, noin 7–9 minuutissa. Ihmisen peliaika (arvio 15–20 min) on vielä kokeilematta.
- Vielä tekemättä: jääluola, huippu ja loput valon palaset, yhteydet muihin peleihin sekä kävelyvauhdin ja kylmyyden viilaus. Jatkon sisältöideat ovat TUNTURI-SISALTO.md:ssä, joka eroaa valmiista pelistä joissain kohdissa.

**Kelkkamäki** (24.12.)
- Yhden sormen mäenlaskua: napautus hyppää, pohjassa pitäminen tekee voltteja. Matkalla sytytetään lyhtyjä.
- Viisi mäkeä ja loputon mäki.
- Kymmenen kelkkaa, joilla on eri vauhti, hyppy ja pyörimisnopeus. Ne avautuvat saavutuksilla.
- Automaattipelaaja laski kaikki viisi mäkeä kaatumatta ja sytytti kaikki lyhdyt.

**Suksipeli** (24.12.)
- Temppuhyppyjä hyppyreistä. Lippu kertoo, montako volttia ja kierrettä toivotaan, ja pisteet tulevat tempuista ja laskusta.
- Yhdeksän rataa. Radoilla 4–9 on kullakin oma juju: peräkkäiset hyppyrit, voltin suunta, tuuli, kuutamon leijunta, kaamoksen pimeys ja suurmäki.
- Ohjaus muuttui pelikokemuksen perusteella:
  1. Ensin hyppy napauttamalla ja painikkeet Kyykky, Pyöri ja Kieri.
  2. Sitten iso Hyppää-nappi keskelle ja pyöriminen ruudun sivuilta. Sama painallus teki kahta asiaa, mikä oli sekavaa.
  3. Lumessa kieriminen vaihtui ilmassa tehtävään kierteeseen, jolle tuli omat napit.
  4. Lopuksi voltit jatkuviksi: Pukki pyörii niin kauan kuin reunaa pidetään pohjassa ja suoristuu, kun sormi irrotetaan.
- Vaikeus kasvaa hiljalleen: radat 1–5 pyytävät yhden tempun kerrallaan, ja voltti ja kierre yhdistetään ensimmäisen kerran radan 6 lopussa. Tähtirajat laskivat, ja vanhat ennätykset voivat tuoda lisää tähtiä.
- Automaattipelaaja pääsi kaikki radat läpi, myös tahallaan huonolla ajoituksella.
- Vielä tekemättä: loput 24 radasta ja yhteys joulukalenteriin.

**Mäkihyppy** (25.12.)
- Yksi suurmäki ja kolme hyppyä. Ponnistus ajoitetaan nokalle, ilmassa pidetään tasapaino ja lasku viimeistellään telemarkilla.
- Vauhtia rauhoitettiin ja ponnistusta helpotettiin pelikokemuksen perusteella (26.12.).
- Tuisku, Nappi ja Muori antavat tyylipisteet, mutta pituus ratkaisee.

**Big air** (26.12.)
- Yksi iso hyppyri ja kolme yritystä. Voltit, kierteet ja ote pitämällä nappia pohjassa.
- Temppukirja, johon mahtuu 24 temppua.
- Laajennus (27.12.): kuusi hyppyriä, joista jokainen tuo yhden uuden asian. Tuomarien toiveet, kolme erilaista otetta, voltti taaksepäin, lähtö takaperin, tuuli, leijunta ja 14 erikoistemppua.
- Pyöriminen muuttui portaattomaksi: peukalon paikka napilla kertoo suunnan ja nopeuden, eikä voltin suuntaa enää valita etukäteen. Puolikkaalla kierteellä voi laskeutua takaperin.
- Voltti ja kierre yhtä aikaa pyörivät nyt hitaammin, joten kaikkien nappien pitäminen pohjassa ei enää ole aina paras temppu.

**Maastohiihto** (26.12.)
- Hiihtokisa musiikin tahdissa: vasen ja oikea vuorotellen, ylämäki väsyttää ja alamäessä levätään.
- Viisi latua, Tuisku ja Nappi kilpakumppaneina.

**Porotalli** (26.12.)
- Ensimmäinen versio: Tuulipoika, Hilma ja Korppi, talli ja päivittäinen hoito (ruoka, lepo ja lämpö).
- Porojen haku: napautukset ohjaavat porot aitaukseen. Ensimmäinen haku tuo poron, seuraavat palasia. Uusi poro vaatii 10–20 palasta.
- Kolme rataa ja viisi automaattista kisaa: Naapurikisa, Pyrykisa, Revontulikisa, mäkinen Tunturikisa ja pitkä Järvikisa. Tulos riippuu valmistelusta.
- Viisi ominaisuutta (nopeus, ylämäki, kestävyys, alamäki, loppukiri) ja päivän harjoitus. Hoito täyttää nyt vain mittareita.
- Jokaisella porolla on luonne: karkuri, peesaaja, keulija tai sisupussi. Toisen takana säästää voimia, ja alamäki palauttaa niitä.
- Radan profiili ja vastustajien luonteet näkyvät ennen kisaa.
- Kolme uutta poroa: Routa (alamäet), Salama (loppukiri) ja harvinainen Aamu (tasaisen vahva). Uudet luonteet: laskija ja kirittäjä.
- Metsä ja tasot 27.12.: uusi haku, jossa porot piiloutuvat kuusten taakse, sekä Käpy, Sammal ja Havu. Kotona olevien porojen palaset nostavat tasoa 1–5, joka kultaa sarvenkärkiä ja nostaa ominaisuuksien kattoa.
- Porotallissa on nyt yhdeksän poroa.
- Elävä talli 27.12.: kaikki hoito ja harjoitus pelataan itse: ruokinta, harjaus, takka, nopeus, ylämäki, kestävyys, alamäki ja loppukiri. Odotusajat poistuivat, ja harjoitus väsyttää. Jokaisella porolla on herkku, ja hyvä hoito kerää ystävyyden sydämiä, joista poro oppii temppuja.
- Varusteet ja Ikuinen liiga 28.12.: poro saa kisaan yhden kuudesta varusteesta, ja osa niistä löytyy muista peleistä. Liigan joka kaudella on viisi arvottua rataa ja säätä (uutta: suojasää ja kova pakkanen), ja voitto vahvistaa vastustajia.
- Porojen haku 28.12.: kosketus kuunnellaan suoraan pelialueelta ja kahdella tavalla, sillä näpäytys ei toiminut kaikilla iPhoneilla (varmistamatta oikealla laitteella). Sormi näyttää, mistä napautetaan, ja laaksossa aika alkaa vasta ensimmäisestä napautuksesta.
- Mestaruussarja aukeaa, kun kaikki viisi kisaa on voitettu: kolme kovenevaa sarjaa, viisi kisaa kussakin, pisteet ja ruusukkeet. Sama poro ei saa juosta kahta kisaa peräkkäin.
- Päivärajat poistuivat: saman hoidon voi antaa uudelleen neljän ja harjoituksen viiden minuutin päästä.
- Ei lippuja eikä mitään rahalla ostettavaa.

**Lumipallolinko** (26.12.)
- Fysiikkapeli: pakkanen jäädytti tonttujen lumilinnajuhlat, ja jää halkaistaan lingolla. Veto taaksepäin ja irrotus heittää.
- Kymmenen linnaa ja kolme palloa. Lumipallo kaataa, jättipallo puskee läpi ja glögipallo sulattaa.
- Tähdet tulevat siitä, kuinka vähällä pallolla pärjää. Edellisen heiton jälki auttaa tähtäämään.
- Automaattipelaaja pääsi kaikki linnat läpi. Linnoja 3, 4, 7 ja 8 helpotettiin sen perusteella.
- Musiikkina omat sovitukset sävelmistä Jolly Old Saint Nicholas ja We Wish You a Merry Christmas.

**Tonttukoodi** (26.12.)
- Ohjelmointipulmia: korteista kootaan ohje, jota tontut noudattavat pimeässä tarkasti.
- 16 pulmaa: kulku, käännökset, lahjat, loitsut, jää ja kaksi tonttua samalla ohjeella. Loputon polku arpoo uusia pulmia.
- Ratkaisija tarkisti, että jokainen pulma aukeaa ja kolme tähteä on mahdollista. Tauolta saa vihjeen.
- Musiikkina omat sovitukset sävelmistä Tuiki, tuiki tähtönen ja Jolly Old Saint Nicholas.

**Joulukeittiö** (24.12.)
- Tilausten kokkaus Muorin tiskillä.

**Joulumarkkinat** (24.12.)
- Ostaminen ja myyminen, hinnat vaihtelevat kysynnän mukaan.

**Joulukalenteri** (24.12.)
- 24 luukkua. Neljä omaa minipeliä (eläinparit, kuvapalapeli, revontulirytmi ja kuusen koristelu), tehtäviä muissa peleissä ja tarina, joka etenee luukku kerrallaan.
- Tehtäväluukku avaa toisen pelin, ja sieltä palataan suoraan kalenteriin. Luukun 10 tehtävä on Joulukeittiössä.
- Avatut luukut tuovat pipareita Pukin taloon.

**Tonttukortit** (24.12.)
- Säännöt ja 15 korttia suunniteltiin ensin ja kokeiltiin simulaatiolla: kaksi konepelaajaa pelasi tuhansia pelejä. Suunnitelma on TONTTUKORTIT.md:ssä.
- Korttipeli kolmella polulla: hiiviskelijät, vartijat ja toiminnot. Kolme rikottua kilpeä voittaa.
- Viisi vastustajaa (Kanerva, Lumi, Nappi, Muori ja Pukki), joista jokainen avaa kortin. Lisäksi tähdet, pakan muokkaus ja vapaa peli.
- Yhdeksän korttia, jotka avautuvat muista peleistä: Nallevahti, Postitonttu, Joulupossu, Riisipuuro, Revontulet, Kanerva, Susi, Kelkkakyyti ja Suksitonttu. Kortteja on yhteensä 24.
- Tasapainotus: Pyryn hinta nousi neljästä viiteen ja Kelkkakyydin kolmesta neljään. Impi ei enää hiivi heti, koska se oli ylivoimainen.
- Korjattu jumi, joka tuli pakalla ilman halpoja tonttuja, ja lyhennetty polkujen merkki muotoon "ohi", jotta kaksi merkkiä mahtuu vierekkäin.
- Testattu 390 ja 360 px leveillä näytöillä, rikkinäisillä tallennuksilla ja automaattipelaajalla. Kanerva on helpoin (noin 93 % voittoja) ja Pukki vaikein (noin 40–45 %).
- Vielä tekemättä: vaikeuden viilaus pelikokemusten perusteella ja oma kortti Lumille.

## Muu projekti

- **Valikko:** pelit avautuvat iframeen, ja jokaisen pelin edistyminen tallentuu omaan tallennukseensa.
- **Varmuuskopiokoodi (24.12.):** valikosta saa koodin, jolla kaikkien pelien edistymisen voi siirtää toiseen laitteeseen. Palautuksen voi perua, ja vajaasta koodista tulee selvä ilmoitus.
- **Ohjeet:** CLAUDE.md kertoo rakenteen, tallennukset, tyylin, testauksen ja julkaisun.
- **Yhtäaikaiset keskustelut (24.12.):** CLAUDE.md neuvoo hakemaan uusimman `main`-haaran ja lukemaan artefaktin nykyisen valikon ennen päivitystä, jotta muiden pelit eivät jää alle.
- **Ideat:** IDEAT.md, ISOT-IDEAT.md, PELI-IDEAT.md, JOULUKAUPUNKI.md ja SUKSIPELI.md kokoavat ideat ja suunnitelmat.
- **Porotallin jatko (ideat, ei vielä toteutettu):** kokoelma PORO-TALLI.md:ssä. Sisältää arpajaiset, live-kisat, liigat ilman kattoa, valmentajat ja tavarat muista peleistä.
- **Arpajaiset (idea):** kolme lipputyyppiä, kolme arpaa ja useampia arpomiskertoja. Lippuja ei voi ostaa rahalla. Shard-systeemi korvaa takuun.
- **Joulukaupunki:** tonttulista (kerätyt tontut kevyillä bonuksilla), kylän perusta, pelien väliset toiminnot ja lore. Voittoehdot on kirjattu.
- **README:** päivitetty kuvaamaan valmiit pelit.
- **Yhdistäminen (24.12.):** Tonttukaupunki, Pukin talo ja Muorin maatila valmistuivat eri keskusteluissa samaan aikaan. Ne yhdistettiin samaan valikkoon, ja ohjeisiin kirjattiin, miten rinnakkaiset muutokset säilytetään.

## Avoimet asiat
- Tunturiretken, Joulukaupungin ja Lahjapiilon (Tonttukortit-pelin) jatkokehitys.
- Varmuuskopiokoodin kokeilu oikealla puhelimella. Koodi ottaa mukaan kaikki pelit automaattisesti tallennuksen nimen perusteella.
- Kelkkamäen ja Suksipelin ajoituksen tuntuma eri puhelimilla, ja näkyykö Kaamos-radalla tarpeeksi.
- GitHub Pages -julkaisu: tarkistettava puhelimella.

## Piirtovirheen korjaus (23.–24.12.)
- Kuva jäi kesken, jos peli päättyi juuri kimalteen sammuessa. Botti löysi virheen Piippupostia testatessa.
- Korjattu Piippupostiin, Pukin pajaan ja Porolentoon. Virhe toistettiin pajan ja Porolennon vanhoilla versioilla, eikä se enää tule korjatuilla.
- CLAUDE.md:n testausohjeeseen lisättiin kohta samasta virheestä.
- Vielä tarkistettava: Piippupostin vaikeus oikealla pelaajalla ja musiikki kuuntelemalla.

## Hionta (26.12.)
- Kaikki minipelit testattiin automaattisesti 360 ja 390 px leveillä näytöillä: ei virheitä, ei vaakasuuntaista ylivuotoa.
- Jokainen peli avautuu valikosta, lähettää valmis-viestin ja palaa kotinapista valikkoon.
- Tunturiretkeen lisättiin kotinappi pelin aikaiseen yläpalkkiin, kuten muissa peleissä.
- Tasapainon arvioitiin tuntuvan hyvältä pelatessa.

## Moninpeli (suunnitelma, 26.12.)
- **MONINPELI.md:** ensimmäinen vaihe on tulostaulu perheelle ja ystäville. Ei tilejä, ei chattia, kutsukoodilla liityttävä ryhmä.
- **Firebase valittu:** toimii GitHub Pages -sivulta ilman erillistä palvelinta.
- **FIREBASE-SUUNNITELMA.md:** projektin vaiheet, tietomalli, sääntöluonnos ja testit. Projektin luo pelaaja itse omalla Google-tilillä.
- **Moninpelin vaihe 2 (suunnitelma):** Joulukaupungin tulostaulu yhteenvetoluvuilla ja vierailut toisen ryhmän kylässä. Vierailu on vain katselua, ja lahjat ovat tunnelmaa. Kylä näkyy vierailuille vain, jos omistaja sallii. MONINPELI.md:ssä.

## Uudet ideat (26.12.)
- **Pakkasmetsä (idea, ei vielä toteutettu):** keräilypeli tunturin maastossa. Pelaaja tutustuu otuksiin ruokinnalla, eikä taistelua ole. Otukset ovat omia, eivätkä ne kopioi olemassa olevia pelejä. PELI-IDEAT.md:ssä.
- **Pakkasmetsä (suunnitelma):** PAKKASMETSA.md kokoaa alueet, otukset, tutustumisen, päivän kierron ja yhteydet muihin peleihin. Ensimmäinen versio on yksi alue ja kolme otusta. Ei taistelua.

## Tulostaulu (27.12.)
- Firebase-projekti `joulupukkipeli`: tietokanta EU:ssa (eur3), nimetön kirjautuminen ja tietoturvasäännöt (`firestore.rules`), joilla on 12 testiä (`test/`).
- Pelit julkaistaan myös osoitteeseen https://joulupukkipeli.web.app. Vain siellä valikossa näkyy Tulostaulu-nappi, sillä artefakti estää yhteydet ulos.
- Ryhmä luodaan tai siihen liitytään kahdeksan merkin kutsukoodilla tai -linkillä. Porolennon loputtoman lennon ennätys lähtee, kun pelistä palataan valikkoon. Pelitiedostoihin ei tarvinnut koskea.
- Tallennetaan vain nimimerkki ja ennätys. Ryhmästä poistuminen poistaa oman tuloksen.

## Profiilit ja vieraiden lista (27.12.)
- Tulostaulussa on kolme välilehteä: Kaikki, Ryhmä ja Profiili. Kaikkea voi edelleen pelata ilman kirjautumista.
- Vieraiden lista: kirjautumaton voi näyttää Porolennon ennätyksensä valmiista sanoista kootulla nimellä (esim. "Reipas Poro 42"), joten vapaata tekstiä ei näy kaikille.
- Google-kirjautuminen antaa profiilin: nimimerkki, Porolennon ennätys ja edistyminen kaikissa peleissä. Profiilit näkyvät vain kirjautuneille, ja heidän listallaan näkyvät myös vieraat merkittyinä.
- Nimetön tunnus liitetään Google-tiliin, joten ryhmä säilyy. Profiilin ja tilin voi poistaa. Säännöillä on 17 testiä.

## Suksipelin ratojen tulostaulut (27.12.)
- Jokaisen yhdeksän radan loppuruudussa on tulostaulu (vain osoitteessa joulupukkipeli.web.app). Kirjautumaton näkee vieraiden listan ja voi liittyä siihen valmiilla nimellä, kirjautunut näkee kirjautuneet ja vieraat yhdessä.
- Kirjautuessa vieraan ratatulokset siirtyvät kirjautuneiden listaan profiilin nimellä. Säännöillä on 21 testiä.
- Peli kysyy listan valikolta (`parent.joulutaulu`), joten Firebase-koodi on vain valikossa. Artefaktiin vietiin valikko ja Suksipeli: siellä lista ei näy, ja peli toimii kuten ennen.

## Julkaisu ja testaus (27.12.)
- Oma osoite päivitetään komennolla `firebase deploy --only hosting`. Ensimmäisessä julkaisussa mukaan meni myös `.git`-kansio. Se korjattiin heti `firebase.json`:n ignore-listalla. Repo on julkinen, joten mitään salaista ei paljastunut.
- Selaintestit ajettiin Playwrightilla emulaattoreita vasten (osoite `http://127.0.0.1:5000/?emu`): ryhmät 14 kohtaa, vieraat ja profiilit 24 kohtaa sekä Suksipelin radat 12 kohtaa. Lisäksi vieraslista ja ryhmät kokeiltiin oikeassa osoitteessa, ja testitiedot poistettiin. Oikeaa Google-kirjautumista ei voi testata automaattisesti.
- Windowsilla Firestore-emulaattori voi jäädä päälle ajon jälkeen ja varata portin 8080. Pysäytä silloin sen Java-prosessi.

- **Moninpeli, tunnistautuminen:** nykyinen tapa on Google-kirjautuminen tulostauluun. Tunnukseton pelaaminen nimimerkillä on suunnitelmissa myöhemmin, ja molemmat säilyvät toistaiseksi. MONINPELI.md:ssä.

## Kaksinpeli: Maastohiihto (27.12.)
- Maastohiihdon valikossa on Kaksinpeli (vain osoitteessa joulupukkipeli.web.app). Toinen luo kisan ja valitsee ladun, toinen liittyy kahdeksan merkin koodilla. Kolmas ei mahdu mukaan, eikä alkaneeseen kisaan voi liittyä.
- Lähtö on palvelimen kellon mukaan samalla hetkellä molemmissa puhelimissa. Toinen pelaaja hiihtää sinisessä takissa nimensä kanssa, ja maalissa näkyy kumpi voitti ja millä erolla.
- Jos toisen yhteys katkeaa, oma kisa jatkuu ja toinen jää paikalleen. Maalissa näkyy, jos toinen poistui. Luojan peruma kisa poistuu tietokannasta.
- Uusi Realtime Database EU:ssa (europe-west1) ja sen säännöt `database.rules.json` (8 testiä, yhteensä 29). Selaintesti kahdella selaimella meni läpi 17/17. Kahdella oikealla puhelimella ei ole vielä kokeiltu.

## Avoin aula ja Valmis-nappi (27.12.)
- Maastohiihdon Kaksinpelissä on nyt Pelaa nyt ja Luo peli. Pelaa nyt liittyy avoimeen aulaan, jossa on tilaa, tai avaa uuden satunnaisella ladulla. Luo peli antaa koodin kavereille.
- Kisaan mahtuu neljä. Aulassa jokainen painaa Valmis (ja voi perua), ja kisa alkaa, kun kaikki ovat valmiina ja hiihtäjiä on vähintään kaksi. Ennen lähtöä poistuneen paikka vapautuu muille.
- Muut hiihtäjät näkyvät radalla sinisinä, vihreinä ja violetteina, ja maalissa on sijoitustaulukko. Avoimessa aulassa näkyvät vain valmiista sanoista kootut nimet.
- Säännöt: pelaajapaikat `paikat/1–3` ja avointen aulojen luettelo `aulat`, 11 testiä (yhteensä 32). Selaintestit: aula neljällä selaimella 19/19 ja koodipeli 17/17.
- Käyttäjä kokeili kaksinpeliä oikeilla puhelimilla: toimii.

## Moninpeli: Mäkihyppy ja näkyvämpi paikka (28.12.)
- Kaksinpeli on nyt Moninpeli. Valikon ylin kortti Moninpeli avaa Maastohiihdon tai Mäkihypyn suoraan moninpeliin, ja kummankin pelin omassa valikossa Moninpeli on ensimmäinen nappi. Kortti ja napit näkyvät vain osoitteessa joulupukkipeli.web.app.
- Mäkihypyn moninpeli: 2–4 hyppääjää, kolme kierrosta. Jokainen hyppää vuorollaan, ja muut katsovat hypyn 1,5 sekunnin viiveellä. Tulostaulu näkyy jokaisen hypyn jälkeen. Tuuli on kaikille sama, ja poistunut ohitetaan.
- Verkossa kulkevat vain painallukset. Katsojan puhelin laskee hypyn itse, ja pituus ja pisteet tulevat hyppääjältä. Mäkihypyn laskenta etenee nyt aina 1/60 sekunnin askelin (`TICK`, `tik()`). Botti sai vanhalla ja uudella koodilla täsmälleen samat pisteet.
- Hiontaa: johtoviiva mäessä, lähtölaskennat vuoro-, odotus- ja tulosruuduissa, Poistu-nappi ei näytä pääpainikkeelta. Kisasta ei poistu vahingossa: talonappi on piilossa, Poistu kysyy varmistuksen, eikä takaisin-ele sulje peliä. Taustalla käynyttä hyppääjää odotetaan minuutti, ja pistetaulu pysyy kaikilla samana.
- Kisan loppu: pisin hyppy uusintana hidastettuna, palkintopalli mitaleineen ja kooste, jossa erikoispalkinnot paljastuvat yksi kerrallaan. Kisat, voitot ja mitalit tallentuvat (`mp`), ja ne näkyvät pelin valikossa ja voitot valikon kortissa.
- Botit: jos avoimeen aulaan ei tule ketään 20 sekunnissa, Tuisku ja Nappi hyppäävät kanssasi (nimissä merkintä botti). Tuisku saa kolmesta hypystä noin 330 pistettä ja Nappi noin 260.
- Kisoilla on pelin nimi (`peli`) ja siemen (`siemen`), ja hypyt tallentuvat kohtaan `hypyt`. Aulat eivät sekoitu pelien välillä. Säännöt: 2 uutta testiä, yhteensä 34. Selaintesti kolmella selaimella meni läpi: katsojat laskivat jokaisen hypyn samaksi kuin hyppääjä. Oikeilla puhelimilla ei ole vielä kokeiltu.

## Musiikki (27.12.)
- 23 uutta kappaletta kymmeneen peliin (musiikki/-kansio), tehty Suno-palvelulla. Varalla on koodilla tehty musiikki.
