// Tulostaulun tietoturvasääntöjen testit. Aja kansiossa test: npm install && npm test
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, deleteDoc, collection, getDocs, writeBatch, serverTimestamp, Timestamp } from 'firebase/firestore';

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
