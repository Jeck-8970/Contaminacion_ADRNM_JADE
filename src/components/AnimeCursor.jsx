import { useEffect, useRef, useState } from 'react';

const GESTURES = [
  { id: 'happy', label: 'Feliz', emoji: '✨' },
  { id: 'wink', label: 'Guiño', emoji: '😉' },
  { id: 'love', label: 'Cute', emoji: '💖' },
  { id: 'surprised', label: 'Sorpresa', emoji: '🌟' },
  { id: 'guardian', label: 'Guardiana', emoji: '💧' },
];

function ChibiCharacterSvg({ gesture, isHovering, isClicking, mode }) {
  const auraColor =
    mode === 'error'
      ? '#ffe4e6'
      : mode === 'success'
        ? '#d1fae5'
        : gesture === 'love'
          ? '#fce7f3'
          : gesture === 'guardian'
            ? '#dbeafe'
            : '#e0f2fe';

  return (
    <svg
      width="64"
      height="70"
      viewBox="0 0 80 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`anime-chibi-svg ${isHovering ? 'is-hovering' : ''} ${isClicking ? 'is-clicking' : ''} ${mode ? `mode-${mode}` : ''}`}
      aria-hidden="true"
    >
      {/* Cute pointer sparkle at top-left hotspot (4,4) */}
      <path
        d="M4 4L18 11L12 13L10 20L4 4Z"
        fill={mode === 'error' ? '#fb7185' : mode === 'success' ? '#34d399' : '#ff7eb6'}
        stroke="#0f2c3f"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Soft aura behind chibi */}
      <circle cx="46" cy="48" r="26" fill={auraColor} opacity="0.88" />

      {/* Back hair (aqua/sky anime hair) */}
      <path
        d="M25 36C22 48 23 61 28 66C32 63 36 62 46 62C56 62 60 63 64 66C69 61 70 48 67 36C64 21 56 14 46 14C36 14 28 21 25 36Z"
        fill="#38bdf8"
        stroke="#0f2c3f"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Cute river outfit / cape */}
      <path
        d="M33 61C31 70 32 79 35 82H57C60 79 61 70 59 61C55 64 37 64 33 61Z"
        fill="#ffffff"
        stroke="#0f2c3f"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M38 62L46 70L54 62"
        fill="#7dd3fc"
        stroke="#0f2c3f"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="67" r="3" fill="#ff7eb6" stroke="#0f2c3f" strokeWidth="1.5" />

      {/* Face */}
      <ellipse
        cx="46"
        cy="43"
        rx="17"
        ry="15.5"
        fill="#fff1e6"
        stroke="#0f2c3f"
        strokeWidth="2.2"
      />

      {/* Bangs */}
      <path
        d="M28 38C30 24 38 17 46 17C54 17 62 24 64 38C60 32 56 29 52 33C49 27 44 27 40 33C36 29 32 32 28 38Z"
        fill="#7dd3fc"
        stroke="#0f2c3f"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Water-leaf hairpins */}
      <ellipse
        cx="32"
        cy="26"
        rx="4.5"
        ry="2.6"
        transform="rotate(-25 32 26)"
        fill="#34d399"
        stroke="#0f2c3f"
        strokeWidth="1.6"
      />
      <circle cx="60" cy="26" r="3.4" fill="#ff7eb6" stroke="#0f2c3f" strokeWidth="1.6" />

      {/* Blush cheeks */}
      <ellipse
        cx="34.5"
        cy="47"
        rx="3.4"
        ry="1.9"
        fill="#fda4af"
        opacity={gesture === 'love' ? '0.95' : '0.7'}
      />
      <ellipse
        cx="57.5"
        cy="47"
        rx="3.4"
        ry="1.9"
        fill="#fda4af"
        opacity={gesture === 'love' ? '0.95' : '0.7'}
      />

      {/* EXPRESSIONS */}
      {gesture === 'happy' && (
        <>
          <path d="M35 42C36.5 39.5 39.5 39.5 41 42" stroke="#0f2c3f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M51 42C52.5 39.5 55.5 39.5 57 42" stroke="#0f2c3f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M42.5 48.5C44 51.5 48 51.5 49.5 48.5" stroke="#0f2c3f" strokeWidth="2" strokeLinecap="round" fill="#fda4af" />
          <path d="M60 66C66 61 70 55 68 51" stroke="#0f2c3f" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="68" cy="50" r="3" fill="#fff1e6" stroke="#0f2c3f" strokeWidth="1.8" />
        </>
      )}

      {gesture === 'wink' && (
        <>
          <ellipse cx="38" cy="42" rx="3" ry="3.8" fill="#0f2c3f" />
          <circle cx="37" cy="40.6" r="1.2" fill="#ffffff" />
          <path d="M51 42C52.8 40 55.5 40 57 42" stroke="#0f2c3f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M43 49C45 50.8 47.5 50.5 49.5 48.5" stroke="#0f2c3f" strokeWidth="2" strokeLinecap="round" />
          <path d="M67 45L69 41M69 45L72 42" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {gesture === 'love' && (
        <>
          <path d="M38 44.5C38 44.5 34.5 41.8 34.5 39.8C34.5 38.6 35.6 37.8 36.8 38.4C37.4 38.7 37.8 39.2 38 39.7C38.2 39.2 38.6 38.7 39.2 38.4C40.4 37.8 41.5 38.6 41.5 39.8C41.5 41.8 38 44.5 38 44.5Z" fill="#f43f5e" />
          <path d="M54 44.5C54 44.5 50.5 41.8 50.5 39.8C50.5 38.6 51.6 37.8 52.8 38.4C53.4 38.7 53.8 39.2 54 39.7C54.2 39.2 54.6 38.7 55.2 38.4C56.4 37.8 57.5 38.6 57.5 39.8C57.5 41.8 54 44.5 54 44.5Z" fill="#f43f5e" />
          <path d="M43.5 49C45 51.2 47 51.2 48.5 49" stroke="#0f2c3f" strokeWidth="2" strokeLinecap="round" />
          <path d="M70 25C70 25 66 22 66 19.6C66 18.2 67.2 17.3 68.5 18C69.2 18.4 69.7 19 70 19.6C70.3 19 70.8 18.4 71.5 18C72.8 17.3 74 18.2 74 19.6C74 22 70 25 70 25Z" fill="#fb7185" />
        </>
      )}

      {gesture === 'surprised' && (
        <>
          <circle cx="38" cy="42" r="3.7" fill="#0f2c3f" />
          <circle cx="37" cy="40.5" r="1.4" fill="#ffffff" />
          <circle cx="54" cy="42" r="3.7" fill="#0f2c3f" />
          <circle cx="53" cy="40.5" r="1.4" fill="#ffffff" />
          <circle cx="46" cy="50" r="2.6" fill="#fb7185" stroke="#0f2c3f" strokeWidth="1.6" />
          <path d="M70 18V25M70 28V29" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {gesture === 'guardian' && (
        <>
          <path d="M34 37L41 39" stroke="#0f2c3f" strokeWidth="2" strokeLinecap="round" />
          <path d="M58 37L51 39" stroke="#0f2c3f" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="38" cy="42.5" rx="2.9" ry="3.4" fill="#0284c7" stroke="#0f2c3f" strokeWidth="1.4" />
          <circle cx="37.2" cy="41.4" r="1.1" fill="#ffffff" />
          <ellipse cx="54" cy="42.5" rx="2.9" ry="3.4" fill="#0284c7" stroke="#0f2c3f" strokeWidth="1.4" />
          <circle cx="53.2" cy="41.4" r="1.1" fill="#ffffff" />
          <path d="M43 49.5C45 50.5 47.5 50.5 49.5 49" stroke="#0f2c3f" strokeWidth="2" strokeLinecap="round" />
          <path d="M70 48C70 48 65.5 53.5 65.5 56.5C65.5 59 67.5 61 70 61C72.5 61 74.5 59 74.5 56.5C74.5 53.5 70 48 70 48Z" fill="#38bdf8" stroke="#0f2c3f" strokeWidth="1.6" />
        </>
      )}
    </svg>
  );
}

export function AnimeCursor({ feedback }) {
  const [enabled, setEnabled] = useState(true);
  const [gesture, setGesture] = useState('happy');
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [dockOpen, setDockOpen] = useState(true);
  const cursorRef = useRef(null);

  useEffect(() => {
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse || !enabled) {
      document.body.classList.remove('anime-cursor-active');
      return;
    }

    document.body.classList.add('anime-cursor-active');

    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
      setVisible(true);
      const interactive = e.target?.closest?.('a, button, input, select, textarea, label');
      setIsHovering(Boolean(interactive));
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('anime-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  const activeGesture = feedback?.gesture || gesture;

  return (
    <>
      {enabled && visible ? (
        <div ref={cursorRef} className="anime-cursor-overlay" aria-hidden="true">
          <div className="anime-cursor-stack">
            <ChibiCharacterSvg
              gesture={activeGesture}
              isHovering={isHovering}
              isClicking={isClicking}
              mode={feedback?.mode}
            />
            {feedback?.message ? (
              <div className={`cursor-speech-bubble ${feedback.mode || ''}`}>
                {feedback.message}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="cursor-gesture-dock" aria-label="Control de cursor anime">
        <div className="cursor-dock-header">
          <button
            type="button"
            className="cursor-dock-toggle"
            onClick={() => setDockOpen((v) => !v)}
            title="Mostrar u ocultar selector de gestos"
          >
            <span>🌸 Nana-chan</span>
            <span>{dockOpen ? '▾' : '▸'}</span>
          </button>
          <button
            type="button"
            className={`cursor-power-btn ${enabled ? 'on' : ''}`}
            onClick={() => setEnabled((v) => !v)}
            title={enabled ? 'Desactivar cursor anime' : 'Activar cursor anime'}
          >
            {enabled ? 'ON' : 'OFF'}
          </button>
        </div>

        {dockOpen ? (
          <div className="cursor-gesture-pills">
            {GESTURES.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`gesture-pill ${gesture === g.id ? 'active' : ''}`}
                onClick={() => {
                  setGesture(g.id);
                  if (!enabled) setEnabled(true);
                }}
                title={`Cambiar gesto a ${g.label}`}
              >
                <span>{g.emoji}</span>
                <span>{g.label}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}
