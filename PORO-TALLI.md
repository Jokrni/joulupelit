# Porotalli: porokilpailut, hoito ja kokoelma

Tämä on suunnitelma isommasta porotallipelistä. Porojen hankinta tapahtuu porojen hakupelissä, shard-systeemissä ja arpajaisissa. Tiedosto on suunnitelma, ei pelin koodi. Ensimmäinen versio on valmis (`porotalli.html`). Uusin suunnitelma laajennuksesta on tiedostossa [POROMAAILMA.md](POROMAAILMA.md).

## Ydin
- Pelaaja johtaa porotallia. Tallissa valitaan yksi poro edustajaksi.
- **Kisa on automaattinen.** Pelaaja ei ohjaa poroa kisan aikana. Tulos riippuu valmistelusta: hoidosta, harjoittelusta ja varusteista.
- **Tavoite:** voittaa kausi ja saada mestaruus edustajalla.
- **Semi-reaaliaikaisuus:** valmistelu jatkuu, vaikka peli on kiinni. Porot kasvavat ja väsyvät ajan mukana.

## Porot
- Jokaisella porolla on nimi, vahvuus, nopeus, kestävyys ja mieliala.
- Kaksi poroa voi yhdistyä uudeksi porovasaksi, jolla on osia molemmista.
- Edustajan voi vaihtaa kauden aikana.

## Hoito
**Päivittäinen hoitosilmukka:** pelaaja valitsee 2–3 toimintoa päivässä, ja loput tehdään automaattisesti.
- **Ruokinta:** jäkälä ja vilja Muorin maatilalta. Ruoka täyttää nälkää ja antaa kestävyyttä.
- **Lepo:** tallin sänky palauttaa mielialaa ja väsymystä.
- **Lämpö:** tallin takka pitää porot lämpimänä pakkasella. Ilman lämpöä kestävyys laskee.
- **Harjoitus:** lyhyt tehtävä, kuten ylämäkijuoksu. Harjoitus kasvattaa yhtä ominaisuutta kerrallaan.
- **Viihde:** lelu tai kello nostaa mielialaa.
- **Keittiö:** kokin ruoat antavat hetkellisen lisävoiman ennen kisaa. Sen voi käyttää kerran.

**Esimerkkejä**
- Tuulipoika on nuori ja nälkäinen. Jäkälä nostaa sen kestävyyttä, ja ilman ruokaa se on väsyneempi seuraavassa kisassa.
- Hiljainen Hilma on väsynyt harjoituksesta. Sänky palauttaa mielialan, ja se on valmis kisaan seuraavana päivänä.
- Tallin takka sammuu pakkasyönä. Pelaaja sytyttää sen uudelleen, ja kestävyys palautuu.
- Vanha Korppi juoksee ylämäkeä: nopeus nousee, mutta väsymys kasvaa, joten seuraavaksi kannattaa levätä.

**Tallin tila**
- Talli paranee pipareilla tai kerätyillä tavaroilla: parempi lepopaikka, lämpimämpi takka tai laajempi laidun.
- Tallin tila ei muuta kisan sääntöjä, vaan antaa paremmat lähtöehdot.

**Kasvu ja väsymys**
- Nuoret porot oppivat nopeammin.
- Väsymys kertyy kisoista ja harjoituksista ja palautuu levossa.
- Porot eivät kuole. Liian väsynyt poro vain lepää eikä ole valmis kisaan.

**Hoitajat**
- Kylään muuttanut tonttu voi hoitaa tallin osan päivän hoidosta automaattisesti. Jokaisella hoitajalla on oma taitonsa.

## Porojen lähteet
- **Porojen haku (oma peli):** porot vaeltavat laitumella tai tunturissa. Pelaaja ohjaa ne napauttamalla aidatulle alueelle. Jokainen onnistunut haku tuo poron tai palasen. Ei vihollisia eikä kisaa.
- **Shard-systeemi:** jokaisella porolla on oma palanen, esim. "Tuulipojan kaulakello". Kymmenen palasta kokoaa poron talliin.
  - Duplikaatti muuttuu palaksi, joten mikään ei mene hukkaan.
  - Pelaaja valitsee, mihin palasia käyttää.
- **Arpajaiset:** katso alla.

## Arpajaiset
Arpajaiset ovat monivaiheinen arvonta, jossa käytetään kertyneitä lippuja. Lippuja ei voi ostaa rahalla, eikä niitä voi menettää.

