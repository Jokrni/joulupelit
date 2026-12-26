# Muutosloki

Yhteenveto repon muutoksista. Tarkat muutokset löytyvät commit-historiasta (`git log`).
Kaikki muutokset tehtiin 23.–26.12.2026.

## Pelit valikossa

**Porolento** (23.12.)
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

**Piippuposti** (24.12.)
- Pakettien pudottelu savupiippuihin, viisi kylää ja Loputon yö.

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
- Selviytymispeli tunturilla: avoin mutta karsittu kartta, leiri, reseptit ja sää.
- Sisältösuunnitelma on omassa tiedostossaan (TUNTURI-SISALTO.md).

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

**Maastohiihto** (26.12.)
- Hiihtokisa musiikin tahdissa: vasen ja oikea vuorotellen, ylämäki väsyttää ja alamäessä levätään.
- Viisi latua, Tuisku ja Nappi kilpakumppaneina.

**Porotalli** (26.12.)
- Ensimmäinen versio: Tuulipoika, Hilma ja Korppi, talli ja päivittäinen hoito (ruoka, lepo ja lämpö).
- Porojen haku: napautukset ohjaavat porot aitaukseen. Ensimmäinen haku tuo poron, seuraavat palasia. Kymmenen palasta tuo uuden poron.
- Kolme rataa ja viisi automaattista kisaa: Naapurikisa, Pyrykisa, Revontulikisa, mäkinen Tunturikisa ja pitkä Järvikisa. Tulos riippuu valmistelusta.
- Viisi ominaisuutta (nopeus, ylämäki, kestävyys, alamäki, loppukiri) ja päivän harjoitus. Hoito täyttää nyt vain mittareita.
- Jokaisella porolla on luonne: karkuri, peesaaja, keulija tai sisupussi. Toisen takana säästää voimia, ja alamäki palauttaa niitä.
- Radan profiili ja vastustajien luonteet näkyvät ennen kisaa.
- Ei lippuja eikä mitään rahalla ostettavaa.

**Joulukeittiö** (24.12.)
- Tilausten kokkaus Muorin tiskillä.

**Joulumarkkinat** (24.12.)
- Ostaminen ja myyminen, hinnat vaihtelevat kysynnän mukaan.

**Joulukalenteri** (24.12.)
- 24 luukkua. Neljä omaa minipeliä (eläinparit, kuvapalapeli, revontulirytmi ja kuusen koristelu), tehtäviä muissa peleissä ja tarina, joka etenee luukku kerrallaan.
- Tehtäväluukku avaa toisen pelin, ja sieltä palataan suoraan kalenteriin. Luukun 10 tehtävä on Joulukeittiössä.
- Avatut luukut tuovat pipareita Pukin taloon.

**Tonttukortit** (24.12.)
- Korttipeli, jossa on 15 korttia, viisi vastustajaa ja pakan muokkaus.
- Kuusi korttia, jotka avautuvat muista peleistä.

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
