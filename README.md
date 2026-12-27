# Joulupelit

Selaimessa pelattavia joulupelejä puhelimelle.

- `index.html`: pelivalikko, joka avaa pelit kehykseen
- `porolento.html`: Porolento, lentopeli yhdellä sormella
- `paja.html`: Pukin paja, liukuhihnapeli
- `tonttutehdas.html`: Tonttutehdas, pieni tehtaanrakennuspulma ja vapaa rakentelu
- `piippuposti.html`: Piippuposti, pakettien pudottelua savupiippuihin
- `maatila.html`: Muorin maatila, jouluinen maatilapeli
- `joulukeittio.html`: Joulukeittiö, jouluruokien kokkausta Muorin tiskillä
- `tonttukortit.html`: Tonttukortit, vuoropohjainen korttipeli ja oma tonttupakka
- `joulumarkkinat.html`: Joulumarkkinat, rauhallinen kauppapeli viiden torin välillä
- `pukintalo.html`: Pukin talo, Pukin arkea ja talon sisustamista
- `tonttukaupunki.html`: Tonttukaupunki, leppoisa kylänrakennuspeli
- `tonttutalo.html`: Tonttutalo, talojen rakentelua palikoista pienille lapsille, ei tarvitse osata lukea
- `tunturiretki.html`: Tunturiretki, leppoisa selviytymispeli lumisella tunturilla
- `kelkkamaki.html`: Kelkkamäki, mäenlaskua, hyppyjä ja voltteja yhdellä sormella
- `suksipeli.html`: Suksipeli, temppuhyppyjä suksilla yhdeksällä radalla
- `makihyppy.html`: Mäkihyppy, kolme pitkää hyppyä suurmäestä
- `bigair.html`: Big air, temppuhyppyjä kuudesta isosta hyppyristä
- `maastohiihto.html`: Maastohiihto, hiihtokisa musiikin tahdissa viidellä ladulla
- `porotalli.html`: Porotalli, porojen hakua, pelattavaa hoitoa ja harjoittelua sekä automaattisia kisoja
- `lumipallolinko.html`: Lumipallolinko, fysiikkapeli, jossa jää halkaistaan lumipalloilla
- `tonttukoodi.html`: Tonttukoodi, ohjelmointipulmia korteilla
- `kalenteri.html`: Joulukalenteri, 24 luukkua ja pieniä pelejä
- `musiikki/`: Sunolla tehdyt kappaleet, jotka soivat kymmenessä pelissä
- `porolento.jpg`, `paja.jpg`, `tonttutehdas.jpg`, `piippuposti.jpg`, `maatila.jpg`, `joulukeittio.jpg`, `joulumarkkinat.jpg`, `tonttukortit.jpg`, `pukintalo.jpg`, `tonttukaupunki.jpg`, `tonttutalo.jpg`, `tunturiretki.jpg`, `kelkkamaki.jpg`, `suksipeli.jpg`, `makihyppy.jpg`, `bigair.jpg`, `maastohiihto.jpg`, `porotalli.jpg`, `lumipallolinko.jpg`, `tonttukoodi.jpg`, `kalenteri.jpg`: valikon kuvat

Pelien säädöt ovat kunkin tiedoston alussa. Edistyminen tallentuu selaimen localStorageen. Valikon Varmuuskopio-napista sen saa koodina talteen ja toiseen laitteeseen.
Pelit ovat myös osoitteessa https://joulupukkipeli.web.app. Siellä valikossa on tulostaulu (Firebase, ks. `firestore.rules`): vieraiden lista, ryhmät kutsukoodilla ja Google-kirjautuneille profiilit. Kaikkea voi pelata ilman kirjautumista.
Valikko kannattaa avata paikallisen palvelimen kautta: `python3 -m http.server`.
