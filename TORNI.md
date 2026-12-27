# Tornipuolustus: sumu ja jää

Suunnitelma pienestä tornipuolustuspelistä. Tiedosto on suunnitelma, ei pelin koodi. Peli on lempeä: vihollisia ei voi tappaa julmasti, eikä pelaaja menetä kaikkea kerralla.

## Idea
Sumu peittää tunturin, ja sen mukana kulkee sumuhiisiä kohti joulutähteä. Tontut rakentavat valotorneja, jotka karkottavat sumun ja pysäyttävät hiisiä. Tähti on pelin keskus: jos hiisi pääsee sen luo, tähti himmenee, mutta peli ei pääty. Kenttä yritetään uudelleen.

## Tornit (neljä)
- **Kynttilätorni:** perus. Valo karkottaa hiisiä ja paljastaa sumua.
- **Kellotorni:** hidastaa kaikkia lähellä olevia hiisiä äänellä.
- **Lumitorni:** jäädyttää tien hetkeksi. Hyvä hiitä vastaan ja sopii jäätielle.
- **Tähtitorni:** ei hyökkää, vaan antaa valoa kaikille muille torneille.

## Viholliset (kolme)
- **Sumuhiisi:** hidas perusvihollinen. Se kulkee suoraan tähteä kohti.
- **Jäänjänis:** nopea, mutta liukastuu jäällä. Jäätiellä se voi liukua ohi.
- **Pakkaskarhu:** hidas ja kestävä. Se pysähtyy tornien ääreen ja sulattaa jäätä.

## Sumu ja jää
- **Sumu:** osa kartasta on peitossa. Torni paljastaa lähellä olevan alueen, ja sumuhiisi näkyy vain paljastetulla alueella.
- **Jää:** tietyt ruudut ovat jäätä, joilla vihollinen liukuu. Lumitorni tekee jäätä lisää, ja kynttilätorni sulattaa sitä.

## Kulku
- **Aallot:** jokaisessa kentässä on 6–8 aaltoa. Aaltojen välissä pelaaja rakentaa.
- **Valo:** rakentaminen maksaa valoa. Valoa saa, kun hiisi karkotetaan.
- **Kentät:** viisi kenttää, joissa sumu ja jää lisääntyvät. Kentän jälkeen tulee vapaa tila.
- **Tähti:** jos hiisi pääsee tähdelle, tähti himmenee. Kolmen himmennyksen jälkeen kenttä alkaa alusta, mutta tähti ja torni säilyvät.

## Lempeys
- Olentoja ei tuhota missään muodossa. Ne karkotetaan valolla, eivätkä ne kuole eikä niitä voi vahingoittaa.
- Lumi- ja jääesteitä voi rikkoa (lumivallit ja jääkasat), koska ne ovat maastoa, eivät olentoja.
- Tähti ei tuhoudu, eikä pelaaja menetä kaikkea.
- Ei ääntä, joka pelottaisi, ja ei kovia tehosteita.

## Yhteydet muihin peleihin
- **Tunturiretki:** sumu on sama kuin retken sumu, ja sumuhiisi on tuttu hahmo.
- **Tonttukaupunki:** torneja voi rakentaa kylän ulkopuolelle.

## Ensimmäinen versio
- Yksi kenttä, kaksi tornia (kynttilä ja lumi) ja kaksi vihollista (sumuhiisi ja jäänjänis).
- Tallennus avaimella `torni-peli`, joka lisätään CLAUDE.md:n tallennuslistaan.
- Testaus puhelimella 390 x 760 ja 360 x 640.

## Avoimet kysymykset
- Halutaanko ensimmäisessä versiossa kaikki neljä tornia, vai vain kaksi?
- Pitääkö aaltojen välissä olla pakollinen odotusaika, vai voiko aaltoja käynnistää itse?
