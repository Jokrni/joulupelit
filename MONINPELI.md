# Moninpeli: ensimmäinen vaihe

Tämä on suunnitelma moninpelin ensimmäisestä vaiheesta. Tiedosto on suunnitelma, ei pelin koodi.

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
