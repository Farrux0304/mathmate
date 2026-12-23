import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MathView } from '../../components/MathView';
import { HistoryIcon, TrashIcon } from '../../components/icons';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useTextZoom } from '../../hooks/useTextZoom';
import { evaluate, exprToTex, tokenize, type AngleMode } from './engine';
import { KEYBOARD_MAP, MAIN_KEYS, SCIENTIFIC_KEYS, type KeyDef } from './keys';
import { HISTORY_KEY, pushHistory, type HistoryItem } from './history';

export function Calculator() {
  const [tokens, setTokens] = useState<string[]>([]);
  const [result, setResult] = useState<{ tex: string; text: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ans, setAns] = useLocalStorage<number>('mathmate.calc.ans', 0);
  const [mode, setMode] = useLocalStorage<AngleMode>('mathmate.calc.angle', 'deg');
  const [asFraction, setAsFraction] = useLocalStorage<boolean>('mathmate.calc.fraction', false);
  const [history, setHistory] = useLocalStorage<HistoryItem[]>(HISTORY_KEY, []);
  const [showHistory, setShowHistory] = useState(false);
  /** Juda past ekranda qo'shimcha tugmalar (sin, cos, …) yig'iladi — shu holat ularni ochadi */
  const [showSci, setShowSci] = useState(false);
  /** "2nd" yoqilgan: arcsin, arccos, arctg, |x|, ⁿ√, n!, vergul */
  const [second, setSecond] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  useTextZoom(rootRef);

  const expr = tokens.join('');
  const exprTex = useMemo(() => exprToTex(expr), [expr]);

  /** Jonli oldindan ko'rish: "=" bosilmasdan natijani kulrang ko'rsatadi */
  const preview = useMemo(() => {
    if (!expr || result) return null;
    try {
      return evaluate(expr, mode, ans, asFraction);
    } catch {
      return null;
    }
  }, [expr, mode, ans, asFraction, result]);

  const insert = useCallback(
    (text: string) => {
      setError(null);
      setTokens((prev) => {
        // "=" dan keyin raqam bosilsa — yangi hisob; amal bosilsa — Ans davom etadi
        if (result) {
          const continues = /^[+\-*/^!]/.test(text);
          return continues ? ['Ans', text] : [text];
        }
        return [...prev, text];
      });
      setResult(null);
    },
    [result],
  );

  const clear = useCallback(() => {
    setTokens([]);
    setResult(null);
    setError(null);
  }, []);

  const back = useCallback(() => {
    setError(null);
    if (result) {
      setResult(null);
      return;
    }
    setTokens((prev) => prev.slice(0, -1));
  }, [result]);

  const equals = useCallback(() => {
    if (!expr) return;
    try {
      const r = evaluate(expr, mode, ans, asFraction);
      setResult({ tex: r.tex, text: r.text });
      setError(null);
      if (r.numeric !== null) setAns(r.numeric);
      setHistory((h) =>
        pushHistory(h, {
          expr,
          exprTex: exprTex ?? expr,
          resultTex: r.tex,
          resultText: r.text,
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Xato');
    }
  }, [expr, exprTex, mode, ans, asFraction, setAns, setHistory]);

  const toggleFraction = useCallback(() => {
    const next = !asFraction;
    setAsFraction(next);
    if (result && expr) {
      try {
        const r = evaluate(expr, mode, ans, next);
        setResult({ tex: r.tex, text: r.text });
      } catch {
        /* natija avvalgidek qoladi */
      }
    }
  }, [asFraction, setAsFraction, result, expr, mode, ans]);

  const press = (k: KeyDef) => {
    if (k.insert !== undefined) return insert(k.insert);
    switch (k.action) {
      case 'clear':
        return clear();
      case 'back':
        return back();
      case 'equals':
        return equals();
      case 'fraction':
        return toggleFraction();
      case 'second':
        return setSecond((s) => !s);
    }
  };

  // Kompyuter klaviaturasidan kiritish
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        equals();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        back();
      } else if (e.key === 'Escape' || e.key === 'Delete') {
        clear();
      } else if (KEYBOARD_MAP[e.key]) {
        e.preventDefault();
        insert(KEYBOARD_MAP[e.key]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [equals, back, clear, insert]);

  const loadHistoryItem = (item: HistoryItem) => {
    setTokens(tokenize(item.expr));
    setResult(null);
    setError(null);
    setShowHistory(false);
  };

  const lastToken = tokens[tokens.length - 1];
  const hint =
    expr.includes('nthRoot(') && !result
      ? 'ⁿ√ yozilishi: nthRoot(son, daraja). Masalan: nthRoot(8, 3) = 2'
      : lastToken === '^'
        ? 'Daraja ko‘rsatkichini kiriting'
        : null;

  return (
    <div className="calc" ref={rootRef}>
      <div className={`calc__body${showSci ? ' is-sci-open' : ''}`}>
        <section className="calc-display card" aria-live="polite">
          <div className="calc-display__top">
            <div className="seg" role="group" aria-label="Burchak o‘lchovi">
              <button
                type="button"
                className={mode === 'deg' ? 'is-active' : ''}
                onClick={() => setMode('deg')}
              >
                DEG
              </button>
              <button
                type="button"
                className={mode === 'rad' ? 'is-active' : ''}
                onClick={() => setMode('rad')}
              >
                RAD
              </button>
            </div>
            <span className="chip">{asFraction ? 'Kasr' : 'O‘nli'}</span>
            <button
              type="button"
              className={`calc-sci-toggle${showSci ? ' is-active' : ''}`}
              aria-pressed={showSci}
              aria-label="Qo‘shimcha tugmalar (sin, cos, lg…)"
              onClick={() => {
                setShowSci((s) => !s);
                setShowHistory(false);
              }}
            >
              {showSci ? '123' : 'f(x)'}
            </button>
            <button
              type="button"
              className={`icon-btn icon-btn--sm${showHistory ? ' is-active' : ''}`}
              onClick={() => setShowHistory((s) => !s)}
              aria-label="Hisoblar tarixi"
              title="Tarix"
            >
              <HistoryIcon />
            </button>
          </div>

          <div className={`calc-display__expr${exprTex?.includes('frac') ? ' is-tall' : ''}`}>
            {expr ? (
              exprTex ? (
                <MathView tex={exprTex} />
              ) : (
                <span className="mono">{expr}</span>
              )
            ) : (
              <span className="muted">0</span>
            )}
          </div>

          <div className={`calc-display__result${(result ?? preview)?.tex.includes('frac') ? ' is-tall' : ''}`}>
            {error ? (
              <span className="error-text">{error}</span>
            ) : result ? (
              <>
                <span className="calc-display__eq">=</span>
                <MathView tex={result.tex} />
              </>
            ) : preview ? (
              <span className="muted">
                = <MathView tex={preview.tex} />
              </span>
            ) : hint ? (
              <span className="calc-display__hint">{hint}</span>
            ) : (
              <span>&nbsp;</span>
            )}
          </div>
        </section>

        {showHistory ? (
          <section className="card history">
            <div className="history__head">
              <h2 className="section-title">Oxirgi hisoblar</h2>
              {history.length > 0 && (
                <button type="button" className="text-btn" onClick={() => setHistory([])}>
                  <TrashIcon width={16} height={16} /> Tozalash
                </button>
              )}
            </div>
            {history.length === 0 ? (
              <p className="muted">Hali hisob-kitob yo‘q.</p>
            ) : (
              <ul className="history__list">
                {history.map((h) => (
                  <li key={h.id}>
                    <button type="button" className="history__item" onClick={() => loadHistoryItem(h)}>
                      <MathView tex={h.exprTex} />
                      <span className="history__res">
                        = <MathView tex={h.resultTex} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <section className="keypad" aria-label="Kalkulyator tugmalari">
            <div className="keypad__grid keypad__grid--sci">
              {SCIENTIFIC_KEYS.map((def) => (second && def.second) || def).map((k) => (
                <button
                  key={k.label}
                  type="button"
                  className={`key key--${k.variant ?? 'num'}${
                    (k.action === 'fraction' && asFraction) || (k.action === 'second' && second) ? ' is-on' : ''
                  }`}
                  aria-label={k.aria ?? k.label}
                  aria-pressed={k.action === 'second' ? second : undefined}
                  onClick={() => {
                    press(k);
                    // "2nd" faqat sahifani almashtiradi — panel ochiq qoladi
                    if (k.action !== 'second') setShowSci(false);
                  }}
                >
                  <span className="key__label">{k.label}</span>
                </button>
              ))}
            </div>
            <div className="keypad__grid keypad__grid--main">
              {MAIN_KEYS.map((k) => (
                <button
                  key={k.label}
                  type="button"
                  className={`key key--${k.variant ?? 'num'}${k.wide ? ' key--wide' : ''}`}
                  aria-label={k.aria ?? k.label}
                  onClick={() => press(k)}
                >
                  <span className="key__label">{k.label}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
