# Joulupelit

Selaimessa pelattavia joulupelejä puhelimelle.

- `index.html`: pelivalikko, joka avaa pelit kehykseen
- `porolento.html`: Porolento, lentopeli yhdellä sormella
- `paja.html`: Pukin paja, liukuhihnapeli
- `tonttutehdas.html`: Tonttutehdas, pieni tehtaanrakennuspulma
- `porolento.jpg`, `paja.jpg`, `tonttutehdas.jpg`: valikon kuvat

Pelien säädöt ovat kunkin tiedoston alussa. Edistyminen tallentuu selaimen localStorageen.
Valikko kannattaa avata paikallisen palvelimen kautta: `python3 -m http.server`.
