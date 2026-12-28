// Kaksinpelin ja avoimen aulan (Realtime Database) sääntöjen testit. Aja kansiossa test: npm test
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { ref, set, update, get, remove, serverTimestamp } from 'firebase/database';

const K = 'ABCD2345', P = `kaksinpeli/${K}`;
let env, yhteydet = {};
const db = uid => yhteydet[uid] ??= env.authenticatedContext(uid).database();
const luo = (uid, k = K, rata = 2, avoin = false) => update(ref(db(uid)), { [`kaksinpeli/${k}/luoja`]: uid, [`kaksinpeli/${k}/rata`]: rata, [`kaksinpeli/${k}/luotu`]: serverTimestamp(),
  ...(avoin ? { [`kaksinpeli/${k}/avoin`]: true, [`aulat/${k}`]: { rata, luotu: serverTimestamp() } } : {}), [`kaksinpeli/${k}/pelaajat/${uid}`]: { nimi: uid, yhteys: true } });
const liity = (uid, k = K, i = 1) => update(ref(db(uid)), { [`kaksinpeli/${k}/paikat/${i}`]: uid, [`kaksinpeli/${k}/pelaajat/${uid}`]: { nimi: uid, yhteys: true } });

before(async () => { env = await initializeTestEnvironment({ projectId: 'demo-joulupelit', database: { rules: readFileSync('../database.rules.json', 'utf8'), host: '127.0.0.1', port: 9000 } }) });
after(() => env.cleanup());
beforeEach(async () => { await env.clearDatabase(); yhteydet = {} });

test('kisan voi luoda ja toinen voi liittyä', async () => {
  await assertSucceeds(luo('aino'));
  await assertSucceeds(liity('eero'));
  await assertSucceeds(get(ref(db('eero'), P)));
});

test('kisaa ei voi luoda väärällä koodilla, toisen nimissä eikä varatulla koodilla', async () => {
  await assertFails(luo('aino', 'abc'));
  await assertFails(update(ref(db('aino')), { [`${P}/luoja`]: 'eero', [`${P}/rata`]: 1 }));
  await luo('aino');
  await assertFails(luo('eero'));
  await assertFails(set(ref(db('eero'), `${P}/rata`), 4));
});

test('ilman kirjautumista ei näe eikä liity, eikä koodikisoja voi listata', async () => {
  await luo('aino');
  const v = env.unauthenticatedContext().database();
  await assertFails(get(ref(v, P)));
  await assertFails(update(ref(v), { [`${P}/paikat/1`]: 'x', [`${P}/pelaajat/x`]: { nimi: 'x', yhteys: true } }));
  await assertFails(get(ref(db('eero'), 'kaksinpeli')));
  await assertFails(get(ref(v, 'aulat')));
});

test('kisaan mahtuu neljä, eikä alkaneeseen kisaan voi liittyä', async () => {
  await luo('aino'); await liity('eero'); await liity('mari', K, 2); await liity('olli', K, 3);
  await assertFails(liity('pia', K, 3));
  await assertFails(liity('pia', K, 4));
  await luo('aino', 'QQQQ2345');
  await assertSucceeds(set(ref(db('aino'), 'kaksinpeli/QQQQ2345/alku'), Date.now() + 5000));
  await assertFails(liity('mari', 'QQQQ2345'));
  await assertFails(liity('eero', 'EIOLE234'));
});

test('vain kisan jäsen asettaa lähtöhetken, kerran ja lähitulevaisuuteen', async () => {
  await luo('aino'); await liity('eero');
  await assertFails(set(ref(db('mari'), `${P}/alku`), Date.now() + 5000));
  await assertFails(set(ref(db('aino'), `${P}/alku`), Date.now() - 1000));
  await assertFails(set(ref(db('aino'), `${P}/alku`), Date.now() + 120000));
  await assertSucceeds(set(ref(db('eero'), `${P}/alku`), Date.now() + 5000));
  await assertFails(set(ref(db('aino'), `${P}/alku`), Date.now() + 8000));
});

test('oman sijainnin, ajan ja valmiuden voi päivittää, toisen ei', async () => {
  await luo('aino'); await liity('eero');
  await assertSucceeds(update(ref(db('eero'), `${P}/pelaajat/eero`), { x: 120.5, t: 31.2, valmis: true }));
  await assertSucceeds(update(ref(db('eero'), `${P}/pelaajat/eero`), { aika: 88.4, yhteys: false }));
  await assertFails(update(ref(db('eero'), `${P}/pelaajat/aino`), { x: 1 }));
  await assertFails(update(ref(db('eero'), `${P}/pelaajat/eero`), { x: -5 }));
  await assertFails(update(ref(db('eero'), `${P}/pelaajat/eero`), { valmis: 'joo' }));
  await assertFails(update(ref(db('eero'), `${P}/pelaajat/eero`), { roska: 1 }));
  await assertFails(update(ref(db('eero'), `${P}/pelaajat/eero`), { nimi: 'x'.repeat(25) }));
});

