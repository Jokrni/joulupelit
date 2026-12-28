# Moninpeli muihin peleihin

Suunnitelma siitä, miten Maastohiihdon moninpeli (KAKSINPELI.md) laajenee muihin peleihin. Tämä on suunnitelma, ei koodia.

## Lähtökohta
- Aula, Valmis-nappi, Pelaa nyt ja Luo peli -koodi sekä yhteinen lähtöhetki eivät riipu pelistä. Ne siirretään sellaisinaan kaikkiin peleihin.
- Samat rajat kuin nyt: 2–4 pelaajaa, ei chattia eikä vapaata tekstiä. Avoimessa aulassa nimi kootaan valmiista sanoista. Kaiken voi edelleen pelata ilman verkkoa.
- Moninpelin tulos ei vaikuta tähtiin eikä yksinpelin tallennukseen.

## Kolme moninpelin tapaa
1. **Rinnakkain samalla radalla (reaaliaikainen).** Kaikki pelaavat samaa rataa yhtä aikaa ja näkevät toisensa ruudulla. Sijainti kulkee neljä kertaa sekunnissa, kuten Maastohiihdossa.
2. **Kierroksittain (puolireaaliaikainen).** Kaikki tekevät suorituksen yhtä aikaa, ja tulokset näkyvät kierroksen jälkeen. Vain pisteet kulkevat verkossa, joten yhteys saa pätkiä.
3. **Haaste kaverille (ei reaaliaikainen).** Pelaaja lähettää haasteen koodina, ja kaveri vastaa, kun ehtii. Tämä ei tarvitse aulaa.

## Pelit
| Peli | Tapa | Miksi sopii | Työ |
|---|---|---|---|
| Kelkkamäki | 1 | Mäki syntyy siemenluvusta, joten kaikilla on sama mäki. Muiden kelkat näkyvät haamuina, ja pisin matka voittaa. Yksi nappi sopii hyvin kisaan. | Pieni |
| Mäkihyppy | 2 | Oikea mäkikisan muoto: kolme kierrosta, ja tulostaulu näkyy jokaisen hypyn jälkeen. Tuuli tulee yhteisestä siemenestä, joten olosuhteet ovat kaikille samat. | Pieni |
| Suksipeli ja Big air | 2 | Samat kierrokset kuin Mäkihypyssä, ja pisteet ovat valmiina. Toiveet ja tuuli ovat samat kaikille. | Pieni, kun Mäkihyppy on tehty |
| Porotalli | 3 | `sim()` saa jo siemenen. Oma poro haastaa kaverin poron, ja kisa lasketaan samalla siemenellä molemmissa puhelimissa, joten tulos on sama. Pelaajien ei tarvitse olla paikalla yhtä aikaa. | Keskikokoinen |
| Lumipallolinko | 2 | Sama linna, ja vähiten palloja käyttänyt voittaa. | Pieni |
| Piippuposti | 1 tai 2 | Sama kylä yhtä aikaa, eniten osumia voittaa. Muiden reet näkyvät taivaalla. | Keskikokoinen |
| Tonttukortit | Vuorot | Oikea kaksinpeli: kaksi pelaajaa omilla pakoillaan. Säännöt ovat jo `act()`-funktiossa. Verkossa kulkevat vain siirrot, ja sekoitus tehdään yhteisellä siemenellä. | Suuri |
| Tonttukoodi | 2 | Sama pulma, ja ratkaisu vähimmillä korteilla voittaa (aikaraja). | Pieni |
| Joulukeittiö | 1 tai 2 | Samat tilaukset samassa järjestyksessä, ja kumpikin kokkaa omassa keittiössään. | Keskikokoinen |

**Eivät sovi moninpeliin:** Tunturiretki, Pukin talo, Kalenteri, Tonttutehdas ja Pukin paja. Ne ovat rauhallisia omia maailmoja, joihin tulostaulu tai vierailut (MONINPELI.md, vaihe 2) sopivat paremmin. Muorin maatila ja Tonttukaupunki saavat myöhemmin lahjat ja vierailut.

