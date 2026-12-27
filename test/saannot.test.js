// Tulostaulun tietoturvasääntöjen testit. Aja kansiossa test: npm install && npm test
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, writeBatch, serverTimestamp, Timestamp } from 'firebase/firestore';

const KOODI = 'ABCD2345';
let env, yhteydet = {};
const db = uid => yhteydet[uid] ??= env.authenticatedContext(uid).firestore();
const ryhma = (d, k = KOODI) => doc(d, 'ryhmat', k);
const jasen = (d, uid, k = KOODI) => doc(d, 'ryhmat', k, 'jasenet', uid);
const tulos = (d, uid, k = KOODI) => doc(d, 'ryhmat', k, 'tulokset', 'porolento_' + uid);
const oma = (uid, n, nimi = uid) => ({ uid, nimimerkki: nimi, peli: 'porolento', tulos: n, aika: serverTimestamp() });

async function liity(uid, nimi = uid) {
  await setDoc(jasen(db(uid), uid), { nimimerkki: nimi, liittyi: serverTimestamp() });
}

before(async () => {
  env = await initializeTestEnvironment({ projectId: 'demo-joulupelit', firestore: { rules: readFileSync('../firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 } });
});
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  yhteydet = {};
  const b = writeBatch(db('aino'));
  b.set(ryhma(db('aino')), { nimi: 'Perhe', luotu: serverTimestamp() });
  b.set(jasen(db('aino'), 'aino'), { nimimerkki: 'aino', liittyi: serverTimestamp() });
  await b.commit();
});

test('ryhmän ja jäsenyyden voi luoda yhdellä kertaa', async () => {
  const d = db('eero'), b = writeBatch(d);
  b.set(ryhma(d, 'XYZW2345'), { nimi: 'Kaverit', luotu: serverTimestamp() });
  b.set(jasen(d, 'eero', 'XYZW2345'), { nimimerkki: 'Eero', liittyi: serverTimestamp() });
  await assertSucceeds(b.commit());
});

test('ryhmää ei voi luoda väärällä koodilla, ylimääräisillä kentillä tai ilman kirjautumista', async () => {
  await assertFails(setDoc(ryhma(db('eero'), 'abc'), { nimi: 'X', luotu: serverTimestamp() }));
  await assertFails(setDoc(ryhma(db('eero'), 'QQQQ2345'), { nimi: 'X', luotu: serverTimestamp(), roska: 1 }));
  await assertFails(setDoc(ryhma(db('eero'), 'QQQQ2345'), { nimi: 'x'.repeat(31), luotu: serverTimestamp() }));
  await assertFails(setDoc(ryhma(yhteydet.vieras ??= env.unauthenticatedContext().firestore(), 'QQQQ2345'), { nimi: 'X', luotu: serverTimestamp() }));
});

test('olemassa olevaa ryhmää ei voi korvata eikä poistaa', async () => {
  await assertFails(setDoc(ryhma(db('eero')), { nimi: 'Kaapattu', luotu: serverTimestamp() }));
  await assertFails(deleteDoc(ryhma(db('aino'))));
});

test('ryhmän saa koodilla, mutta ryhmiä ei voi listata', async () => {
  await assertSucceeds(getDoc(ryhma(db('eero'))));
  await assertFails(getDocs(collection(db('eero'), 'ryhmat')));
});

test('jäsenyys vain omalla tunnuksella ja olemassa olevaan ryhmään', async () => {
  await assertSucceeds(liity('eero', 'Eero'));
  await assertFails(setDoc(jasen(db('eero'), 'mari'), { nimimerkki: 'Mari', liittyi: serverTimestamp() }));
  await assertFails(setDoc(jasen(db('eero'), 'eero', 'EIOLE234'), { nimimerkki: 'Eero', liittyi: serverTimestamp() }));
  await assertFails(setDoc(jasen(db('eero'), 'eero'), { nimimerkki: 'x'.repeat(17), liittyi: serverTimestamp() }));
  await assertFails(setDoc(jasen(db('eero'), 'eero'), { nimimerkki: '', liittyi: serverTimestamp() }));
});

test('jäsenlistaa ei näe', async () => {
  await liity('eero');
  await assertFails(getDocs(collection(db('eero'), 'ryhmat', KOODI, 'jasenet')));
  await assertFails(getDoc(jasen(db('eero'), 'aino')));
});

test('oman tuloksen voi lähettää ja parantaa, mutta ei huonontaa', async () => {
  await assertSucceeds(setDoc(tulos(db('aino'), 'aino'), oma('aino', 50)));
  await assertSucceeds(setDoc(tulos(db('aino'), 'aino'), oma('aino', 80)));
  await assertFails(setDoc(tulos(db('aino'), 'aino'), oma('aino', 10)));
});

test('toisen tulosta ei voi kirjoittaa eikä poistaa', async () => {
  await setDoc(tulos(db('aino'), 'aino'), oma('aino', 50));
  await liity('eero');
  await assertFails(setDoc(tulos(db('eero'), 'aino'), oma('aino', 99)));
  await assertFails(setDoc(tulos(db('eero'), 'aino'), oma('eero', 99, 'eero')));
  await assertFails(deleteDoc(tulos(db('eero'), 'aino')));
});

test('tulos vaatii jäsenyyden, oikean nimimerkin, pelin, kokonaisluvun ja palvelimen ajan', async () => {
  await assertFails(setDoc(tulos(db('eero'), 'eero'), oma('eero', 5)));
  await assertFails(setDoc(tulos(db('aino'), 'aino'), oma('aino', 5, 'joku muu')));
  await assertFails(setDoc(tulos(db('aino'), 'aino'), { ...oma('aino', 5), peli: 'paja' }));
  await assertFails(setDoc(tulos(db('aino'), 'aino'), oma('aino', 5.5)));
  await assertFails(setDoc(tulos(db('aino'), 'aino'), oma('aino', 100001)));
  await assertFails(setDoc(tulos(db('aino'), 'aino'), { ...oma('aino', 5), aika: Timestamp.fromMillis(0) }));
  await assertFails(setDoc(doc(db('aino'), 'ryhmat', KOODI, 'tulokset', 'porolento_eero'), oma('aino', 5)));
});

test('tulokset näkyvät vain jäsenille', async () => {
  await setDoc(tulos(db('aino'), 'aino'), oma('aino', 50));
  await assertSucceeds(getDocs(collection(db('aino'), 'ryhmat', KOODI, 'tulokset')));
  await assertFails(getDocs(collection(db('eero'), 'ryhmat', KOODI, 'tulokset')));
  await assertFails(getDoc(tulos(db('eero'), 'aino')));
});

test('ryhmästä poistuminen poistaa oman tuloksen ja jäsenyyden', async () => {
  await setDoc(tulos(db('aino'), 'aino'), oma('aino', 50));
  await assertSucceeds(deleteDoc(tulos(db('aino'), 'aino')));
  await assertSucceeds(deleteDoc(jasen(db('aino'), 'aino')));
  await assertFails(getDocs(collection(db('aino'), 'ryhmat', KOODI, 'tulokset')));
});

test('nimimerkin vaihto ja tulos yhdellä kertaa', async () => {
  await setDoc(tulos(db('aino'), 'aino'), oma('aino', 50));
  const d = db('aino'), b = writeBatch(d);
  b.set(jasen(d, 'aino'), { nimimerkki: 'Aino', liittyi: serverTimestamp() });
  b.set(tulos(d, 'aino'), oma('aino', 50, 'Aino'));
  await assertSucceeds(b.commit());
});

// ---- Profiilit (Google) ja vieraiden lista ----
const gdb = uid => yhteydet['g' + uid] ??= env.authenticatedContext(uid, { firebase: { sign_in_provider: 'google.com' } }).firestore();
const adb = uid => yhteydet['a' + uid] ??= env.authenticatedContext(uid, { firebase: { sign_in_provider: 'anonymous' } }).firestore();
const profiili = (d, uid) => doc(d, 'profiilit', uid), vieras = (d, uid) => doc(d, 'vieraat', uid);
const pdata = (n, e = { paja: 12, kalenteri: 24 }, nimi = 'Aino') => ({ nimimerkki: nimi, porolento: n, edistys: e, aika: serverTimestamp() });
const vdata = (n, nimi = 'Reipas Poro 42') => ({ nimi, porolento: n, aika: serverTimestamp() });

test('Google-käyttäjä tekee oman profiilin ja näkee muiden profiilit', async () => {
  await assertSucceeds(setDoc(profiili(gdb('aino'), 'aino'), pdata(50)));
  await assertSucceeds(setDoc(profiili(gdb('eero'), 'eero'), pdata(20, {}, 'Eero')));
  await assertSucceeds(getDoc(profiili(gdb('eero'), 'aino')));
  await assertSucceeds(getDocs(collection(gdb('eero'), 'profiilit')));
});

test('nimetön käyttäjä ei näe eikä tee profiileja', async () => {
  await setDoc(profiili(gdb('aino'), 'aino'), pdata(50));
  await assertFails(getDoc(profiili(adb('eero'), 'aino')));
  await assertFails(getDocs(collection(adb('eero'), 'profiilit')));
  await assertFails(setDoc(profiili(adb('eero'), 'eero'), pdata(5)));
});

test('profiili: ei toisen puolesta, ei tuntemattomia pelejä, ei huonompaa ennätystä', async () => {
  await setDoc(profiili(gdb('aino'), 'aino'), pdata(50));
  await assertFails(setDoc(profiili(gdb('eero'), 'aino'), pdata(99)));
  await assertFails(setDoc(profiili(gdb('aino'), 'aino'), pdata(60, { roska: 1 })));
  await assertFails(setDoc(profiili(gdb('aino'), 'aino'), pdata(60, { paja: 'paljon' })));
  await assertFails(setDoc(profiili(gdb('aino'), 'aino'), pdata(60, { paja: 5000 })));
  await assertFails(setDoc(profiili(gdb('aino'), 'aino'), pdata(10)));
  await assertFails(setDoc(profiili(gdb('aino'), 'aino'), pdata(60, {}, 'x'.repeat(17))));
  await assertSucceeds(setDoc(profiili(gdb('aino'), 'aino'), pdata(60, { paja: 18, tonttukoodi: 48 })));
  await assertFails(deleteDoc(profiili(gdb('eero'), 'aino')));
  await assertSucceeds(deleteDoc(profiili(gdb('aino'), 'aino')));
});

test('vieras näyttää ennätyksensä valmiista sanoista kootulla nimellä', async () => {
  await assertSucceeds(setDoc(vieras(adb('mari'), 'mari'), vdata(30)));
  await assertSucceeds(setDoc(vieras(adb('mari'), 'mari'), vdata(30, 'Lämmin Kynttilä 7')));
  await assertFails(setDoc(vieras(adb('mari'), 'mari'), vdata(30, 'Mari Virtanen')));
  await assertFails(setDoc(vieras(adb('mari'), 'mari'), vdata(30, 'Reipas Poro 100')));
  await assertFails(setDoc(vieras(adb('mari'), 'mari'), vdata(10)));
  await assertFails(setDoc(vieras(adb('mari'), 'eero'), vdata(99)));
  await assertFails(setDoc(vieras(gdb('aino'), 'aino'), vdata(99)));
});

test('vieraiden listan näkevät kaikki kirjautuneet, ja oman rivin voi poistaa', async () => {
  await setDoc(vieras(adb('mari'), 'mari'), vdata(30));
  await assertSucceeds(getDocs(collection(adb('eero'), 'vieraat')));
  await assertSucceeds(getDocs(collection(gdb('aino'), 'vieraat')));
  await assertFails(getDocs(collection(yhteydet.vieras2 ??= env.unauthenticatedContext().firestore(), 'vieraat')));
  await assertFails(deleteDoc(vieras(adb('eero'), 'mari')));
  await assertSucceeds(deleteDoc(vieras(adb('mari'), 'mari')));
});

// ---- Ratojen tulostaulut ----
const rata = (d, c, uid, r = 'suksipeli_0') => doc(d, 'radat', r, c, uid);
const rdata = (n, nimi) => ({ nimi, tulos: n, aika: serverTimestamp() });

test('vieras lähettää radan tuloksen vieraiden listaan valmiilla nimellä', async () => {
  await assertSucceeds(setDoc(rata(adb('mari'), 'vieraat', 'mari'), rdata(500, 'Reipas Poro 42')));
  await assertSucceeds(setDoc(rata(adb('mari'), 'vieraat', 'mari'), rdata(700, 'Reipas Poro 42')));
  await assertFails(setDoc(rata(adb('mari'), 'vieraat', 'mari'), rdata(600, 'Reipas Poro 42')));
  await assertFails(setDoc(rata(adb('mari'), 'vieraat', 'mari', 'suksipeli_9'), rdata(1, 'Reipas Poro 42')));
  await assertFails(setDoc(rata(adb('mari'), 'vieraat', 'mari', 'paja_0'), rdata(1, 'Reipas Poro 42')));
  await assertFails(setDoc(rata(adb('mari'), 'vieraat', 'mari', 'suksipeli_1'), rdata(1, 'Mari')));
  await assertFails(setDoc(rata(adb('mari'), 'vieraat', 'eero'), rdata(1, 'Reipas Poro 42')));
  await assertFails(setDoc(rata(adb('mari'), 'kirjautuneet', 'mari'), rdata(1, 'Reipas Poro 42')));
});

test('kirjautunut lähettää tuloksen profiilin nimimerkillä', async () => {
  await assertFails(setDoc(rata(gdb('aino'), 'kirjautuneet', 'aino'), rdata(500, 'Aino')));
  await setDoc(profiili(gdb('aino'), 'aino'), pdata(1));
  await assertSucceeds(setDoc(rata(gdb('aino'), 'kirjautuneet', 'aino'), rdata(500, 'Aino')));
  await assertFails(setDoc(rata(gdb('aino'), 'kirjautuneet', 'aino', 'suksipeli_1'), rdata(500, 'Joku muu')));
  await assertFails(setDoc(rata(gdb('aino'), 'vieraat', 'aino'), rdata(500, 'Reipas Poro 42')));
});

test('vieraiden listan näkevät kaikki, kirjautuneiden vain kirjautuneet', async () => {
  await assertSucceeds(getDocs(collection(adb('mari'), 'radat', 'suksipeli_0', 'vieraat')));
  await assertSucceeds(getDocs(collection(gdb('aino'), 'radat', 'suksipeli_0', 'vieraat')));
  await assertSucceeds(getDocs(collection(gdb('aino'), 'radat', 'suksipeli_0', 'kirjautuneet')));
  await assertFails(getDocs(collection(adb('mari'), 'radat', 'suksipeli_0', 'kirjautuneet')));
});

test('oman radan tuloksen voi poistaa, toisen ei', async () => {
  await setDoc(rata(adb('mari'), 'vieraat', 'mari'), rdata(5, 'Reipas Poro 42'));
  await assertFails(deleteDoc(rata(adb('eero'), 'vieraat', 'mari')));
  await assertSucceeds(deleteDoc(rata(adb('mari'), 'vieraat', 'mari')));
  await assertSucceeds(deleteDoc(rata(gdb('aino'), 'kirjautuneet', 'aino', 'suksipeli_5')));
});

// ---- Kaksinpeli ----
const KISA = 'ABC234';
const kisa = (d, k = KISA) => doc(d, 'kisat', k);
const hiihtaja = (d, uid, k = KISA) => doc(d, 'kisat', k, 'hiihtajat', uid);
const kdata = (uid, o = {}) => ({ peli: 'maastohiihto', rata: 0, isanta: uid, vieras: null, kierros: 0, alku: null, luotu: serverTimestamp(), ...o });
const hdata = (o = {}) => ({ nimi: 'Reipas Poro 42', valmis: 0, x: 0, v: 0, t: 0, aika: 0, hetki: serverTimestamp(), ...o });
const pian = (s = 6) => Timestamp.fromMillis(Date.now() + s * 1000);
async function kaksi() {
  await setDoc(kisa(adb('mari')), kdata('mari'));
  await updateDoc(kisa(adb('eero')), { vieras: 'eero' });
}

test('kisan voi luoda vain omalla tunnuksella ja oikeilla tiedoilla', async () => {
  await assertSucceeds(setDoc(kisa(adb('mari')), kdata('mari')));
  await assertFails(setDoc(kisa(adb('eero')), kdata('eero')));
  await assertFails(setDoc(kisa(adb('eero'), 'ABC'), kdata('eero')));
  await assertFails(setDoc(kisa(adb('eero'), 'XYZ234'), kdata('mari')));
  await assertFails(setDoc(kisa(adb('eero'), 'XYZ234'), kdata('eero', { rata: 5 })));
  await assertFails(setDoc(kisa(adb('eero'), 'XYZ234'), kdata('eero', { peli: 'paja' })));
  await assertFails(setDoc(kisa(adb('eero'), 'XYZ234'), kdata('eero', { roska: 1 })));
  await assertFails(getDocs(collection(adb('eero'), 'kisat')));
});

test('kisaan mahtuu yksi vieras, ja vain vieras itse voi lähteä', async () => {
  await setDoc(kisa(adb('mari')), kdata('mari'));
  await assertFails(updateDoc(kisa(adb('eero')), { vieras: 'aino' }));
  await assertSucceeds(updateDoc(kisa(adb('eero')), { vieras: 'eero' }));
  await assertFails(updateDoc(kisa(adb('aino')), { vieras: 'aino' }));
  await assertFails(updateDoc(kisa(adb('aino')), { vieras: null }));
  await assertSucceeds(updateDoc(kisa(adb('eero')), { vieras: null }));
  await assertFails(deleteDoc(kisa(adb('eero'))));
  await assertSucceeds(deleteDoc(kisa(adb('mari'))));
});

test('vanhaan kisaan ei voi liittyä', async () => {
  await env.withSecurityRulesDisabled(c => setDoc(kisa(c.firestore()), kdata('mari', { luotu: Timestamp.fromMillis(Date.now() - 2 * 864e5) })));
  await assertFails(updateDoc(kisa(adb('eero')), { vieras: 'eero' }));
});

test('vain isäntä valitsee ladun ja aloittaa kisan', async () => {
  await setDoc(kisa(adb('mari')), kdata('mari'));
  await assertFails(updateDoc(kisa(adb('mari')), { kierros: 1, alku: pian() }));
  await updateDoc(kisa(adb('eero')), { vieras: 'eero' });
  await assertSucceeds(updateDoc(kisa(adb('mari')), { rata: 4 }));
  await assertFails(updateDoc(kisa(adb('mari')), { rata: 5 }));
  await assertFails(updateDoc(kisa(adb('eero')), { rata: 1 }));
  await assertFails(updateDoc(kisa(adb('eero')), { kierros: 1, alku: pian() }));
  await assertFails(updateDoc(kisa(adb('mari')), { kierros: 2, alku: pian() }));
  await assertFails(updateDoc(kisa(adb('mari')), { kierros: 1, alku: pian(60) }));
  await assertFails(updateDoc(kisa(adb('mari')), { isanta: 'eero' }));
  await assertSucceeds(updateDoc(kisa(adb('mari')), { kierros: 1, alku: pian() }));
});

test('hiihtäjän tiedot näkevät vain kisan pelaajat, ja kumpikin kirjoittaa vain omansa', async () => {
  await kaksi();
  await assertSucceeds(setDoc(hiihtaja(adb('mari'), 'mari'), hdata({ valmis: 1, x: 12.5, v: 6.2, t: 2.25 })));
  await assertSucceeds(getDoc(hiihtaja(adb('eero'), 'mari')));
  await assertFails(getDoc(hiihtaja(adb('aino'), 'mari')));
  await assertFails(setDoc(hiihtaja(adb('eero'), 'mari'), hdata()));
  await assertFails(setDoc(hiihtaja(adb('aino'), 'aino'), hdata()));
  await assertFails(setDoc(hiihtaja(adb('eero'), 'eero'), hdata({ nimi: 'x'.repeat(17) })));
  await assertFails(setDoc(hiihtaja(adb('eero'), 'eero'), hdata({ x: -1 })));
  await assertFails(setDoc(hiihtaja(adb('eero'), 'eero'), hdata({ aika: 'nopea' })));
  await assertFails(setDoc(hiihtaja(adb('eero'), 'eero'), hdata({ viesti: 'moi' })));
  await assertSucceeds(setDoc(hiihtaja(adb('eero'), 'eero'), hdata({ nimi: 'Eero' })));
  await assertFails(deleteDoc(hiihtaja(adb('eero'), 'mari')));
  await assertSucceeds(deleteDoc(hiihtaja(adb('mari'), 'eero')));
});
