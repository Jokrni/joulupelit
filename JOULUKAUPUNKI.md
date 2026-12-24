# Joulukaupunki: kaupunkirakentelu (Theotown / Cities Skylines -tyylinen)

Tämä on suunnitelma isommasta kaupunkipelistä. Tonttukaupunki (IDEAT.md, kohta 3) on tämän pienin versio, ja sen tarpeet ja palvelut ovat tässä mukana. Tiedosto on suunnitelma, ei pelin koodi.

## Idea
Pukki perustaa kaupungin, johon tontut tulevat asumaan. Pelaaja rakentaa tiet, asuinalueet, palvelut ja työpaikat, ja kaupunki kasvaa. Tavoite on saada tontut viihtymään ja kaupunki juhlimaan joulua.

## Pelin rakenne
- **Ruudukko:** kaupunki on ruudukko, joka alkaa 8 x 8 ruudusta ja laajenee, kun asukkaita tulee. Maksimikoko on 16 x 16.
- **Tiet:** vedetään sormella, kuten Tonttutehtaan hihnat. Tiet yhdistävät alueet.
- **Vyöhykkeet:** asuin-, palvelu- ja teollisuusalue. Alue täyttyy, kun tie on yhteydessä ja palvelut riittävät.
- **Rakennukset:** talot, kauppa, leipomo, kirjasto, sauna, kuusi ja kehräämö. Jokainen palvelu vaikuttaa ympäröiviin ruutuihin.
- **Kolme mittaria:** tyytyväisyys, rahat (piparit) ja joulumieli. Kun joulumieli on täynnä, kaupungissa on juhla.

## Tontut
- Jokaisella tontulla on nimi, neljä tarvetta (lepo, ruoka, seura, joulumieli) ja työpaikka.
- Tontut muuttavat kaupunkiin, kun asuntoja ja palveluita on tarpeeksi. Jos tarpeet eivät täyty, tontut lähtevät. Kukaan ei kuole.
- Tapahtumat näkyvät muutamana rivinä kerrallaan, esim. "Pärtti löysi työpaikan leipomosta".

## Talous ja resurssit
- **Piparit** tulevat leipomosta ja kaupasta. Niillä rakennetaan.
- **Lahjat** tulevat Pukin pajasta ja Porolennosta, kuten nyt.
- **Puu ja kivi** tulevat tunturiretkeltä, jos pelaaja on käynyt siellä. Tämä yhdistää pelit.
- Ei konkurssia. Jos rahat loppuvat, rakentaminen hidastuu.

## Tapahtumat
Pieniä, lempeitä tapahtumia, joita pelaaja voi vastata.
- **Lumimyrsky:** tiet peittyvät, ja työpaikat hidastuvat. Lapiotaan napauttamalla.
- **Pakkasyö:** lämmitys vie enemmän pipareita.
- **Tonttujuhla:** kun joulumieli on täynnä, kaupunki järjestää juhlan, joka antaa bonuksen.
- **Muuttajat:** uusia tontuja saapuu, kun kaupunki on houkutteleva.

## Tavoitteet
Tavoitteet ovat listana, ja jokainen antaa tähden.
1. Ensimmäinen tie ja ensimmäiset viisi tonttua.
2. Leipomo ja kirjasto.
3. 20 tonttua ja joulukuusi keskustorille.
4. Kaupungin koko ja tyytyväisyys yli 80 prosenttia.
5. Tonttujuhla, johon kutsutaan Pukki ja Muori.

Takahuonetta tai tarinan vihjeitä ei tarvitse käsitellä tässä.

## Yhteydet
- **Tonttukaupunki** on tämän pienin versio. Jos tämä tehdään, Tonttukaupunki-idea voi jäädä pois.
- **Pukin talo:** huonekaluja voi ostaa kaupungin piparit.
- **Tunturiretki:** puu ja kivi tulevat retkeltä. Kaupungin rakentaminen tekee retkestä mielekkäämpää.
- **Piippuposti:** paketit voivat tuoda tontuille muuttajia.

## Rajaus ensimmäiseen versioon
- 8 x 8 ruudukko, kaksi vyöhykettä (asuin ja palvelu), tie ja kolme palvelua.
- Tontut ja yksi tyytyväisyysmittari.
- Viisi tavoitetta.

