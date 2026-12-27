# Moninpeli: ensimmäinen vaihe

Tämä on suunnitelma moninpelin ensimmäisestä vaiheesta. Tiedosto on suunnitelma, ei pelin koodi.

**Tilanne 27.12.:** ensimmäinen vaihe on toteutettu (ks. FIREBASE-SUUNNITELMA.md). Alla olevasta poiketen käytössä on myös vapaaehtoinen Google-kirjautuminen: kirjautuneet saavat profiilin ja näkevät toistensa profiilit. Kirjautumattomat näkyvät vain vieraiden listalla valmiista sanoista kootulla nimellä, joten ilman kirjautumista ei edelleenkään näy vapaata tekstiä. Pelaaminen ei vaadi kirjautumista.

## Päätökset
- **Ensimmäinen ominaisuus:** tulostaulu. Pelaajat eivät ole vuorovaikutuksessa keskenään.
- **Käyttäjät:** perhe ja ystävät. Ei julkista listaa eikä yleisöä.

## Tulostaulu
- **Mitä näytetään:** pelikohtainen paras tulos, esim. porokisan paras aika tai Joulukaupungin suurin kylä.
- **Kuka näkee:** vain ryhmän jäsenet. Ryhmä on pieni, esim. perhe tai kaveriporukka.
- **Ryhmän liittyminen:** kutsukoodi tai -linkki. Kukaan ei löydä ryhmää hakemalla.

## Tunnukset ja tietosuoja
- **Ei tilejä:** pelaaja antaa nimimerkin, ja laite muistaa sen.
- **Ei henkilötietoja:** nimimerkki ja tulokset. Ei sähköpostia, ei nimeä, ei sijaintia.
- **Ei chattia eikä vapaata tekstiä:** vain nimimerkki ja tulos. Näin lapsille ei avaudu viestintäkanavaa.
- **Poisto:** pelaaja voi poistaa oman nimimerkkinsä ja tuloksensa milloin tahansa.

## Pelisääntöjä
- Tulokset voi lähettää vain pelin päättyessä, ei kesken pelin.
- Yksinpelin tallennus pysyy laitteessa, joten peli toimii ilman verkkoa.
- Jos verkkoyhteys puuttuu, tulos jää odottamaan ja lähetetään myöhemmin.

## Teknisesti
- GitHub Pages ei riitä, koska se ei tallenna tietoja. Tarvitaan erillinen palvelu, joka tallentaa tulokset.
- **Valittu palvelu: Firebase (Firestore).** Se toimii suoraan selaimesta, joten GitHub Pages -sivu riittää, eikä erillistä palvelinkoodia tarvita.
- **Anonyymi kirjautuminen:** pelaaja saa tunnuksen laitteelle ilman sähköpostia.
- **Tietoturvasäännöt ovat kriittiset:** ilman niitä kuka tahansa voisi muokata tuloksia. Sääntöjen pitää sallia vain oman ryhmän lukeminen ja kirjoittaminen, ja vain sallitut kentät.
- **Riskit:** Googlen ilmaisia rajoja voi muuttaa, ja tietojen sijainti pitää tarkistaa EU:hun ennen käyttöönottoa.

## Ensimmäinen versio
- Yksi peli (porokisat tai Porolento) ja yksi ryhmä.
- Nimimerkki, tulos ja kutsukoodi.
- Ei muita ominaisuuksia.

## Myöhemmin
- Ystävien kilpailu useammalla pelillä.
- Kyläliitto ja vierailut, jos tulostaulu toimii hyvin.

## Vaihe 2: Joulukaupunki ja vierailut ryhmässä
Tämä tehdään vasta, kun tulostaulu toimii.

**Tulostaulu Joulukaupungille**
- Näkyy vain yhteenvetoluvut: tonttujen määrä, suoritetut tavoitteet ja vierailujen määrä.
- Kylän koko ei ole mukana, koska se muistuttaisi kilpailua.
- Tietomäärä pysyy pienenä, koska kylää ei tallenneta kokonaan.

**Vierailu toisen kylässä**
- Pelaaja voi katsoa toisen ryhmän jäsenen kylää. Vierailu on vain katselua: kylään ei voi tehdä muutoksia.
- Vierailija voi jättää kylään lahjan tai kortin, jonka omistaja näkee seuraavalla avauksellaan. Lahjat ovat vain tunnelmaa, eivät resursseja.
- Kylän jäsen päättää, näkyykö hänen kylänsä vierailuille. Oletus on, että ei näy.
- Vierailu tallentaa vain kylän tilannekuvan, esim. talot ja tontut. Tilannekuva päivittyy, kun omistaja avaa pelin.

**Tietosuoja ja rajat**
- Vierailu on mahdollinen vain saman ryhmän sisällä, eikä vierailijaa näy muille kuin omistajalle.
- Lahjoissa on vain valmiita lauseita, ei vapaata tekstiä.
- Omistaja voi poistaa vierailun tai lahjan, ja sen voi tehdä milloin tahansa.

## Tilanne: kaksi tapaa tunnistautua (toistaiseksi molemmat)
- **Nykyinen toteutus:** Google-kirjautuminen. Tulostaulu toimii Google-tilillä, ja sähköposti tallentuu Firebaseen kirjautumista varten. Tietosuojateksti kertoo tämän valikossa.
- **Tunnukseton tila (myöhemmin):** pelaaja voi pelata ilman tiliä nimimerkillä, jonka laite muistaa. Tämä on suunnitelma, ei vielä toteutettu.
- **Päätös:** molemmat säilyvät toistaiseksi. Tunnukseton tila voidaan ottaa käyttöön joskus myöhemmin, ilman että Google-kirjautuminen poistuu.
- **Huomio:** FIREBASE-SUUNNITELMA.md kuvaa vielä anonyymiä kirjautumista. Se päivitetään, kun tunnukseton tila tehdään.
