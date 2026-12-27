# Moninpeli: 2–4 puhelinta, sama peli, sama aika

Pelissä nimi on Moninpeli. Tiedoston nimi, koodi ja tietokannan polku käyttävät yhä sanaa kaksinpeli.

Suunnitelma kahden pelaajan pelistä, jossa molemmat pelaavat yhtä aikaa omilla puhelimillaan. Tiedosto on suunnitelma, ei pelin koodi. Se rakentuu moninpelin ensimmäisen vaiheen päälle (MONINPELI.md, FIREBASE-SUUNNITELMA.md): sama ryhmä ja sama kutsukoodi.

**Tilanne 27.12.:** vaiheet 1–3 on toteutettu Maastohiihtoon osoitteessa https://joulupukkipeli.web.app, ja mukaan voi tulla 2–4 hiihtäjää. Kaksinpelin valikossa on kaksi tapaa: **Pelaa nyt** vie avoimeen aulaan (tai avaa uuden), ja **Luo peli** antaa koodin kavereille (Liity koodilla). Aulassa jokainen painaa Valmis, ja kisa alkaa viiden sekunnin päästä, kun kaikki ovat valmiina, palvelimen kellon mukaan. Avoimessa aulassa voi olla tuntemattomia, joten siellä näkyvät vain valmiista sanoista kootut nimet. Realtime Database on EU:ssa (europe-west1), ja sen säännöt ovat tiedostossa `database.rules.json` (8 testiä). Tekninen kuvaus on CLAUDE.md:ssä.

## Tavoite
Kaksi pelaajaa liittyy samaan peliin kutsukoodilla. Molemmat näkevät toisen liikkeen reaaliajassa, ja lopuksi tulos on yhteinen.

## Ensimmäinen peli: Maastohiihto
Maastohiihto sopii ensimmäiseksi, koska sen rata on kiinteä ja rytmi on tärkeä.
- **Sama rata:** molemmilla on sama latu ja sama tahti. Tahtikello `S.b` pitää kisan samassa vauhdissa.
- **Kumpikin ohjaa itse:** napautukset (vasen ja oikea) tehdään paikallisesti, joten ohjaus ei kärsi viiveestä.
- **Mitä verkossa kulkee:** vain sijainti (matka radalla) muutaman kerran sekunnissa, ja toisen hiihtäjän näkee liukuvana. Ei napautuksia.
- **Lopputulos:** molemmat lähettävät oman aikansa, ja ruudulla näkyy kumpi voitti.

## Miten yhteys toimii
- **Yhdistäminen:** pelaaja A luo pelin ja saa kutsukoodin. Pelaaja B syöttää koodin ja liittyy.
- **Tietokanta:** Firestore riittää pelin aloitukseen ja tuloksiin. Jatkuva sijaintien päivitys tehdään Realtime Databasella, koska se on tarkoitettu tähän.
- **Viive:** sijainnit ovat hieman jäljessä, joten toisen hiihtäjä näytetään hieman arvioituna. Pieni viive ei muuta lopputulosta.
- **Katkos:** jos yhteys katkeaa kesken kisan, peli jatkuu omalla vauhdilla ja toisen sijainti jäätyy. Kun yhteys palaa, kisa jatkuu.

## Vaiheet
1. **Pelin aloitus ja tulos:** kaksi laitetta liittyy samaan huoneeseen ja lähettää lopputuloksen. Ei vielä sijaintia.
2. **Sijainnin näyttö:** toisen hiihtäjän sijainti näkyy reaaliajassa.
3. **Katkoksen käsittely:** jäädytys ja jatkuminen.
4. **Muut pelit:** Porotallin kisat ja myöhemmin mäkihyppy vuorotellen haasteena.

## Vuorottelu (haaste)
Vuorotellen pelaaminen säilyy erillisenä tapana. Sopii mäkihyppyyn, big airiin, kelkkamäkeen ja suksipeliin. Kumpikaan ei odota toista, ja tulos näkyy, kun toinen avaa pelin.

## Rajoitukset
- **Vilppi:** tulos lasketaan omalla laitteella, joten väärän tuloksen lähettäminen on mahdollista. Perhe- ja ystäväkäytössä se hyväksytään.
- **Kustannus:** Realtime Databasen ilmaiskäytön rajat ja hinnat on tarkistettava virallisesta lähteestä ennen käyttöönottoa.
- **Verkko:** reaaliaikainen peli ei toimi ilman yhteyttä. Yksinpeli toimii aina.

## Avoimet kysymykset (oletukset toteutuksessa)
- Pelaavatko pelaajat aina eri paikoista, vai myös samassa tilassa? **Oletus:** molemmat toimivat, sillä ääni ja ohjaus ovat kummankin omassa puhelimessa.
- Kuinka monta sekuntia viive saa olla ennen kuin sijainti näytetään arvioituna? **Oletus:** sijainti arvioidaan aina päivitysten välissä, enintään 1,5 sekuntia eteenpäin. Kolmen sekunnin hiljaisuus on katkos, ja nimen perään tulee "yhteys katkesi".
- Lasketaanko kaksinpeli tähtiin? **Oletus:** ei. Kilometrit ja potkut lasketaan tilastoihin.
