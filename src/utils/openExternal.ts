import { Browser } from '@capacitor/browser';
import { isNative } from '../hooks/useNative';

/** Tashqi havolani ochadi: telefonda — ilova ustidagi brauzer oynasida, kompyuterda — yangi varaqda */
export function openExternal(url: string): void {
  if (isNative) {
    void Browser.open({ url }).catch(() => window.open(url, '_blank', 'noopener'));
  } else {
    window.open(url, '_blank', 'noopener');
  }
}
