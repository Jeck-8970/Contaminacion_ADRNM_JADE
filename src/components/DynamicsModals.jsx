import { useState } from 'react';

export function TriviaModal({ questions, currentPoints, onComplete, onClose }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);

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
  const answered = chosen !== null;
  const isCorrect = answered && chosen === Number(q.answer);

  return (
    <div>
      <p style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 0 }}>
        ({index + 1} / {questions.length}) {q.question}
      </p>
      <div>
        {q.options.map((opt, idx) => {
          let cls = 'quiz-option-btn';
          if (answered) {
            if (idx === Number(q.answer)) cls += ' correct';
            else if (idx === chosen) cls += ' wrong';
          }
          return (
            <button
              key={`${q.id}-${idx}`}
              type="button"
              className={cls}
              disabled={answered}
              onClick={() => {
                setChosen(idx);
                if (idx === Number(q.answer)) setScore((s) => s + 10);
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered ? (
        <div style={{ marginTop: '12px', fontSize: '0.92rem' }}>
          <div
            className={`badge ${isCorrect ? 'badge-Activo' : 'badge-Riesgo'}`}
            style={{ marginBottom: '6px' }}
          >
            {isCorrect ? '¡Correcto! +10 puntos' : 'Respuesta incorrecta'}
          </div>
          <div>{q.explanation}</div>
        </div>
      ) : null}

      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
        {answered ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setChosen(null);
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

export function TrueFalseModal({ items, currentPoints, onComplete, onClose }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState(null);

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
  const answered = choice !== null;
  const ok = answered && choice === Boolean(item.isTrue);

  const getBtnClass = (val) => {
    let cls = 'quiz-option-btn';
    if (answered) {
      if (val === Boolean(item.isTrue)) cls += ' correct';
      else if (val === choice) cls += ' wrong';
    }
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
          disabled={answered}
          onClick={() => {
            setChoice(true);
            if (Boolean(item.isTrue) === true) setScore((s) => s + 10);
          }}
        >
          Verdadero
        </button>
        <button
          type="button"
          className={getBtnClass(false)}
          style={{ textAlign: 'center' }}
          disabled={answered}
          onClick={() => {
            setChoice(false);
            if (Boolean(item.isTrue) === false) setScore((s) => s + 10);
          }}
        >
          Falso
        </button>
      </div>

      {answered ? (
        <div style={{ marginTop: '12px', fontSize: '0.92rem' }}>
          <div
            className={`badge ${ok ? 'badge-Activo' : 'badge-Riesgo'}`}
            style={{ marginBottom: '6px' }}
          >
            {ok ? '¡Correcto! +10 puntos' : 'Incorrecto'}
          </div>
          <div>{item.explanation}</div>
        </div>
      ) : null}

      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
        {answered ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setChoice(null);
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
