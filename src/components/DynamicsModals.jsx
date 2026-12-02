import { useState } from 'react';

export function TriviaModal({
  questions,
  currentPoints,
  onComplete,
  onClose,
  onCursorFeedback,
}) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongIndices, setWrongIndices] = useState([]);
  const [solved, setSolved] = useState(false);

  if (index >= questions.length) {
    return (
      <div style={{ textAlign: 'center', padding: '12px 0' }}>
        <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--purple)' }}>
          +{score} pts
        </div>
        <p style={{ fontSize: '1.05rem', margin: '8px 0 18px' }}>
          Respondiste {questions.length} preguntas. ¡Tus puntos acumulados ahora son{' '}
          <strong>{currentPoints + score}</strong>!
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            onComplete(score);
            onClose();
          }}
        >
          Aceptar
        </button>
      </div>
    );
  }

  const q = questions[index];
  const hasMistake = wrongIndices.length > 0;

  const handleOptionClick = (idx) => {
    if (solved || wrongIndices.includes(idx)) return;
    if (idx === Number(q.answer)) {
      const gained = hasMistake ? 5 : 10;
      setScore((s) => s + gained);
      setSolved(true);
      onCursorFeedback?.({
        gesture: 'love',
        mode: 'success',
        message: hasMistake ? `¡Bien corregido! +${gained} pts 💖` : `¡Exacto! +${gained} pts ✨`,
      });
    } else {
      setWrongIndices((prev) => [...prev, idx]);
      onCursorFeedback?.({
        gesture: 'surprised',
        mode: 'error',
        message: '¡Casi! Corrige eligiendo otra opción 💡',
      });
    }
  };

  return (
    <div>
      <p style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 0 }}>
        ({index + 1} / {questions.length}) {q.question}
      </p>
      <div>
        {q.options.map((opt, idx) => {
          let cls = 'quiz-option-btn';
          const isWrong = wrongIndices.includes(idx);
          if (solved && idx === Number(q.answer)) cls += ' correct';
          else if (isWrong) cls += ' wrong';

          return (
            <button
              key={`${q.id}-${idx}`}
              type="button"
              className={cls}
              disabled={solved || isWrong}
              onClick={() => handleOptionClick(idx)}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {!solved && hasMistake ? (
        <div className="retry-hint-box">
          <strong>🌸 Nana-chan te ayuda:</strong> Esa no era. ¡Haz clic en otra opción para
          corregir tu respuesta!
        </div>
      ) : null}

      {solved ? (
        <div style={{ marginTop: '12px', fontSize: '0.92rem' }}>
          <div className="badge badge-Activo" style={{ marginBottom: '6px' }}>
            {hasMistake ? '¡Corregido! +5 puntos' : '¡Correcto a la primera! +10 puntos'}
          </div>
          <div>{q.explanation}</div>
        </div>
      ) : null}

      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
        {solved ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setWrongIndices([]);
              setSolved(false);
              setIndex((i) => i + 1);
            }}
          >
            {index + 1 === questions.length ? 'Ver resultado' : 'Siguiente pregunta'}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function TrueFalseModal({
  items,
  currentPoints,
  onComplete,
  onClose,
  onCursorFeedback,
}) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongChoices, setWrongChoices] = useState([]);
  const [solved, setSolved] = useState(false);

  if (idx >= items.length) {
    return (
      <div style={{ textAlign: 'center', padding: '12px 0' }}>
        <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--purple)' }}>
          +{score} puntos
        </div>
        <p>
          Tu puntaje total es ahora <strong>{currentPoints + score} pts</strong>.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            onComplete(score);
            onClose();
          }}
        >
          Cerrar
        </button>
      </div>
    );
  }

  const item = items[idx];
  const hasMistake = wrongChoices.length > 0;

  const handleChoice = (val) => {
    if (solved || wrongChoices.includes(val)) return;
    if (val === Boolean(item.isTrue)) {
      const gained = hasMistake ? 5 : 10;
      setScore((s) => s + gained);
      setSolved(true);
      onCursorFeedback?.({
        gesture: 'wink',
        mode: 'success',
        message: hasMistake ? `¡Corregido! +${gained} pts 😉` : `¡Correcto! +${gained} pts ✨`,
      });
    } else {
      setWrongChoices((prev) => [...prev, val]);
      onCursorFeedback?.({
        gesture: 'surprised',
        mode: 'error',
        message: '¡Ups! Corrige tocando la otra opción 💡',
      });
    }
  };

  const getBtnClass = (val) => {
    let cls = 'quiz-option-btn';
    if (solved && val === Boolean(item.isTrue)) cls += ' correct';
    else if (wrongChoices.includes(val)) cls += ' wrong';
    return cls;
  };

  return (
    <div>
      <p style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: 0 }}>
        ({idx + 1} / {items.length}) “{item.statement}”
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <button
          type="button"
          className={getBtnClass(true)}
          style={{ textAlign: 'center' }}
          disabled={solved || wrongChoices.includes(true)}
          onClick={() => handleChoice(true)}
        >
          Verdadero
        </button>
        <button
          type="button"
          className={getBtnClass(false)}
          style={{ textAlign: 'center' }}
          disabled={solved || wrongChoices.includes(false)}
          onClick={() => handleChoice(false)}
        >
          Falso
        </button>
      </div>

      {!solved && hasMistake ? (
        <div className="retry-hint-box">
          <strong>🌸 Nana-chan te avisa:</strong> Intenta corregirlo seleccionando la otra
          respuesta.
        </div>
      ) : null}

      {solved ? (
        <div style={{ marginTop: '12px', fontSize: '0.92rem' }}>
          <div className="badge badge-Activo" style={{ marginBottom: '6px' }}>
            {hasMistake ? '¡Corregido! +5 puntos' : '¡Correcto! +10 puntos'}
          </div>
          <div>{item.explanation}</div>
        </div>
      ) : null}

      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
        {solved ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setWrongChoices([]);
              setSolved(false);
              setIdx((i) => i + 1);
            }}
          >
            {idx + 1 === items.length ? 'Finalizar' : 'Siguiente'}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function PledgeModal({ commitments, userPledges, onSave }) {
  const [selected, setSelected] = useState(userPledges || []);

  const toggle = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div>
      <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
        Elige las acciones con las que te comprometes para proteger el río Nanay:
      </p>
      <div>
        {commitments.map((c) => (
          <label
            key={c.id}
            className="quiz-option-btn"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                checked={selected.includes(c.id)}
                onChange={() => toggle(c.id)}
              />
              <span>{c.text}</span>
            </span>
            <span className="badge badge-Visitante">{c.count}</span>
          </label>
        ))}
      </div>
      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-purple" onClick={() => onSave(selected)}>
          Guardar compromiso
        </button>
      </div>
    </div>
  );
}