Tämä on noin kaksi–kolme kertaa enemmän työtä kuin Tonttukaupunki. Lisäykset, kuten teollisuus, laajeneva kartta ja useampi tapahtuma, tehdään vasta, kun ensimmäinen versio toimii.

## Tonttulista (kokoelma)
Ensimmäinen versio on pelkkä lista kerätyistä tonteista. Kylää ei rakenneta vielä.

- Jokainen peli tuo yhden tontun, kun se on voitettu.
- Tonttu näkyy listassa kortilla: nimi, kuva, peli, josta hän tuli, ja lyhyt kuvaus.
- Lista näkyy valikossa, ja se on helppo lisätä myöhemmin kylän pohjaksi.

**Bonukset pidetään kevyinä**, jotta tasapaino ei hajoa:
- Bonukset eivät muuta vaikeutta, eivätkä ne koske pelien tuloksia.
- Bonus on ulkoasua (esim. tontun hattu näkyy kylässä), tai se nopeuttaa odottelua, esim. tehdas ei jää tyhjäksi.
- Yhden tontun bonus ei ylitä toista. Maksimi on yksi bonus per tonttu.
- Bonukset kerätään listassa, ja niitä voi tarkistaa myöhemmin ennen kuin ne tulevat peleihin.

**Tontut ja pelit:**

| Peli | Tonttu | Kevyt bonus |
|---|---|---|
| Pukin paja | Pärtti, rakentaja | Uusi työkalu kuvana |
| Porolento | Aino, lentäjä | Lentopelin tausta vaihtuu |
| Tonttutehdas | Tuisku | Tehtaan kone saa uuden ulkoasun |
| Piippuposti | Kolle, postitonttu | Pakettien ääni vaihtuu |
| Pukin talo | Kotiapulainen | Uusi huonekalun kuva |
| Tunturiretki | Opas | Kartan kuvitus |
| Joulukeittiö | Kokki | Uusi esiliina |
| Suksipeli | Hiihtäjä | Uusi suksien väri |
| Joulukalenteri | Kalenteritonttu | Luukun kuva vaihtuu |
| Lahjapiilo | Vartija | Kilven kuva |

## Kylän perusta (seuraava vaihe)
Kun tonttulista toimii, kylä rakennetaan sen päälle. Perusta on pieni ja pysyy samana, kun kylä kasvaa.

- **Keskusaukio:** kylän keskellä on kuusi, johon tulevat kaikki kerätyt tontut.
- **Talot:** jokainen kerätty tonttu saa oman talonsa. Talo näkyy kylässä, kun tonttu on muuttanut.
- **Kylän koko:** alussa kolme taloa. Kun tonttuja tulee, kylä laajenee.
- **Tapahtumat:** kylässä on lempeitä tapahtumia, esim. kuusen valaisu, kun viisi tonttua on muuttanut.
- **Kylän mittari:** joulumieli, joka kasvaa, kun tontut ovat kylässä.

## Pelien väliset toiminnot
Kylä voi tuoda toiminnallisuutta muihin peleihin. Toiminnot ovat aina vapaaehtoisia, ja ne pysyvät pieninä.

- **Mukavuus:** esim. Pukin talossa huonekalut voi ostaa kylän kauppiaalta, jolloin niitä ei tarvitse etsiä.
- **Odottelun lyhentäminen:** esim. Tonttutehdas tuottaa pienen määrän, kun pelaaja ei ole paikalla.
- **Kylän palvelut:** esim. leipomo tarjoaa pipareita, kun pelaaja käy kylässä.
- **Ei vaikeuden muutoksia:** toiminnot eivät muuta pelien vaikeutta, joten tasapaino pysyy.

## Lore (kylän tarina)
Lore on kylän taustatarina. Se pysyy lyhyenä, ja se kerrotaan kylässä, ei pelien päälle.

- **Joulukaupunki:** kylä perustettiin, kun Pukki kutsui tontut asumaan lähelle pajaa. Tontut halusivat paikan, jossa on lämmintä ja joulumieltä.
- **Muori:** hän kertoo kylän vanhoja tarinoita, mutta ei tiedä takahuoneesta.
- **Valo:** tunturissa kadonnut valo on kylän muisto. Kun se löytyy, kylä muistaa, mistä se tuli.
- **Tontut:** jokaisella tontulla on oma pieni tarina, joka kertoo, miksi hän muutti kylään.

Lorea voi kasvattaa vähitellen, kun tontut muuttavat kylään.
