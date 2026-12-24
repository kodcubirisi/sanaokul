/* Açılış */
icKur(); degis(depo.al('tasarim', {})); boyaDugme();
$('#bolumler').innerHTML = ['gez', 'ic', 'drone', 'ory', 'tur', 'tatbikat', 'tasarla', 'kodla', 'film'].map(k => `<button data-b="${k}">${BOLUMLER[k].ad}</button>`).join('');
$('#bolumler').addEventListener('click', o => o.target.dataset.b && o.target.dataset.b !== bolum && bolumAc(o.target.dataset.b));
$('#ortam').checked = ortam.acik; zilYaz();
boyutla(); git(ACI.genel); Object.assign(durum, kopya(hedef)); bolumAc('gez');
setTimeout(() => $('#ipucu').classList.add('git'), 7000);
/* Sayfa yenilenirse aynı bölümden devam (tasarım, kod, klipler ve plan zaten tarayıcıda saklanır) */
{ const hot = window.claude?.hot; hot?.snapshot?.(() => ({ bolum, hedef, zaman:S.zaman }));
  const basla = d => { if (d?.bolum && BOLUMLER[d.bolum]) { degis({ zaman:d.zaman }); bolumAc(d.bolum); hedef = kopya(d.hedef); Object.assign(durum, kopya(hedef)); } cizer.setAnimationLoop(kare); };
  hot?.ready ? hot.ready(basla) : basla(hot?.data); }
