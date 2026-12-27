# Firebase-tulostaulu: suunnitelma

**Tilanne 27.12.:** toteutettu. Projekti on `joulupukkipeli` (Firestore eur3), osoite https://joulupukkipeli.web.app. Käytössä ovat ryhmät kahdeksan merkin kutsukoodilla (Porolento), vieraiden lista nimettömällä kirjautumisella, Google-profiilit ja Suksipelin ratojen tulostaulut. Lopulliset säännöt ovat tiedostossa `firestore.rules` (alla oleva luonnos on vanha), ja niillä on 21 testiä: `cd test && npm install && npm test`. Rakenne on kuvattu CLAUDE.md:ssä.

Tämä on vaiheittainen suunnitelma tulostaulun käyttöönotolle. Tiedosto on suunnitelma, ei pelin koodi. Firebase-projekti luodaan pelaajan omalla Google-tilillä.

## 1. Projektin luominen (pelaaja tekee)
1. Avaa [Firebase-konsoli](https://console.firebase.google.com) ja luo projekti, esim. `joulupelit-tulostaulu`.
2. Ota käyttöön **Firestore Database**, valitse **eur3** (EU) tai **europe-west** -alue, ja aloita **testitilassa** vain hetkeksi.
3. Ota käyttöön **Authentication**, ja salli **Anonymous**-kirjautuminen.
4. Lisää **Web-sovellus** projektiin ja kopioi `firebaseConfig`-tiedot. Ne eivät ole salaisuuksia, koska ne näkyvät selaimessa joka tapauksessa.

## 2. Tietomalli
```
ryhmat/{kutsukoodi}
  nimi: "Perhe Virtanen"
  luotu: aikaleima
  jasenet/{uid}
    nimimerkki: "Pelaaja"
  tulokset/{pelitunnus}_{uid}
    uid, nimimerkki, pelitunnus, tulos, aika
```
- **Kutsukoodi:** lyhyt, satunnainen merkkijono, esim. 6 merkkiä. Sitä ei voi arvata helposti.
- **Tulos:** vain yksi tulos per pelaaja ja pelitunnus. Uusi tulos korvaa vanhan vain, jos se on parempi.

## 3. Tietoturvasäännöt (luonnos)
Säännöt estävät muokkaamasta muiden tuloksia ja lukemasta muiden ryhmiä ilman kutsukoodia.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /ryhmat/{ryhma} {
      allow create: if request.auth != null
        && request.resource.data.keys().hasOnly(['nimi','luotu']);
      allow read: if request.auth != null;   // kutsukoodi on salaisuus
      match /jasenet/{uid} {
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
      match /tulokset/{tulosId} {
        allow read: if request.auth != null;
        allow create, update: if request.auth != null
          && request.resource.data.uid == request.auth.uid
          && request.resource.data.keys().hasOnly(['uid','nimimerkki','pelitunnus','tulos','aika'])
          && request.resource.data.nimimerkki.size() <= 16
          && request.resource.data.tulos is number;
        allow delete: if request.auth != null && resource.data.uid == request.auth.uid;
      }
    }
  }
}
```
**Huom.:** luonnos on tarkoitettu testattavaksi. Ennen käyttöönottoa se pitää testata Firebase-emulaattorilla, koska säännöissä on helppo tehdä virhe.

## 4. Koodin vaiheet (kun projekti on valmis)
1. Lisää Firebase-SDK sivulle CDN:n kautta, ei kääntäjää.
2. Kirjaudu anonyymisti, kun pelaaja avaa tulostaulun ensimmäisen kerran.
3. Pelaaja antaa nimimerkin ja liittyy ryhmään kutsukoodilla.
4. Pelin lopussa lähetetään tulos, jos se on parempi kuin aiempi.
5. Tulostaulu lukee ryhmän tulokset ja järjestää ne.
6. Yksinpeli toimii ilman verkkoa: tulos jää odottamaan ja lähetetään myöhemmin.

## 5. Testaus ennen julkaisua
- Emulaattorilla: sääntöjen testit (oma tulos sallittu, toisen tulos kielletty, liian pitkä nimimerkki kielletty).
- Puhelimella: tulos lähtee, ja tulostaulu näkyy kahdella laitteella.
- Verkkokatkos: tulos lähtee myöhemmin, eikä mitään menetetä.

## 6. Ennen julkaisua tarkistettavaa
- Alue on EU.
- Hinnoittelu ja ilmaisrajat on tarkistettu virallisesta lähteestä.
- Säännöt on testattu.
- Yksityisyysseloste on kirjoitettu lyhyesti: mitä tallennetaan (nimimerkki, tulos) ja miten sen voi poistaa.
