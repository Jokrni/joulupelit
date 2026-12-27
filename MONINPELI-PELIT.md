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

## Ehdotettu järjestys
1. **Yhteinen pohja:** kisaan tulee kenttä `peli`, ja säännöt hyväksyvät vain listassa olevat pelit ja niiden ratamäärät. Maastohiihdon vanha kisa toimii edelleen. Pelin valikkoruudut (Moninpeli, Aula, Tulos) siirtyvät valikkoon yhteisiksi, jottei jokaiseen peliin kopioida samaa koodia.
2. **Kelkkamäki:** lähin Maastohiihtoa, joten se kokeilee yhteisen pohjan heti.
3. **Mäkihyppy:** tuo kierrosmallin. Suksipeli ja Big air seuraavat samalla mallilla.
4. **Porotallin haaste:** ensimmäinen moninpeli, joka ei vaadi samaa hetkeä.
5. **Tonttukortit:** suurin työ, joten se tehdään viimeisenä, kun muut toimivat.

## Tekniset muutokset
- `kaksinpeli/<koodi>/peli`: pelin nimi. Jos sitä ei ole, peli on maastohiihto, jotta vanhat kisat toimivat. Aulaluettelossa on sama kenttä, ja Pelaa nyt etsii vain saman pelin aulat.
- Pelaajan kentät kierrosmallissa: `kierros` ja `pisteet`. Sääntöihin tulevat rajat samoin kuin `x`- ja `t`-kentille.
- Yhteinen siemen arvotaan kisan luonnissa (`siemen`), ja kaikki pelit käyttävät sitä tuuleen, mäkeen ja sekoitukseen.
- Haaste (Porotalli): `haasteet/<koodi>` sisältää haastajan poron arvot ja siemenen. Se vanhenee viikossa. Vastaajan tulos tallennetaan samaan paikkaan.
- Testit: jokainen uusi kenttä saa testin (`test/kaksinpeli.test.js`), ja jokainen peli testataan kahdella selaimella emulaattoreissa ennen julkaisua.

## Avoimet kysymykset
- Saako avoimen aulan Pelaa nyt -kisassa valita pelin vai radan, vai arvotaanko rata kuten nyt?
- Näkyykö kierrosmallin tulos myös ryhmän tulostaululla, vai pysyykö moninpeli erillään?
- Porotallin haaste: kulkeeko se vain koodilla, vai myös ryhmän sisällä ilman koodia?
