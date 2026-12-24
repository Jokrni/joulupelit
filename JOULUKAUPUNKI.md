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

## Lore: tontut, jotka muuttavat kylään
Jokainen tonttulistan tonttu asuu alun perin jossain muualla. Kun pelaaja voittaa pelin, tonttu muuttaa Joulupukin kylään. Tarina kertoo, mistä hän tuli ja miksi hän lähti.

- **Pärtti, rakentaja:** asui pajan takana yksin. Hän muutti kylään, kun pelaaja korjasi pajan hihnan ja rakensi sen uudelleen.
- **Aino, lentäjä:** asui tunturin laella, eikä hän ollut lentänyt vuosiin. Hän muutti kylään, kun pelaaja lensi Porolennolla niin taitavasti, että Aino halusi lentää mukana.
- **Tuisku:** asui tehtaan vieressä yksinäisenä. Hän muutti kylään, kun pelaaja rakensi tehtaasta toimivan ja näytti, miten sitä voi käyttää.
- **Kolle, postitonttu:** asui metsän reunalla eikä ollut koskaan saanut yhtään kirjettä. Hän muutti kylään, kun pelaaja toimitti paketit piippuihin niin taitavasti, ettei yksikään jäänyt matkalle.
- **Kotiapulainen:** asui vanhan talon kellarissa, ja hän oli kadottanut tapansa tehdä kotia. Hän muutti kylään, kun pelaaja sisusti Pukin talon niin lämpimäksi, että hän halusi asua siellä.
- **Opas:** asui tunturin rinteellä ja tunsi kaikki polut, mutta hän ei ollut koskaan kertonut niistä kenellekään. Hän muutti kylään, kun pelaaja löysi valon ja osasi kulkea tunturissa niin hyvin, että Opas halusi näyttää muut polut.
- **Kokki:** asui leipomossa, jota ei ole enää. Hän muutti kylään, kun pelaaja valmisti jouluruoat niin hyvin, että Kokki tunsi taas halun leipoa.
- **Hiihtäjä:** asui laskettelurinteellä, jossa ei ole enää lunta. Hän muutti kylään, kun pelaaja hiihti rinteen niin taitavasti, että Hiihtäjä ihastui ja halusi oppia lisää.
- **Kalenteritonttu:** asui kalenterissa, jonka luukut aukeavat joulukuussa. Hän muutti kylään, kun pelaaja avasi kaikki 24 luukkua ja jaksoi palata joka päivä.
- **Vartija:** asui linnan muurilla ja suojeli lahjoja. Hän muutti kylään, kun pelaaja voitti lahjapiilon niin reilusti, että Vartija tunnusti pelaajan taitavaksi.

Lorea kasvatetaan vähitellen, kun tontut muuttavat kylään.

## Voittoehdot: mikä tuo tontun
Jokaisella pelillä on yksi selvä voittoehto. Kun se täyttyy, tonttu muuttaa kylään. Ehdot ovat ehdotuksia, ja ne sovitetaan pelien nykyiseen tilanteeseen.

| Peli | Voittoehto | Tonttu |
|---|---|---|
| Porolento | Kaikki viisi tarinan kenttää läpi | Aino, lentäjä |
| Pukin paja | Kuusi työpäivää suoritettu | Pärtti, rakentaja |
| Tonttutehdas | Viisi pulmakenttää ratkaistu | Tuisku |
| Piippuposti | Viisi kylää kierretty | Kolle, postitonttu |
| Pukin talo | Kaikki kuusi paikkaa täytetty huonekaluilla | Kotiapulainen |
| Tunturiretki | Huippu saavutettu ja valo löydetty | Opas |
| Joulukeittiö | Kaikki tilaukset toimitettu yhdessä päivässä | Kokki |
| Suksipeli | Kaikki kolme rataa läpi | Hiihtäjä |
| Joulukalenteri | Kaikki 24 luukkua avattu | Kalenteritonttu |
| Lahjapiilo | Kaikki kolme kilpeä rikottu | Vartija |

**Miksi näin:** voittoehto on yksi lause, jonka pelaaja tuntee. Tonttu on palkinto siitä, mitä pelaaja on tehnyt, eikä pelkkä pisteiden määrä.