- **Lipputyypit:** peruslippu jokaisesta voitetusta pelistä, hopealippu vaikeista tavoitteista ja kultalippu joulukalenterin luukusta.
- **Arvontatyypit:** peruslipun arpa (yleiset palkinnot), hopealipun arpa (harvinaiset korvat ja kellot) ja kultalipun arpa (vuoristoporo tai taikaporo).
- **Useammin:** lippuja voi käyttää yksi kerrallaan tai useita kerralla. Päivittäistä rajaa ei ole.
- **Palasten yhteys:** shard-systeemi takaa edistyksen, joten arpajaisiin ei tarvita erillistä takuuta.

## Kilpailut
Kaksi kisatyyppiä. Molemmat ovat automaattisia.

**Live-kisa (aikaikkuna)**
- Alkaa kiinteään aikaan, esim. klo 18, ja kestää pari minuuttia.
- Pelaaja voi seurata kisaa. Jos ei ehdi, tulos ilmestyy myöhemmin, eikä mitään menetetä. Uusinnan voi katsoa.
- Palkinto on hieman suurempi, mutta sitä ei saa ilman osallistumista.

**Ajaton kisa**
- Voi pelata milloin tahansa. Tulos tulee heti.
- Lyhyempi ja nopeampi, ja palkinto on pienempi. Useita kisoja voi pelata päivässä, kunhan porot jaksavat.

## Liigat
Molemmissa kisatyypeissä on omat liigansa, ja pelaaja nousee ylöspäin rajatta.

- **Liigatasot:** Lumiliiga, Huippuliiga ja Revontuliliiga, joilla kullakin on oma vaikeusaste.
- **Ikuinen liiga:** ylimmän nimetyn liigan jälkeen. Vaikeus kasvaa hitaasti joka kauden jälkeen, eikä huippua saavuteta.
- **Nousu:** live-kisoissa viikoittain, ajattomissa kauden lopussa. Paras neljännes nousee.
- **Lempeä pudotus:** heikoin neljännes siirtyy lepotasolle, josta pääsee takaisin. Mitään ei menetetä.
- **Palkinnot:** korkeammat liigat antavat parempia palkintoja, mutta eivät muuta sääntöjä.
- Live- ja ajattomien kisojen liigat ovat erillisiä.

## Kausi ja turnaukset
- Kausi koostuu kisoista eri maisemissa: laakso, metsä, jäärinne ja huippu.
- Sarjataulukko ja mestaruus kauden lopussa.
- Turnaus on lyhyt ja vaativa tapahtuma, jossa on vain parhaat porot.

## Yhteydet muihin peleihin
- Porot tulevat porojen hausta ja arpajaisista. Porolento voi tuoda Napin kaverin.
- Muorin maatila tuottaa ruokaa ja varusteita.
- Tonttukortit voivat kuvata porojen ominaisuuksia.
- Kylän tontut voivat hoitaa tallia.

## Lempeys
- Mitään ei osteta rahalla, eikä mitään menetetä.
- Kisat ja arpa ovat lempeitä: myöhästyminen ei haittaa, ja jokainen tavoite voidaan saavuttaa.
- Porot eivät kuole, eikä kisaan pakoteta.

## Ensimmäinen versio (valmis 26.12.)
- Kolme poroa, yksi talli, yksi rata ja kolme kisaa: Naapurikisa, Pyrykisa ja Revontulikisa.
- Hoito: ruokinta, lepo ja lämpö täyttävät mittareita. Saman hoidon voi antaa neljän minuutin välein.
- Mestaruussarja on valmis: kolme sarjaa, viisi kisaa pisteistä 10, 6, 3 ja 1. Vastustajat Vihuri, Jyry ja Kaiku vahvistuvat joka sarjassa.
- Harjoitus: viiden minuutin välein poroa kohti. Odotusta voidaan myöhemmin pidentää, jos porot kehittyvät liian nopeasti. Ominaisuudet ovat nopeus, ylämäki, kestävyys, alamäki ja loppukiri.
- Luonteet: Tuulipoika on karkuri, Hilma peesaaja ja Korppi sisupussi. Vastustajissa on myös keulijoita.
- Rytmin valintaa ennen kisaa harkittiin, mutta se jätettiin pois: se voisi olla ylivoimainen tai turha.
- Porojen haku: ensimmäinen onnistunut haku tuo Tuulipojan. Sen jälkeen haku ja kisat tuovat palasia, ja kymmenellä palasella Hilma tai Korppi muuttaa talliin. Pelaaja valitsee, kumman palasia kerää.
- Kun kaikki porot ovat kotona, palkinto on eväsjäkälää, joka virkistää väsyneen poron.
- Kisat ovat ajattomia, ja tulos riippuu ominaisuuksista, voinnista ja pienestä onnesta.
- Ei vielä: arpajaiset ja liput, live-kisat, liigat, valmentajat, porovasat ja tavarat muista peleistä.

