# Joulukaupunki: yksinpelattava kylärakentelu

Tämä on uudistettu suunnitelma. Pelaaja rakentaa yksin joulukylää, koulutta tonttujoukkoja ja lähettää ne vierailemaan tekoälykylissä. Moninpeliä ei ole, joten klaaneja ja kilpailua ei ole. Tiedosto on suunnitelma, ei pelin koodi.

## Idea
Pelaaja rakentaa kylää, jossa on rakennuksia, tontteja ja tonttujoukkoja. Rakennukset valmistuvat ajan kuluessa, joten pelaaja tekee muuta välillä. Joukkoja lähetetään vierailuille kyliin, joita tietokone pyörittää, ja vierailut tuovat lahjoja ja tarinoita.

## Pelin rakenne
- **Ruudukko:** kylä alkaa 8 x 8 ruudusta ja laajenee 16 x 16 asti.
- **Rakennukset:** asuinrakennukset, leipomo, kirjasto, sauna, kehräämö ja tallin, johon porot tulevat.
- **Ajastus:** rakennus valmistuu tietyn ajan kuluttua. Pelaaja voi tehdä muuta välissä. Maksullisia pikakäyttöjä ei ole.
- **Tonttujoukot:** tontut koulutetaan tehtäviin. Lahjojen kerääjä, vartija ja hoitaja ovat roolit, joilla on omat taitonsa.

## Vierailut
- Joukko lähtee vierailulle tekoälykylään, ja vierailu kestää tietyn ajan.
- Vierailun tulokset: lahjoja, vaihtokauppaa tai kylän auttamista rakentamisessa.
- Kukaan ei tuhoudu eikä vierailu rankaise. Pahin lopputulos on, että joukko palaa tyhjin käsin.
- Tekoälykylät kasvavat ja muuttuvat juonen mukana.

## Talous ja resurssit
- **Piparit** tulevat leipomosta ja kaupasta. Niillä rakennetaan.
- **Lahjat** tulevat Pukin pajasta ja Porolennosta.
- **Puu ja kivi** tulevat tunturiretkeltä.
- **Vierailut** tuovat lisää resursseja.
- Ei konkurssia. Jos rahat loppuvat, rakentaminen vain hidastuu.

## Tapahtumat
- **Lumimyrsky:** tiet peittyvät, ja vierailut hidastuvat.
- **Pakkasyö:** lämmitys vie enemmän pipareita.
- **Tonttujuhla:** kun joulumieli on täynnä, kylä järjestää juhlan.
- **Muuttajat:** uusia tontuja saapuu, kun kylä on houkutteleva.

## Tavoitteet
Tavoitteet näkyvät listana, ja jokainen antaa tähden.
1. Ensimmäinen tie ja viisi tonttua.
2. Leipomo ja kirjasto.
3. Ensimmäinen vierailu tekoälykylään.
4. 20 tonttua ja joulukuusi keskustorille.
5. Tonttujuhla, johon kutsutaan Pukki ja Muori.

## Rajaus ensimmäiseen versioon
- 8 x 8 ruudukko, kaksi rakennusta (asuin ja leipomo) ja yksi tekoälykylä.
- Tontut, yksi tonttujoukko ja yksi vierailu.
- Ajastettu rakentaminen ilman pikakäyttöjä.
- Viisi tavoitetta.

## Yhteydet
- **Tonttulista:** tontut tulevat kylään pelien voitoista.
- **Porotalli:** tallin rakennus on mukana, ja tontut voivat hoitaa poroja.
- **Pukin talo:** huonekalut voi ostaa kylän kauppiaalta.
- **Tunturiretki:** puu ja kivi tulevat retkeltä.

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

## Myöhemmin: moninpeli
Moninpeliä ei ole vielä tässä versiossa, koska se vaatii palvelimen, tilit ja turvallisuuden. Kun se tehdään, ideat ovat:
- **Kyläliitto:** pelaajat voivat liittyä yhteisiin tavoitteisiin, kuten kuusen valaisuun.
- **Vierailu oikeisiin kyliin:** tonttujoukot voivat vierailla toisten pelaajien kylissä, ei vain tekoälykylissä.
- **Vaatimukset:** palvelin, tilit, lempeä moderointi ja selkeät säännöt siitä, mitä vierailu tekee.
Yksinpelin versio pysyy ennallaan, eikä moninpeli muuta sitä.

## Moninpelin vaatimukset (molemmat pelit)
- **Palvelin:** GitHub Pages toimii vain staattisille sivuille. Moninpeli tarvitsee tallennuksen ja tilit, joten se vaatii erillisen palvelun.
- **Tilit ja tietosuoja:** käyttäjät ja lapset on suojattava. Ei henkilötietoja ilman selkeää syytä, ja tilit voivat olla anonyymejä.
- **Moderointi:** lempeät säännöt ja tapa ilmoittaa ongelmista.
- **Yksinpelin pohja:** kaikki pelin tiedot pitää pystyä säilyttämään myös ilman verkkoa.
