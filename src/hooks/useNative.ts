import { App } from '@capacitor/app';
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { useEffect, useRef } from 'react';
import type { Theme } from './useTheme';

/** Ilova telefonda (Android/iOS) ishlayaptimi — brauzerda false */
export const isNative = Capacitor.isNativePlatform();

/** Status bar foni — sarlavha foni bilan bir xil (global.css dagi --bg) */
const BAR_COLORS: Record<Theme, string> = { light: '#FBF6EE', dark: '#1F1B17' };

/**
 * Status bar va navigatsiya paneli ikonkalari rangini rejimga moslaydi.
 * Android 15+ da panellar shaffof (edge-to-edge) — faqat ikonka rangi o'zgaradi,
 * Android 14 va eskilarida status bar foni ham bo'yaladi.
 */
export async function applySystemBars(theme: Theme): Promise<void> {
  if (!isNative) return;
  // Yorug' fonda — to'q ikonkalar (Light), qorong'i fonda — och ikonkalar (Dark)
  const style = theme === 'dark' ? SystemBarsStyle.Dark : SystemBarsStyle.Light;
  try {
    await SystemBars.setStyle({ style });
  } catch {
    // Eski platformada SystemBars bo'lmasa — StatusBar plugini bilan davom etamiz
  }
  try {
    await StatusBar.setStyle({ style: theme === 'dark' ? Style.Dark : Style.Light });
    if (Capacitor.getPlatform() === 'android') await StatusBar.setBackgroundColor({ color: BAR_COLORS[theme] });
  } catch {
    // Android 15+ da fon rangi qo'llab-quvvatlanmaydi — bu kutilgan holat
  }
}

/**
 * Telefonning "orqaga" tugmasi. handler true qaytarsa — ilova ichida bir pog'ona orqaga qaytildi,
 * false qaytarsa — bosh sahifadamiz, ilova yopiladi.
 */
export function useBackButton(handler: () => boolean): void {
  const ref = useRef(handler);
  ref.current = handler;

  useEffect(() => {
    if (!isNative) return;
    const listener = App.addListener('backButton', () => {
      if (!ref.current()) void App.exitApp();
    });
    return () => {
      void listener.then((l) => l.remove());
    };
  }, []);
}
