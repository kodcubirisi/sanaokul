/* Özel günler takvimi: okulun hangi gün hangi süsle açılacağı.
   gun: [ay, gün] her yıl aynı; once: kaç gün önceden süslensin. Ramazan ve karne tarihleri yıla göre değişir. */
const GUNLER = {
  cumhuriyet:{ ad:'29 Ekim Cumhuriyet Bayramı', gun:[10, 29], once:3, y:'Bayraklar, kırmızı beyaz balonlar, çiçekten 1923 yazısı' },
  kasim:{ ad:'10 Kasım Atatürk’ü Anma Günü', gun:[11, 10], once:0, y:'Bayrak yarıda, büstün önünde çelenk ve karanfiller' },
  karne:{ ad:'Karne günü', once:0, y:'Renkli balonlar, öğrencilerin elinde karneler' },
  ramazan:{ ad:'Ramazan ayı', once:0, y:'Mahya, fenerler ve hilal. Akşam ve gece ışıldar' },
  canakkale:{ ad:'18 Mart Çanakkale Zaferi', gun:[3, 18], once:1, y:'Bayraklar, çiçekten 1915 yazısı, büstün önünde çelenk' },
  nisan:{ ad:'23 Nisan Çocuk Bayramı', gun:[4, 23], once:3, y:'Rengârenk balonlar, çocuk resimleri, elde bayraklar' } };
/* Diyanet takvimi: ilk oruç günü ve arife. Listede olmayan yılda tarayıcının hicri takvimi kullanılır (bir gün oynayabilir) */
const RAMAZAN = [['2026-02-19', '2026-03-19'], ['2027-02-08', '2027-03-08']], KARNE0 = ['2027-01-22', '2027-06-25'];
const gunYaz = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, karneler = () => { const k = depo.al('karne', null); return Array.isArray(k) ? k.map(String) : KARNE0; };
const hicriAy = d => { try { return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month:'numeric' }).format(d).replace(/\D/g, ''); } catch { return 0; } };
function gunBul(d) {
  const y = d.getFullYear(), s = gunYaz(d); if (karneler().includes(s)) return 'karne';
  for (const [k, g] of Object.entries(GUNLER)) if (g.gun) { const f = Math.round((new Date(y, g.gun[0] - 1, g.gun[1]) - new Date(y, d.getMonth(), d.getDate())) / 864e5); if (f >= 0 && f <= g.once) return k; }
  const l = RAMAZAN.filter(r => +r[0].slice(0, 4) === y); return (l.length ? l.some(r => s >= r[0] && s <= r[1]) : hicriAy(d) === 9) ? 'ramazan' : null;
}
/* bugünden sonra gelen ilk özel gün: [anahtar, tarih, kaç gün kaldığı] */
function gunSiradaki(d) { const b = gunBul(d); let ayri = !b; for (let i = 1; i < 370; i++) { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i), k = gunBul(t); if (k !== b) ayri = true; if (k && ayri) { const n = GUNLER[k].gun ? GUNLER[k].once : 0, g = new Date(t.getFullYear(), t.getMonth(), t.getDate() + n); return [k, g, i + n]; } } return null; }
/* ayar: oto (tarihe göre), yok ya da bir günün anahtarı */
const gunAyar = () => { const a = depo.al('gunAyar', 'oto'); return a === 'yok' || Object.hasOwn(GUNLER, a) ? a : 'oto'; }, gunSec = () => { const a = gunAyar(); return a === 'oto' ? gunBul(new Date()) : a === 'yok' ? null : a; };
