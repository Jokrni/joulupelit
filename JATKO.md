# Jatko: aloita tästä

Tämä tiedosto kokoaa tilanteen, jotta uusi keskustelu voi jatkaa ilman selittelyä. Päivitä se aina, kun tilanne muuttuu.

## Projektin tila
- 20 peliä valikossa (README.md), kaikki toimivat puhelimen selaimessa.
- Pelit ovat yksittäisiä HTML-tiedostoja ilman kääntäjää. Säännöt ovat CLAUDE.md:ssä.
- Julkinen repo: `Jokrni/joulupelit`, haara `main`.
- Oma osoite https://joulupukkipeli.web.app (Firebase Hosting, projekti `joulupukkipeli`): tulostaulut (vieraat, ryhmät, Google-profiilit, Suksipelin radat) ja Maastohiihdon kaksinpeli. Firestore ja Realtime Database ovat EU:ssa. Tekninen kuvaus on CLAUDE.md:ssä.
- Claude-artefakti näyttää samat pelit, mutta ilman tulostauluja ja kaksinpeliä, koska se estää yhteydet ulos.

## Tehty tässä keskustelussa
- Moninpelin suunnitelma (MONINPELI.md), Firebase-suunnitelma (FIREBASE-SUUNNITELMA.md).
- Pakkasmetsä-idea ja suunnitelma (PELI-IDEAT.md, PAKKASMETSA.md).
- Kaksinpelin suunnitelma (KAKSINPELI.md).
- Musiikin parannussuunnitelma (MUSIIKKI.md).
- Muutosloki ja IDEAT.md päivitetty uusilla suunnitelmilla.

## Odottaa käyttäjää
- **Kaksinpelin kokeilu:** Maastohiihdon kaksinpeliä (Pelaa nyt ja Luo peli, 2–4 hiihtäjää) ei ole vielä kokeiltu oikeilla puhelimilla.
- **Google-kirjautuminen:** oikealla tilillä puhelimessa kokeilematta.
- **GitHub Pages:** ei tarpeen, sillä pelit ovat osoitteessa joulupukkipeli.web.app.
- **Auki olevat kysymykset:** MONINPELI.md, KAKSINPELI.md ja MUSIIKKI.md sisältävät kysymyksiä, joihin käyttäjän vastaus tarvitaan.

## Musiikkikeskustelun aloitus
- **Tilanne:** yhteinen äänikanava on tehty (MUSIIKKI.md, kohta 1). Porolennossa on uudet koodilla tehdyt soittimet, ja kymmenessä pelissä soivat käyttäjän Suno-kappaleet (`musiikki/`, ks. CLAUDE.md). Muihin peleihin lisätään kappaleita sitä mukaa kuin käyttäjä tekee niitä.
- **Ei vielä:** äänenvoimakkuussäädin, ennen kuin käyttäjä päättää.
- **Testilaite:** käyttäjän oma puhelin ja kuulokkeet. Synteettinen ääni kuulostaa eri kaiuttimissa eri tavalla.
- **Tallennus:** äänen asetukselle tarvitaan uusi avain (esim. `aani-peli`), ja se pitää lisätä CLAUDE.md:n tallennuslistaan.
- **Säännöt:** vain vapaita sävelmiä, omat sovitukset tai käyttäjän omat Suno-kappaleet, ei emojeja peleissä.

## Työtavat
- Haetaan uusin `main` ennen aloitusta ja ennen vientiä (`git pull --rebase`), koska muut keskustelut pushaavat samaan haaraan.
- Commitit ovat pieniä ja suomenkielisiä. Lopussa on `Claude-Session`-rivi.
- Mallin nimeä ei kirjata repoon.
- Muutosloki päivitetään, kun käyttäjä pyytää.

## Ei tehdä ilman käyttäjää
- Uusien Firebase-palvelujen tai maksullisten ominaisuuksien käyttöönottoa. Projekti `joulupukkipeli` on jo olemassa.
- Uusien pelien aloittamista ilman käyttäjän hyväksyntää.
