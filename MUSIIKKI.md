# Musiikin laadun parantaminen

Suunnitelma pelien musiikille ja äänille. Tiedosto on suunnitelma, ei pelin koodi. Peleissä musiikki syntetisoidaan Web Audiolla, joten sävelmät ovat omia ja vapaita. Kaikki muutokset pidetään samoina säännöissä.

## Nykytila
- Äänet ja sävelmät tehdään Web Audiolla, ei äänitiedostoilla. Tämä pitää pelit kevyinä.
- Sävelmät ovat omia sovituksia vapaista sävelmistä.
- Laatuongelmat voivat tulla kovasta kuulumisesta, klikkauksista äänen alussa ja lopussa sekä siitä, että eri pelien äänenvoimakkuus vaihtelee.

## Tavoite
Sama tunnelma kaikissa peleissä, selkeä ja miellyttävä ääni puhelimen kaiuttimesta ja kuulokkeista, eikä mitään kovaa tai väsyttävää.

## Ehdotukset

### 1. Yhteinen äänikanava (ensimmäinen askel)
- **Kompressori ja rajoitin:** estävät kovan äänen ja liiallisen vaihtelun. Tämä kannattaa tehdä ensin, koska se parantaa kaikkia pelejä kerralla.
- **Yhteinen äänenvoimakkuus:** jokaisessa pelissä musiikki ja äänitehosteet tulevat samasta kanavasta. Silloin taso on samaa luokkaa kaikissa peleissä.
- **Pehmeä alku ja loppu:** verhokäyrä (attack ja release) estää klikkaukset, kun ääni alkaa tai loppuu.

### 2. Soittimien laatu
- **Kellot ja kilit:** joulumusiikkiin sopivat kellot, sleigh bells ja glockenspiel. Ne kuulostavat hyvältä synteettisinä.
- **Kielet ja pad:** pizzicato ja hillitty pad antavat lämpöä ilman kovuutta.
- **Kaiku:** pieni viive tai kaiku tekee sävelistä avarampia. Se pidetään hillittynä, jotta puhelimen kaiutin ei sotkeudu.

### 3. Musiikin rakenne
- **Tempo per kenttä:** rauhallinen musiikki rauhallisille peleille, nopeampi toimintapeleille.
- **Silmukka ilman hyppyä:** sävelmä palaa alkuun saumattomasti, jotta kuunteleminen ei väsytä.
- **Toistuvuus:** lyhyet sävelmät voi vaihtaa ajoittain, jotta pelaaja ei kyllästy.

### 4. Pelaajan hallinta
- **Ääni päälle ja pois:** yksi nappi, joka muistaa valinnan.
- **Äänenvoimakkuus:** liukusäädin valikossa.
- **Äänen aloitus:** mobiililaitteet vaativat napautuksen ennen kuin ääni käynnistyy, joten ensimmäinen napautus avaa äänen.
- **Tauko:** ääni pysähtyy, kun selain piilottaa sivun tai pelaaja keskeyttää.

## Testaus
- **Puhelimella:** jokainen muutos kuunnellaan oikealla puhelimella sekä kuulokkeilla. Synteettinen ääni kuulostaa eri kaiuttimissa eri tavalla.
- **Kuvaajat:** kompressorin ja rajoittimen tasot tarkistetaan, ettei ääni leikkaudu.
- **Vanhat pelit:** muutos ei saa rikkoa niitä, eikä tallennusta tarvitse muuttaa.

## Tallennus
- Äänen päälle- ja pois-asetus tarvitsee oman avaimen, esim. `aani-peli`. Se pitää lisätä CLAUDE.md:n tallennuslistaan.
- Muut asetukset eivät muutu.

## Avoimet kysymykset
- Halutaanko yhteinen äänikanava ensin, ennen kuin soittimia muutetaan?
- Onko äänenvoimakkuus tarpeen kaikissa peleissä, vai riittääkö päälle ja pois -nappi?
