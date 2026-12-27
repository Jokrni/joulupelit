# Kaksinpeli: kaksi puhelinta, sama peli, sama aika

Suunnitelma kahden pelaajan pelistä, jossa molemmat pelaavat yhtä aikaa omilla puhelimillaan. Se rakentuu moninpelin ensimmäisen vaiheen päälle (MONINPELI.md, FIREBASE-SUUNNITELMA.md).

**Tilanne 27.12.:** vaiheet 1–3 on tehty Maastohiihtoon. Suunnitelmasta poiketen:
- **Vain Firestore.** Realtime Databasea ei tarvittu: sijainti kulkee kerran sekunnissa, ja toinen hiihtäjä liukuu väliajat omaa vauhtiaan.
- **Oma koodi joka kisalle.** Ryhmää ei tarvita. Koodissa on kuusi merkkiä, ja sen voi lähettää myös linkkinä.
- **Yhteinen kello.** Puhelinten kellojen ero mitataan palvelimen avulla, joten lähtö on samalla hetkellä. Kisaa ei voi pysäyttää.
- **Katkos:** kaverin matkaa arvataan kolme sekuntia, sitten hän pysähtyy ruudulla. Kuuden sekunnin jälkeen peli kertoo, ettei yhteyttä ole. Kun yhteys palaa, sijainti oikenee.
- **Tähdet** tulevat vain yksinpelistä. Oma ennätysaika ja hiihdetyt metrit kertyvät myös kaksinpelissä.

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
- **Kustannus:** jokainen kisa kirjoittaa Firestoreen noin kerran sekunnissa pelaajaa kohti. Ilmaiskäytön päiväraja kannattaa tarkistaa Firebasen konsolista, jos kisoja on paljon.
- **Verkko:** reaaliaikainen peli ei toimi ilman yhteyttä. Yksinpeli toimii aina.

## Avoimet kysymykset
- Miltä viive tuntuu oikeassa verkossa kahdella puhelimella? (`SEND`, `GUESS` ja `LOST` Maastohiihdossa)
