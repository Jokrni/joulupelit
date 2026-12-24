# Suksipeli: temppuja mäeltä

Oma peli, ei kelkkamäen laajennus. Tiedosto on suunnitelma, ei pelin koodi.

**Tilanne:** peli on valmis (`suksipeli.html`): yhdeksän rataa, 3–6 hyppyä radalla, iso hyppynappi keskellä, pieni kyykky, jatkuvat voltit pitämällä ruudun reunaa pohjassa ja omat Kierre-napit ilmassa tehtäville kierteille. Tämä korvaa alla olevan alkuperäisen ohjaussuunnitelman. Radoilla 4–9 on kullakin oma juju: peräkkäiset hyppyrit, voltin suunta, tuuli, kevyt painovoima, pimeys ja suurmäki. Vaikeus kasvaa hitaasti: radat 1–5 pyytävät yhden tempun kerrallaan, ensimmäinen voltti ja kierre samalla lennolla on radan 6 lopussa, ja niitä harjoitellaan leijuvassa kuutamossa radalla 7. Tekemättä: loput 24 radasta ja yhteys joulukalenteriin.

## Idea
Pukki laskee mäkeä suksilla ja tekee temppuja. Pisteet tulevat temppujen laadusta ja laskeutumisen tarkkuudesta. Sopii joulukalenterin luukkuihin: yksi rata per luukku.

## Ohjaus: hyppy ja kolme painiketta

**Hyppy:** napauta missä tahansa tyhjässä kohdassa näyttöä. Ei nappia, joten oikea peukku on vapaa.

**Kolme painiketta** alareunassa, sormen ulottuvilla:
- **Kyykky:** pidä pohjassa, niin pysyt kyykyssä. Kyykyssä nopeus kasvaa alamäessä ja lasku on tiukempi.
- **Kieriminen:** kun laskeudut, napauta, niin kierrät kyljelleen. Väärä ajoitus kaataa.
- **Pyöriminen:** ilmassa napauta, niin kierrät. Kierrokset kertyvät ja laskeutuminen tarvitsee oikean määrän.

**Miksi tämä toimii:**
- Kolme painiketta on helppo muistaa, eikä näytöllä ole liikaa.
- Hyppy ja painikkeet eivät mene päällekkäin, joten yksi peukku voi napauttaa hyppyä ja toinen painikkeita.
- Pelaaja näkee, mitä tekee, ja taito näkyy suorituksessa.

**Huomio:** painikkeet peittävät osan näkymästä. Ne kannattaa pitää pieninä alareunassa, jotta rata näkyy.

## Yksi hyppy vai monta per rata?

**Yksi hyppy per rata**
- Rata on yksi suuri hyppy. Pelaaja valmistautuu ja tekee koko suorituksen kerralla.
- Helppo ymmärtää ja nopea. Sopii yhteen luukkuun.
- Riskinä on, että peli on yksinkertainen. Vaikeus pitää tulla radan muodosta.

**Monta hyppyä per rata**
- Rata on pienten hyppyjen sarja, jossa jokainen hyppy on oma tilanteensa. Pelaaja voi ketjuttaa temput.
- Syvempi ja enemmän mahdollisuuksia, mutta pidempi, joten sopii paremmin isommille päiville.
- Vaatii enemmän suunnittelua, koska jokainen hyppy pitää tasapainottaa.

**Suositus:** sekoitus. Jokainen luukku on noin 20–30 sekunnin rata, jossa on 2–4 hyppyä. Näin peli pysyy lyhyenä mutta silti haastavana. Myöhemmin voi olla pitkiä ratoja.

## Joulukalenteri-yhteys
- 24 luukkua = 24 rataa, yksi per päivä. Jokainen rata on vaikeampi kuin edellinen, joten viimeinen on haastavin.
- Rata voi olla eri maisemassa, esim. laakso, metsä, jäärinne. Näin ratojen tunnelma vaihtuu.
- Jos päivä on vielä tulematta, luukku on lukittu.

## Ensimmäinen versio
- Yksi rinne, 3 rataa, A-mekaniikka, ja yksi tempun tyyppi (kierto).
- Pisteet ja tähdet kuten muissa peleissä.
