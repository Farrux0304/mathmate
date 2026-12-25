/** Shundan kichik farq — klaviatura emas (masalan, brauzer paneli) */
const MIN_KEYBOARD = 80;

/**
 * Telefon klaviaturasi odatda oynani kichraytiradi. Ba'zi WebView va brauzerlarda esa u sahifa ustiga
 * chiqadi: oyna o'lchami o'zgarmaydi, faqat ko'rinadigan qism (visualViewport) qisqaradi.
 * Yopilgan balandlikni --kb-inset ga yozamiz — .app shuncha qisqaradi va input klaviatura tagida qolmaydi.
 */
export function watchKeyboardInset(): void {
  const viewport = window.visualViewport;
  if (!viewport) return;
  let current = 0;
  const update = () => {
    // Barmoq bilan kattalashtirilganda ham ko'rinadigan qism qisqaradi — u hisobga olinmaydi
    const covered = viewport.scale === 1 ? Math.round(window.innerHeight - viewport.height) : 0;
    const inset = covered > MIN_KEYBOARD ? covered : 0;
    if (inset === current) return;
    current = inset;
    document.documentElement.style.setProperty('--kb-inset', `${inset}px`);
    // Joylashuv o'zgardi: fokusdagi input yana ko'rinadigan joyga suriladi (useMathKeyboard)
    window.dispatchEvent(new Event('resize'));
  };
  viewport.addEventListener('resize', update);
}
