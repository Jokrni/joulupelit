# Kaksinpeli: vuorotellen ja samaan aikaan

Suunnitelma kahden pelaajan peleistä. Tiedosto on suunnitelma, ei pelin koodi. Kaksinpeli rakentuu moninpelin ensimmäisen vaiheen (MONINPELI.md, FIREBASE-SUUNNITELMA.md) päälle, eli sama ryhmä ja sama kutsukoodi.

## Kaksi tapaa

### 1. Vuorotellen (haaste)
Pelaajat pelaavat omassa tahdissaan, eikä kumpikaan odota toista.
- **Sopii:** Mäkihyppy, Big air, Kelkkamäki, Suksipeli ja Lumipallolinko. Niissä kumpikin yrittää saman tehtävän ja vertaa tulosta.
- **Miten:** pelaaja A lähettää haasteen, ja haaste sisältää siemenluvun tai valmiin radan. Pelaaja B pelaa saman radan ja näkee A:n tuloksen.
- **Ei reaaliaikaa:** tulos tallentuu Firestoreen, ja toinen pelaaja näkee sen, kun avaa pelin.
- **Edut:** toimii heikolla verkolla, eikä kumpikaan tarvitse toista paikalle samaan aikaan.

### 2. Samaan aikaan (reaaliaikainen kilpailu)
Kaksi pelaajaa kilpailee yhtä aikaa ja näkee toisen sijainnin.
- **Sopii:** Maastohiihto ja Porotalli (kisa lasketaan kerralla, joten sen voi näyttää molemmille samalla tavalla).
- **Miten:** molemmat laitteet tietävät saman radan ja tahdin. Sijainnit lähetetään muutaman kerran sekunnissa, ja toisen hiihtäjän näkee liukuvana.
- **Vaikeus:** rytmipeli on herkkä viiveelle, joten ohjaus pysyy paikallisena. Vain sijainnit kulkevat verkossa, ei napautuksia.
- **Yhteys:** Firestore riittää alkuun, mutta jatkuvaan sijaintien lähetykseen tarvitaan todennäköisesti Realtime Database.

## Suositus
1. **Ensin vuorottelu** (haaste): helpompi, halvempi ja sopii perhe- ja ystäväkäyttöön.
2. **Sitten reaaliaikainen maastohiihto** yhtenä kaksinpelinä, kun vuorottelu toimii.

## Tekninen rajaus
- **Sama rata molemmille:** siemenluku tai kiinteä rata varmistaa, että tulokset ovat vertailukelpoisia.
- **Ei vilppiä:** tulos lasketaan paikallisesti, joten kuka tahansa voisi lähettää väärän tuloksen. Perhe- ja ystäväkäytössä tämä hyväksytään, mutta se kirjataan tänne.
- **Verkkokatkos:** haaste jää odottamaan, eikä reaaliaikaista peliä aloiteta ilman yhteyttä.

## Avoimet kysymykset
- Riittääkö vuorottelu aluksi, vai haluatko heti reaaliaikaisen hiihdon?
- Pelaako kaksi samassa tilassa (kaksi laitetta vierekkäin) vai aina eri paikoista?
