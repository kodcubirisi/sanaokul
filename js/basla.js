/* Açılış */
icKur(); degis(depo.al('tasarim', {})); boyaDugme();
admin.menu();
$('#bolumler').addEventListener('click', o => o.target.dataset.b && o.target.dataset.b !== bolum && bolumAc(o.target.dataset.b));
$('#ortam').checked = ortam.acik; zilYaz();
boyutla(); git(ACI.genel); Object.assign(durum, kopya(hedef)); bolumAc(admin.ilk());
setTimeout(() => $('#ipucu').classList.add('git'), 7000);
/* Sayfa yenilenirse aynı bölümden devam (tasarım, kod, klipler ve plan zaten tarayıcıda saklanır) */
{ const hot = window.claude?.hot; hot?.snapshot?.(() => ({ bolum, hedef, zaman:S.zaman }));
  const basla = d => { if (d?.bolum && BOLUMLER[d.bolum] && admin.izinli(d.bolum)) { degis({ zaman:d.zaman }); bolumAc(d.bolum); hedef = kopya(d.hedef); Object.assign(durum, kopya(hedef)); } cizer.setAnimationLoop(kare); };
  hot?.ready ? hot.ready(basla) : basla(hot?.data); }
