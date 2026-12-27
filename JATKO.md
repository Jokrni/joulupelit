# Jatko: aloita tästä

Tämä tiedosto kokoaa tilanteen, jotta uusi keskustelu voi jatkaa ilman selittelyä. Päivitä se aina, kun tilanne muuttuu.

## Projektin tila
- 20 peliä valikossa (README.md), kaikki toimivat puhelimen selaimessa.
- Pelit ovat yksittäisiä HTML-tiedostoja ilman kääntäjää. Säännöt ovat CLAUDE.md:ssä.
- Julkinen repo: `Jokrni/joulupelit`, haara `main`.

## Tehty tässä keskustelussa
- Moninpelin suunnitelma (MONINPELI.md), Firebase-suunnitelma (FIREBASE-SUUNNITELMA.md).
- Pakkasmetsä-idea ja suunnitelma (PELI-IDEAT.md, PAKKASMETSA.md).
- Kaksinpelin suunnitelma (KAKSINPELI.md).
- Musiikin parannussuunnitelma (MUSIIKKI.md).
- Muutosloki ja IDEAT.md päivitetty uusilla suunnitelmilla.

## Odottaa käyttäjää
- **Kaksinpelin julkaisu:** Maastohiihdon kaksinpeli on valmis, mutta se näkyy vasta julkaisun jälkeen. Ensin säännöt (`firebase deploy --only firestore:rules`), sitten sivut (`firebase deploy --only hosting`). Kokeile sen jälkeen kahdella puhelimella.
- **Firebase-projekti:** käyttäjä luo sen omalla Google-tilillään (ohjeet FIREBASE-SUUNNITELMA.md:ssä). Sen jälkeen tulostaulu voidaan kytkeä porokisoihin.
- **GitHub Pages:** osoite pitää tarkistaa puhelimelta. Se ei ole vielä varmistettu.
- **Auki olevat kysymykset:** MONINPELI.md, KAKSINPELI.md ja MUSIIKKI.md sisältävät kysymyksiä, joihin käyttäjän vastaus tarvitaan.

## Musiikkikeskustelun aloitus
- **Tilanne:** yhteinen äänikanava on tehty (MUSIIKKI.md, kohta 1). Seuraavaksi soittimet (kohta 2).
- **Ei vielä:** äänenvoimakkuussäädin, ennen kuin käyttäjä päättää.
- **Testilaite:** käyttäjän oma puhelin ja kuulokkeet. Synteettinen ääni kuulostaa eri kaiuttimissa eri tavalla.
- **Tallennus:** äänen asetukselle tarvitaan uusi avain (esim. `aani-peli`), ja se pitää lisätä CLAUDE.md:n tallennuslistaan.
- **Säännöt:** vain vapaita sävelmiä, omat sovitukset, ei emojeja peleissä.

## Työtavat
- Haetaan uusin `main` ennen aloitusta ja ennen vientiä (`git pull --rebase`), koska muut keskustelut pushaavat samaan haaraan.
- Commitit ovat pieniä ja suomenkielisiä. Lopussa on `Claude-Session`-rivi.
- Mallin nimeä ei kirjata repoon.
- Muutosloki päivitetään, kun käyttäjä pyytää.

## Ei tehdä ilman käyttäjää
- Firebase-projektin luomista, koska se vaatii käyttäjän tilin.
- Uusien pelien aloittamista ilman käyttäjän hyväksyntää.
