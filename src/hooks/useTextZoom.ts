import { useLayoutEffect, type RefObject } from 'react';

/**
 * Android'dagi "katta shrift" sozlamasi WebView ichida hamma matnni ko'paytiradi (px, rem va cqh ham).
 * Shu koeffitsientni o'lchab, elementga --text-zoom qilib yozamiz: CSS undan foydalanib
 * yozuvni tugma ichida ushlab turadi. Oddiy brauzerda qiymat 1 bo'ladi.
 */
export function useTextZoom(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const probe = document.createElement('div');
    probe.textContent = '0';
    probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px;line-height:1';
    document.body.appendChild(probe);
    const zoom = probe.offsetHeight / 100;
    probe.remove();
    el.style.setProperty('--text-zoom', String(zoom > 0 ? zoom : 1));
  }, [ref]);
}
