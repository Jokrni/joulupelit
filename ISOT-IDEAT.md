# Isot minipeli-ideat

Nämä ovat isompia ideoita kuin IDEAT.md:n lyhyet pelit. Tiedosto on suunnitelma, ei pelin koodi. Joulukalenteri, Joulukeittiö, Joulumarkkinat ja Tonttukortit on tehty, muita ei ole vielä valittu.

## Suositus
**Joulukalenteri**, **Joulukeittiö**, **Joulumarkkinat** ja **Tonttukortit** ovat valmiita. Jäljellä on **Pohjoisen kisa**.

## 1. Joulukalenteri (valmis, `kalenteri.html`)
- Joka päivä aukeaa yksi luukku, 1.–24. joulukuuta, ja sen takana on pieni peli.
- Sisältö tulee olemassa olevista peleistä: Pukin paja, tonttutehdas, piippuposti ja minipelit.
- Ei vaadi uutta mekaniikkaa, vaan järjestää olemassa olevan.
- Palkinto: jokainen päivä antaa jotain, esim. pipareita, esineen tai kuvan kalenteriin.
- Luukku voi olla lukittu, jos päivä on vielä tulematta. Pelaaja ei voi avata tulevaa päivää.

## 2. Joulukeittiö (valmis, `joulukeittio.html`)
- Pelaaja valmistaa jouluruokia ja piparkakkuja. Asiakkaat tilaavat, ja tilaukset tulevat ajan mukana.
- Napauta raaka-aineet oikeassa järjestyksessä ja oikeaan aikaan.
- Käyttää samaa tilaus- ja aikataulumekaniikkaa kuin Pukin paja.
- Yhteys: raaka-aineet tulevat Muorin maatilalta ja piparit Pukin talosta.

## 3. Joulumarkkinat (valmis, `joulumarkkinat.html`)
- Pelaaja ostaa ja myy tavaroita kylän markkinoilla. Hinnat vaihtelevat kysynnän mukaan.
- Lievä talouspeli. Ei konkurssia, eikä pelaaja voi menettää kaikkea.
- Yhteys: Muorin maatila ja Joulukaupunki tuottavat tavaroita myytäväksi.

## 4. Pohjoisen kisa (kelkka- tai porokisa)
- Pelaaja valmistelee porojaan ja reittiään ennen kisaa: ruokintaa, lepoa ja varusteita.
- Kisa on lyhyt tapahtuma. Porolento on lähellä, joten uuden pitää olla reitin suunnittelussa.
- Yhteys: kisa ja Porolento voivat jakaa porot ja tilastot.

## 5. Tonttujen lahjapiilo (valmis, `tonttukortit.html`)
Tarkempi suunnitelma, säännöt ja 15 korttia: `TONTTUKORTIT.md`. Alla on alkuperäinen idea.
Korttipeli, jossa kortit tekevät toimintoja. Kortit ja säännöt ovat omia, eikä mitään kopioida olemassa olevista peleistä.

- **Resurssi:** joulumieli. Se kasvaa yhdellä joka vuorolla, ja sillä pelataan kortteja.
- **Kilvet:** jokaisella pelaajalla on kolme kilpeä, jotka suojaavat taloja.
- **Voitto (ensimmäinen versio):** Riko vastustajan kolme kilpeä ensin. Kilven rikkominen tarkoittaa lahjan ryöstämistä.
- **Muutos myöhemmin:** voidaan vaihtaa lahjojen keräämiseen (3–5 lahjaa), jos kilpien rikkominen ei tunnu hauskalta.
- **Kortit:** tontut (vartijat ja hiiviskelijät) sekä toimintokortit, kuten "Lumipeite", "Sekoitus" tai "Häiritse".
- **Ei taistelua:** tontut eivät vahingoita toisiaan. Jos vartija voittaa hiiviskelijän, hiiviskelijä palaa kotiin.
- **Kokoelma:** kortit avataan paketeista, kuten joulukalenterin luukuista.
- **Yhteys muihin peleihin:** kortit tulevat Pukin pajasta ja Piippupostista, ja niitä voi käyttää Joulukaupungissa.
- **Ensimmäinen versio:** 20 korttia, 3 kilpeä ja yksi vastustaja (tietokone).

## Joulukaupunki: kylän perusta ja lore (kopio JOULUKAUPUNKI.md:stä)
Päivitä ensisijaisesti JOULUKAUPUNKI.md, ja pidä tämä kopio samana.

### Kylän perusta (seuraava vaihe)
Kun tonttulista toimii, kylä rakennetaan sen päälle. Perusta on pieni ja pysyy samana, kun kylä kasvaa.

- **Keskusaukio:** kylän keskellä on kuusi, johon tulevat kaikki kerätyt tontut.
- **Talot:** jokainen kerätty tonttu saa oman talonsa. Talo näkyy kylässä, kun tonttu on muuttanut.
- **Kylän koko:** alussa kolme taloa. Kun tonttuja tulee, kylä laajenee.
- **Tapahtumat:** kylässä on lempeitä tapahtumia, esim. kuusen valaisu, kun viisi tonttua on muuttanut.
- **Kylän mittari:** joulumieli, joka kasvaa, kun tontut ovat kylässä.

### Pelien väliset toiminnot
Kylä voi tuoda toiminnallisuutta muihin peleihin. Toiminnot ovat aina vapaaehtoisia, ja ne pysyvät pieninä.

- **Mukavuus:** esim. Pukin talossa huonekalut voi ostaa kylän kauppiaalta, jolloin niitä ei tarvitse etsiä.
- **Odottelun lyhentäminen:** esim. Tonttutehdas tuottaa pienen määrän, kun pelaaja ei ole paikalla.
- **Kylän palvelut:** esim. leipomo tarjoaa pipareita, kun pelaaja käy kylässä.
- **Ei vaikeuden muutoksia:** toiminnot eivät muuta pelien vaikeutta, joten tasapaino pysyy.

### Lore: tontut, jotka muuttavat kylään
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