test('ilman paikkaa ei voi lisätä itseään pelaajaksi', async () => {
  await luo('aino');
  await assertFails(set(ref(db('eero'), `${P}/pelaajat/eero`), { nimi: 'eero', yhteys: true }));
  await assertFails(update(ref(db('aino')), { [`${P}/paikat/1`]: 'aino' }));
  await assertFails(update(ref(db('eero')), { [`${P}/paikat/1`]: 'mari', [`${P}/pelaajat/eero`]: { nimi: 'eero', yhteys: true } }));
});

test('luoja voi poistaa kisan, muut voivat poistaa vain itsensä', async () => {
  await luo('aino'); await liity('eero');
  await assertFails(remove(ref(db('eero'), P)));
  await assertSucceeds(update(ref(db('eero')), { [`${P}/paikat/1`]: null, [`${P}/pelaajat/eero`]: null }));
  await assertSucceeds(remove(ref(db('aino'), P)));
});

test('avoin aula näkyy luettelossa, ja siihen mahtuu neljä', async () => {
  await assertSucceeds(luo('aino', K, 1, true));
  await assertSucceeds(get(ref(db('eero'), 'aulat')));
  for (const [i, u] of [[1, 'eero'], [2, 'mari'], [3, 'olli']]) await assertSucceeds(liity(u, K, i));
  await assertFails(liity('pia', K, 3));
  await assertFails(liity('pia', K, 4));
  await assertSucceeds(update(ref(db('mari')), { [`${P}/paikat/2`]: null, [`${P}/pelaajat/mari`]: null }));
  await assertSucceeds(liity('pia', K, 2));
});

test('aulaluetteloon ei voi lisätä koodikisaa eikä toisen kisaa', async () => {
  await luo('aino');
  await assertFails(set(ref(db('aino'), `aulat/${K}`), { rata: 2, luotu: serverTimestamp() }));
  await assertFails(set(ref(db('eero'), `aulat/QQQQ2345`), { rata: 2, luotu: serverTimestamp() }));
});

test('alkanut aula poistuu luettelosta, keskeneräistä ei voi poistaa muu kuin luoja', async () => {
  await luo('aino', K, 1, true); await liity('eero');
  await assertFails(remove(ref(db('eero'), `aulat/${K}`)));
  await assertSucceeds(update(ref(db('eero')), { [`${P}/alku`]: Date.now() + 5000, [`aulat/${K}`]: null }));
  await luo('aino', 'QQQQ2345', 1, true);
  await assertSucceeds(remove(ref(db('aino'), 'aulat/QQQQ2345')));
});

test('kisalla voi olla pelin nimi ja siemen, mutta vain sallittu peli', async () => {
  const k = (peli, siemen = 5) => update(ref(db('aino')), { [`${P}/luoja`]: 'aino', [`${P}/rata`]: 0, [`${P}/peli`]: peli, [`${P}/siemen`]: siemen, [`${P}/luotu`]: serverTimestamp(), [`${P}/avoin`]: true,
    [`aulat/${K}`]: { rata: 0, peli, luotu: serverTimestamp() }, [`${P}/pelaajat/aino`]: { nimi: 'aino', yhteys: true } });
  await assertFails(k('shakki'));
  await assertFails(k('makihyppy', 5000));
  await assertSucceeds(k('makihyppy'));
  await assertFails(set(ref(db('aino'), `${P}/peli`), 'maastohiihto'));
  await assertSucceeds(get(ref(db('eero'), `aulat/${K}`)));
});

test('hypyn saa kirjoittaa vain itselleen, vain jäsen ja vasta lähdön jälkeen', async () => {
  const h = { k: serverTimestamp(), l: '0:p;40:p', n: 40 };
  await luo('aino'); await liity('eero');
  await assertFails(set(ref(db('eero'), `${P}/hypyt/eero/0`), h));
  await set(ref(db('aino'), `${P}/alku`), Date.now() + 5000);
  await assertSucceeds(set(ref(db('eero'), `${P}/hypyt/eero/0`), h));
  await assertSucceeds(update(ref(db('eero'), `${P}/hypyt/eero/0`), { l: '0:p;40:p;90:h1', n: 120, t: '95|69|17,17,16|119|2|0' }));
  await assertSucceeds(set(ref(db('aino'), `${P}/hypyt/aino/2`), h));
  await assertFails(set(ref(db('eero'), `${P}/hypyt/aino/1`), h));
  await assertFails(set(ref(db('mari'), `${P}/hypyt/mari/0`), h));
  await assertFails(set(ref(db('eero'), `${P}/hypyt/eero/x`), h));
  await assertFails(set(ref(db('eero'), `${P}/hypyt/eero/1`), { ...h, roska: 1 }));
  await assertFails(set(ref(db('eero'), `${P}/hypyt/eero/1`), { ...h, l: 'x'.repeat(8001) }));
  await assertFails(set(ref(db('eero'), `${P}/hypyt/eero/1`), { l: '', n: 0 }));
});