## Järjestys (päätetty 27.12.)
1. **Nykyiset valikot ensin:** käyttäjä käy Maastohiihdon moninpelin valikot läpi, ja ne hiotaan valmiiksi. Niistä tulee yhteisen pohjan malli.
2. **Yhteinen pohja:** kisaan tulee kenttä `peli`, ja säännöt hyväksyvät vain listassa olevat pelit ja niiden ratamäärät. Maastohiihdon vanha kisa toimii edelleen. Valikkoruudut (Moninpeli, Aula, Tulos) siirtyvät valikkoon yhteisiksi.
3. **Hyppypelit (Mäkihyppy, Suksipeli, Big air):** hypyt vuorotellen kuten oikeissa talvilajeissa. Suoritus on lyhyt, ja muut katsovat vuorossa olevan hypyn. Tulostaulu kierrosten välissä.
4. **Yhtä aikaa:** Maastohiihto (valmis) ja porokisa. Porokisa käy avoimessa aulassa, jossa jokainen tuo oman poronsa, ja kisa lasketaan yhteisellä siemenellä.
5. **Myöhemmin:** Kelkkamäki (pitkä rata, vaikeampi), Tonttukortit ja muut.

## Tekniset muutokset
- `kaksinpeli/<koodi>/peli`: pelin nimi. Jos sitä ei ole, peli on maastohiihto, jotta vanhat kisat toimivat. Aulaluettelossa on sama kenttä, ja Pelaa nyt etsii vain saman pelin aulat.
- Pelaajan kentät kierrosmallissa: `kierros` ja `pisteet`. Sääntöihin tulevat rajat samoin kuin `x`- ja `t`-kentille.
- Yhteinen siemen arvotaan kisan luonnissa (`siemen`), ja kaikki pelit käyttävät sitä tuuleen, mäkeen ja sekoitukseen.
- Porokisa: pelaajat lähettävät aulaan poronsa arvot, ja kaikki laskevat kisan samalla `sim()`-kutsulla ja siemenellä, joten tulos on kaikilla sama.
- Testit: jokainen uusi kenttä saa testin (`test/kaksinpeli.test.js`), ja jokainen peli testataan kahdella selaimella emulaattoreissa ennen julkaisua.

## Päätökset 27.12.
- **Rata:** Pelaa nyt ei kysy rataa, vaan se arvotaan. Myöhemmin voi tulla **tapahtumia**: vain yksi rata tai tietty ratajoukko, joka hiihdetään kokonaan.
- **Taso (ELO):** jokaisella moninpelillä on oma tasoluku, joka nousee voitoista ja laskee tappioista vastustajien tason mukaan. Se on hauska lisä, ei palkinto. Pelaaja laskee luvun itse, joten se on huijattavissa. Kaveriporukassa tämä riittää. Luku näkyy ehkä profiilissa ja aulassa.
- **Haasteet:** kohdistettua haastetta ei toistaiseksi tehdä. Sen sijaan samaan aikaan pelaavat päätyvät samaan avoimeen aulaan automaattisesti ja nimettöminä, kuten Maastohiihdossa.

**Tilanne 28.12.:** Mäkihyppy on toteutettu (vuorot, katselu painallusten avulla, tulostaulu kierrosten välissä). Seuraavaksi Suksipeli ja Big air samalla mallilla.

## Hyppypelien katselu (päätetty 28.12.)
- Muut näkevät vuorossa olevan hypyn lähes suorana, 1–2 sekunnin viiveellä. Viive tasoittaa verkon katkot.
- Verkossa kulkevat vain hyppääjän painallukset (Lähde, Ponnista, Telemark ja nojaus eteen tai taakse) laskenta-askeleen numeron kanssa. Katsojan puhelin laskee hypyn itse samalla koodilla ja samalla tuulella (`S.seed` kisan siemenestä).
- **Mäkihyppy nyt:** `loop()` jakaa ruudun ajan vaihtelevan mittaisiin askeliin, joten eri puhelimissa lento eroaa hieman. Siksi laskentaan tulee kiinteä askel (esim. 1/120 s ja kertymä). Yksinpelin tuntuma ja tähtirajat pysyvät käytännössä samoina, mutta tarkistetaan automaattipelaajalla.
- Eri selaimet voivat laskea `Math.sin`-funktion viimeiset desimaalit eri tavalla. Siksi pisteet ja pituus tulevat aina hyppääjän puhelimelta, ja uusinta on vain näytös. Lisäksi hyppääjä lähettää paikkansa noin kerran sekunnissa, ja katsojan näytös korjautuu sen mukaan, jos se on alkanut erota.
- Tulos näkyy taululla vasta, kun hyppy on näytetty kaikille.

## Avoimet kysymykset
- Tason laskenta: kuka tallentaa luvun, ja näkyykö se vieraille vai vain kirjautuneille?
