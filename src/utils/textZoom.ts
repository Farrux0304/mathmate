/**
 * Android'dagi "katta shrift" sozlamasi WebView ichida hamma matnni ko'paytiradi (px, rem va cqh ham),
 * lekin tugma va oraliqlar o'lchamini o'zgartirmaydi. Shu koeffitsientni o'lchab, :root ga
 * --text-zoom qilib yozamiz: CSS undan foydalanib yozuvni joyiga sig'diradi. Oddiy brauzerda qiymat 1.
 * Sozlama o'zgarsa, Android ilovani qayta yaratadi, shuning uchun bir marta o'lchash yetarli.
 */
export function applyTextZoom(): void {
  const probe = document.createElement('div');
  probe.textContent = '0';
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px;line-height:1';
  document.body.appendChild(probe);
  const zoom = probe.offsetHeight / 100;
  probe.remove();
  document.documentElement.style.setProperty('--text-zoom', String(zoom > 0 ? zoom : 1));
}