## Idea: isompi porojoukko
- 12 poroa neljässä tokassa: Laakso (nopeus, porojen haku), Metsä (kestävyys, vaikeampi haku), Tunturi (mäet, kisat) ja Revontuli (erikoiset luonteet, arpajaiset ja vaikeat tavoitteet).
- Tallissa on ensin kolme karsinaa, myöhemmin kuusi. Muut porot odottavat laitumella.
- Tavallinen poro vaatii 10 palasta, harvinainen 20 ja tarunhohtoinen 30.
- Kotona olevan poron palaset nostavat sen tasoa (1–5), ja taso nostaa ominaisuuksien kattoa.
- Vasa perii toiselta vahvuuden ja toiselta luonteen.
- Mäkinen ja pitkä rata ovat valmiit (Tunturikisa ja Järvikisa). Myös Routa (laskija, 15 palasta), Salama (kirittäjä, 15) ja Aamu (keulija, 20) ovat pelissä. Seuraavaksi lisää poroja, kolme kerrallaan.

## Seuraava vaihe: kokoaminen toisessa keskustelussa
Tämä jakso kokoaa seuraavan vaiheen. Porot tulevat kohdasta 3, ei tästä.

**1. Porotalli muista peleistä (ei poroja)**
- Muista peleistä tulee tallille tavaroita ja hoitoa, ei poroja.
- Esimerkkejä: Muorin maatilan ruoka, Pukin talon sänky ja takka, Joulukeittiön ruoat.
- Porot tulevat kohdasta 3, eivät tästä.

**1b. Valmennusohjelma**
- Valmentajat ovat tontteja, ja he tuovat shardeja tai valmennusta.
- Valmennuksia ovat esim. lenkit (kestävyys), ruokavalio (kasvu) ja voimaharjoittelu (vahvuus).
- Valmennus on valittava päivittäin, kuten hoitosilmukka, ja se näkyy porojen ominaisuuksissa.

**2. Porokilpailut 100 % autonomisia**
- Kisa etenee kokonaan ilman pelaajan toimintaa. Tulos riippuu vain valmistelusta.
- Live- ja ajattomat kisat sekä liigat pysyvät ennallaan.

**3. Arpajaislippuja ja shardeja eri peleistä**
- Eri pelit antavat arpajaislippuja, ja osa antaa suoraan shardeja.
- Arpoja on useita, kuten peruslipun, hopealipun ja kultalipun arpa.
- Shardit ovat tärkein poroihin johtava tie.

**4. Arpajaispelit (yksi ensin)**
- Erillinen minipeli, josta saa shardeja. Ensimmäinen versio on yksi peli.
- Peli sopii arpojen väliin, ja se on lyhyt, esim. yksi minuutti.

## Myöhemmin: moninpeli
Moninpeli on suunniteltu myöhempään vaiheeseen. Yksinpelin versio pysyy ennallaan.
- **Porokisat pelaajia vastaan:** pelaajan poro kilpailee toisten pelaajien porojen kanssa. Kisa on edelleen automaattinen, joten kilpailu on valmistelun vertailua.
- **Liigat pelaajien välillä:** samat liigatasot, mutta sijoitukset tulevat oikeista pelaajista.
- **Tallikilpailu:** pelaajat voivat näyttää tallinsa, ja vertailu perustuu porojen ominaisuuksiin, ei rahaan.
- **Vaatimukset:** palvelin, tilit, tulosten tallennus ja moderointi. Kisojen pitää pysyä lempeinä, eikä pelaajia saa pakottaa kilpailemaan.

## Moninpelin vaatimukset (molemmat pelit)
- **Palvelin:** GitHub Pages toimii vain staattisille sivuille. Moninpeli tarvitsee tallennuksen ja tilit, joten se vaatii erillisen palvelun.
- **Tilit ja tietosuoja:** käyttäjät ja lapset on suojattava. Ei henkilötietoja ilman selkeää syytä, ja tilit voivat olla anonyymejä.
- **Moderointi:** lempeät säännöt ja tapa ilmoittaa ongelmista.
- **Yksinpelin pohja:** kaikki pelin tiedot pitää pystyä säilyttämään myös ilman verkkoa.
