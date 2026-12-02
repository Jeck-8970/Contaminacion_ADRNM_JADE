import { useState } from 'react';
import { AVATAR_COLORS, formatNumber } from '../data/defaultState';
import { CardCarousel } from './CardCarousel';
import { CommentsSection, UserAvatar } from './CommentsSection';
import { NanaySatelliteMap } from './NanaySatelliteMap';

const LIFE_IMPACT_CARDS = [
  {
    id: 'life-1',
    stat: '+1,0 mg/kg',
    tag: 'Salud neurológica',
    title: 'Mercurio en la mesa familiar',
    text: 'El metilmercurio se acumula en peces depredadores como doncella o zúngaro y afecta el sistema nervioso de gestantes y niños.',
    tone: 'alert',
  },
  {
    id: 'life-2',
    stat: 'Agua diaria',
    tag: 'Derecho humano al agua',
    title: 'Calidad de vida y Bocatoma',
    text: 'El Nanay abastece de agua a Iquitos y comunidades ribereñas. La turbidez y metales elevan los costos de tratamiento.',
    tone: 'water',
  },
  {
    id: 'life-3',
    stat: 'Pesca local',
    tag: 'Economía y alimentación',
    title: 'Seguridad alimentaria en riesgo',
    text: 'Cientos de familias dependen de la pesca artesanal. Proteger el río cuida la nutrición y el sustento económico local.',
    tone: 'green',
  },
  {
    id: 'life-4',
    stat: 'Prevención real',
    tag: 'Agua segura',
    title: 'Hervir el agua NO quita el mercurio',
    text: 'Hervir elimina bacterias, pero concentra los metales pesados. La protección real empieza vigilando y frenando la fuente.',
    tone: 'amber',
  },
];

const CONTAMINANT_ICONS = {
  Mercurio: '⚗️',
  Hidrocarburos: '🛢️',
  'Residuos sólidos': '♻️',
  'Aguas residuales': '💧',
};

export function InicioView({
  hero,
  mercuryPoints,
  reports,
  totalReportsCount,
  onNavigate,
  onReportZone,
  onShowToast,
}) {
  return (
    <div id="inicio" className="editorial-band band-hero">
      <div className="section-inner">
        <div className="hero-grid hero-grid-pro">
          <div>
            <span className="editorial-eyebrow">PAMA Río Nanay • Manejo Ambiental Ciudadano</span>
            <h1 id="hero-title" className="hero-title">
              {hero.title}
            </h1>
            <p className="hero-desc">
              {hero.subtitle} El mercurio en el río no solo daña el ecosistema: compromete el agua
              que bebemos, los peces que comemos y la salud de nuestras familias.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  document.getElementById('ruta-mercurio')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explorar ruta del mercurio
              </button>
              <button
                type="button"
                className="btn btn-danger-soft"
                onClick={() => onNavigate('denunciar')}
              >
                Denunciar de forma anónima
              </button>
            </div>

            <div className="hero-kpi-strip">
              <div className="hero-kpi-item">
                <span className="kpi-label">Nivel en cuenca</span>
                <strong className={`kpi-val level-${hero.currentLevel}`}>{hero.currentLevel}</strong>
              </div>
              <div className="hero-kpi-item">
                <span className="kpi-label">Denuncias recibidas</span>
                <strong className="kpi-val">{formatNumber(totalReportsCount)}</strong>
              </div>
              <div className="hero-kpi-item">
                <span className="kpi-label">Participantes</span>
                <strong className="kpi-val">{formatNumber(hero.participantsCount)}</strong>
              </div>
            </div>
          </div>

          <div className="hero-visual-stack">
            <div className="hero-image-card hero-image-pro">
              <img
                src={hero.imageUrl || '/assets/rio-nanay.jpg'}
                alt="Vista panorámica del río Nanay en la Amazonía peruana"
              />
              <div className="hero-seal-badge" title="SOS Río Nanay — Contaminación Cero">
                <img src="/assets/logo-nanay.jpg" alt="Sello SOS Río Nanay" />
              </div>
              <div className="hero-image-caption">
                <span>{hero.imageCaption || 'Cuenca del río Nanay, Loreto'}</span>
                <span className={`badge badge-${hero.currentLevel}`}>
                  Riesgo {hero.currentLevel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div id="ruta-mercurio" className="ruta-anchor">
          <NanaySatelliteMap
            mercuryPoints={mercuryPoints}
            reports={reports}
            onNavigate={onNavigate}
            onReportZone={onReportZone}
            onShowToast={onShowToast}
          />
        </div>

        <div className="quote-banner">
          <div className="quote-banner-seal">
            <img src="/assets/logo-nanay.jpg" alt="Emblema SOS Río Nanay" />
          </div>
          <div>
            <blockquote>
              “El acceso al agua limpia es un derecho humano fundamental. Sin un río Nanay sano no
              hay salud, alimento ni calidad de vida para nuestras familias.”
            </blockquote>
            <p>
              Proteger la cuenca frente a la minería ilegal y el mercurio es proteger la infancia, la
              alimentación diaria y el futuro de Iquitos y las comunidades ribereñas.
            </p>
          </div>
        </div>

        <div className="editorial-section">
          <div className="section-heading-wrap">
            <span className="section-kicker">Impacto en nuestra calidad de vida</span>
            <h2 className="section-heading">¿Por qué el Nanay y el mercurio nos afectan a todos?</h2>
            <p className="section-lead">
              Cada punto de contaminación río arriba repercute directamente en el agua potable, la
              mesa familiar y el bienestar de toda la región.
            </p>
          </div>

          <CardCarousel
            items={LIFE_IMPACT_CARDS}
            desktopColumns={4}
            ariaLabel="Impactos en la calidad de vida"
            renderItem={(card) => (
              <article className={`crisis-card tone-${card.tone}`} style={{ height: '100%' }}>
                <span className="crisis-tag">{card.tag}</span>
                <div className="crisis-stat">{card.stat}</div>
                <h4>{card.title}</h4>
                <p>{card.text}</p>
              </article>
            )}
          />
        </div>
      </div>
    </div>
  );
}

export function PamaView({ pamaPrograms = [], onNavigate }) {
  return (
    <section id="pama" className="editorial-band band-pama" aria-labelledby="pama-title">
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker" style={{ color: '#0f766e' }}>
              Marco de Gestión Ambiental • CMA-JADE
            </span>
            <h2 id="pama-title" className="section-heading">
              PAMA — Programa de Adecuación y Manejo Ambiental
            </h2>
            <p className="section-lead">
              Articula la prevención en fuente, el monitoreo de mercurio, la mitigación sanitaria y
              la participación ciudadana para proteger el río Nanay y nuestra calidad de vida.
            </p>
          </div>
          <div className="pama-badge-pill">
            <span className="pama-pill-dot" />
            <div>
              <strong>Ejes integrados a la web</strong>
              <span>Vigilancia • Mitigación • Acción</span>
            </div>
          </div>
        </div>

        <CardCarousel
          items={pamaPrograms}
          desktopColumns={4}
          ariaLabel="Programas del PAMA Río Nanay"
          renderItem={(prog, idx) => (
            <article className="pama-card" style={{ height: '100%' }}>
              <div>
                <div className="pama-card-top">
                  <span className="pama-axis-tag">
                    0{idx + 1} • {prog.axis}
                  </span>
                  <span
                    className={`badge ${
                      prog.status === 'Prioritario'
                        ? 'badge-Alto'
                        : prog.status === 'Vigilancia activa'
                          ? 'badge-Medio'
                          : 'badge-Bajo'
                    }`}
                  >
                    {prog.status}
                  </span>
                </div>
                <h3>{prog.title}</h3>
                <p className="pama-measure-text">{prog.measure}</p>
              </div>
              <div className="pama-card-footer">
                <div className="pama-indicator-box">
                  <span>Indicador PAMA</span>
                  <strong>{prog.indicator}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate(prog.targetSection || 'niveles')}
                >
                  Ir al módulo vinculado →
                </button>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}

export function NivelesView({
  points,
  comments,
  users,
  currentUser,
  onAddComment,
  onEditComment,
  onDeleteComment,
  onNavigate,
}) {
  const getBarPercent = (val, level) => {
    const n = parseFloat(String(val).replace(',', '.'));
    if (!Number.isNaN(n)) return Math.min(100, Math.max(12, Math.round((n / 2) * 100)));
    if (level === 'Bajo') return 25;
    if (level === 'Medio') return 58;
    return 90;
  };

  return (
    <section id="niveles" className="editorial-band band-white" aria-labelledby="niveles-title">
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker">Vigilancia ambiental</span>
            <h2 id="niveles-title" className="section-heading">
              Niveles de mercurio por zona
            </h2>
            <p className="section-lead">
              Registros de concentración en agua, peces y sedimentos para identificar zonas seguras
              y puntos de alerta sanitaria.
            </p>
          </div>
          <div className="niveles-photo-pill">
            <img src="/assets/sec-niveles.jpg" alt="Monitoreo en el río Nanay" />
            <div>
              <strong>Escala de referencia</strong>
              <span>mg/kg en muestras</span>
            </div>
          </div>
        </div>

        <div className="legend-grid">
          <div className="legend-pill legend-low">Bajo: menos de 0,5 mg/kg</div>
          <div className="legend-pill legend-med">Medio: 0,5 a 1 mg/kg</div>
          <div className="legend-pill legend-high">Alto: más de 1 mg/kg</div>
        </div>

        <CardCarousel
          items={points}
          desktopColumns={3}
          ariaLabel="Puntos de monitoreo de mercurio"
          renderItem={(pt) => (
            <article className="point-card pro-card" style={{ height: '100%' }}>
              <div className="point-header">
                <h3>{pt.name}</h3>
                <span className={`badge badge-${pt.level}`}>{pt.level}</span>
              </div>
              <div className="point-meta">
                <span>
                  <strong>Muestra:</strong> {pt.sample}
                </span>
                <span>
                  <strong>Registro:</strong> {pt.value} mg/kg
                </span>
                <span>
                  <strong>Fecha:</strong> {pt.date}
                </span>
              </div>
              <div className="bar-track" aria-label={`Indicador de nivel ${pt.level}`}>
                <div
                  className={`bar-fill bar-${pt.level}`}
                  style={{ width: `${getBarPercent(pt.value, pt.level)}%` }}
                />
              </div>
            </article>
          )}
        />

        <CommentsSection
          sectionKey="niveles"
          placeholderText="escribe tu comentario sobre estos resultados"
          comments={comments}
          users={users}
          currentUser={currentUser}
          onAddComment={onAddComment}
          onEditComment={onEditComment}
          onDeleteComment={onDeleteComment}
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}

export function ContaminantesView({ contaminants }) {
  return (
    <section
      id="contaminantes"
      className="editorial-band band-ice"
      aria-labelledby="contaminantes-title"
    >
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker">Amenazas en la cuenca</span>
            <h2 id="contaminantes-title" className="section-heading">
              Tipos de contaminantes y su efecto diario
            </h2>
            <p className="section-lead">
              Conoce qué agentes alteran el equilibrio del río Nanay y cómo impactan en el agua, los
              peces y la salud de las personas.
            </p>
          </div>
        </div>

        <CardCarousel
          items={contaminants}
          desktopColumns={2}
          ariaLabel="Tipos de contaminantes del río Nanay"
          renderItem={(item) => (
            <article
              className={`contaminant-card pro-card ${item.priority ? 'is-priority' : ''}`}
              style={{ height: '100%' }}
            >
              <div className="point-header" style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="contaminant-icon-badge" aria-hidden="true">
                    {CONTAMINANT_ICONS[item.name] || '⚠️'}
                  </span>
                  <h3 style={{ margin: 0 }}>{item.name}</h3>
                </div>
                {item.priority ? <span className="badge badge-Alto">Riesgo crítico</span> : null}
              </div>
              <p>{item.description}</p>
              {item.detail ? (
                <div className="contaminant-detail">
                  <strong>Efecto en la calidad de vida:</strong> {item.detail}
                </div>
              ) : null}
            </article>
          )}
        />
      </div>
    </section>
  );
}

const PAIR_COLORS = ['#fb7185', '#f59e0b', '#10b981', '#8b5cf6', '#0ea5e9', '#ec4899'];

function buildShuffledTruths(myths, seedShift = 1) {
  const arr = myths.map((m, i) => ({ id: m.id, truth: m.truth, origIdx: i }));
  if (arr.length <= 1) return arr;
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i + seedShift) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  if (copy.every((item, idx) => item.id === myths[idx]?.id)) {
    const first = copy.shift();
    copy.push(first);
  }
  return copy;
}

export function MitosView({
  myths,
  comments,
  users,
  currentUser,
  onAddComment,
  onEditComment,
  onDeleteComment,
  onNavigate,
  onCursorFeedback,
  onAwardPoints,
}) {
  const [mode, setMode] = useState('connected');
  const [activePairId, setActivePairId] = useState(myths[0]?.id || null);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [selectedMythId, setSelectedMythId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongTruthId, setWrongTruthId] = useState(null);

  const shuffledTruths = buildShuffledTruths(myths, shuffleSeed);

  const handleSelectTruth = (truthId) => {
    if (matchedIds.includes(truthId)) return;
    if (!selectedMythId) {
      onCursorFeedback?.({
        gesture: 'wink',
        mode: 'info',
        message: 'Primero elige un MITO de la izquierda 👈',
      });
      return;
    }

    if (selectedMythId === truthId) {
      const nextMatched = [...matchedIds, truthId];
      setMatchedIds(nextMatched);
      setSelectedMythId(null);
      setWrongTruthId(null);
      if (currentUser) onAwardPoints?.(5);
      onCursorFeedback?.({
        gesture: 'love',
        mode: 'success',
        message:
          nextMatched.length === myths.length
            ? '¡Completaste todos los pares! 🎉'
            : '¡Súper! Par relacionado ✨',
      });
    } else {
      setWrongTruthId(truthId);
      onCursorFeedback?.({
        gesture: 'surprised',
        mode: 'error',
        message: '¡Ups! Esa verdad va con otro mito, corrige 💡',
      });
    }
  };

  const resetMatcher = () => {
    setMatchedIds([]);
    setSelectedMythId(null);
    setWrongTruthId(null);
    setShuffleSeed((s) => s + 1);
  };

  return (
    <section id="mitos" className="editorial-band band-white" aria-labelledby="mitos-title">
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker">Información verificada</span>
            <h2 id="mitos-title" className="section-heading">
              Mitos y verdades sobre el mercurio
            </h2>
            <p className="section-lead">
              Desmonta creencias comunes que ponen en riesgo la salud familiar o participa
              relacionando cada mito con su explicación científica.
            </p>
          </div>
          <div className="mitos-mode-bar" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`mitos-mode-tab ${mode === 'connected' ? 'active' : ''}`}
              onClick={() => setMode('connected')}
            >
              <span>✨</span>
              <span>Pares conectados</span>
            </button>
            <button
              type="button"
              className={`mitos-mode-tab ${mode === 'match' ? 'active' : ''}`}
              onClick={() => setMode('match')}
            >
              <span>🔗</span>
              <span>Relacionar pares</span>
            </button>
          </div>
        </div>

        {mode === 'connected' ? (
          <div className="myth-pairs-stack">
            {myths.map((pair, idx) => {
              const accent = PAIR_COLORS[idx % PAIR_COLORS.length];
              const isHighlighted = activePairId === pair.id;
              return (
                <div
                  key={pair.id}
                  className={`myth-pair-row ${isHighlighted ? 'is-highlighted' : ''}`}
                  style={{ '--pair-accent': accent }}
                  onMouseEnter={() => setActivePairId(pair.id)}
                  onClick={() => setActivePairId(pair.id)}
                >
                  <article className="myth-card myth-card-fancy">
                    <div className="myth-card-top">
                      <span className="myth-label">MITO #{idx + 1}</span>
                      <span className="pair-chip" style={{ background: accent }}>
                        Par {idx + 1}
                      </span>
                    </div>
                    <p>{pair.myth}</p>
                  </article>

                  <div className="pair-connector-bridge" aria-hidden="true">
                    <span className="connector-line" />
                    <span className="connector-orb" style={{ borderColor: accent, color: accent }}>
                      ⇄
                    </span>
                    <span className="connector-line" />
                  </div>

                  <article className="truth-card truth-card-fancy">
                    <div className="myth-card-top">
                      <span className="truth-label">VERDAD #{idx + 1}</span>
                      <span className="pair-chip pair-chip-green">Verificado</span>
                    </div>
                    <p>{pair.truth}</p>
                  </article>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="match-game-box">
            <div className="match-game-header">
              <div>
                <strong>Paso 1:</strong> Toca un <strong>Mito</strong> rojo •{' '}
                <strong>Paso 2:</strong> Toca su <strong>Verdad</strong> verde correspondiente.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span className="badge badge-Activo">
                  Relacionados: {matchedIds.length} / {myths.length}
                </span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={resetMatcher}>
                  Mezclar de nuevo
                </button>
              </div>
            </div>

            {wrongTruthId ? (
              <div className="retry-hint-box" style={{ marginBottom: '14px' }}>
                <strong>Nana-chan te ayuda:</strong> Ese mito y esa verdad no coinciden. ¡Elige
                otra verdad verde para corregirlo!
              </div>
            ) : null}

            {matchedIds.length === myths.length && myths.length > 0 ? (
              <div className="match-win-banner">
                <span>¡Excelente! Relacionaste todos los mitos con sus verdades.</span>
                <button type="button" className="btn btn-primary btn-sm" onClick={resetMatcher}>
                  Jugar otra vez
                </button>
              </div>
            ) : null}

            <div className="match-columns">
              <div className="match-col">
                <div className="match-col-title">Mitos por desmontar</div>
                {myths.map((pair, idx) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedMythId === pair.id;
                  const matchIndex = matchedIds.indexOf(pair.id);
                  const color =
                    matchIndex >= 0 ? PAIR_COLORS[matchIndex % PAIR_COLORS.length] : '#f43f5e';
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched}
                      className={`match-card match-myth ${isSelected ? 'selected' : ''} ${isMatched ? 'matched' : ''}`}
                      style={isMatched ? { borderColor: color } : undefined}
                      onClick={() => {
                        setSelectedMythId(pair.id);
                        setWrongTruthId(null);
                      }}
                    >
                      <div className="match-card-meta">
                        <span className="myth-label">MITO {idx + 1}</span>
                        {isMatched ? (
                          <span className="pair-chip" style={{ background: color }}>
                            ✓ Par {matchIndex + 1}
                          </span>
                        ) : isSelected ? (
                          <span className="pair-chip" style={{ background: '#0f2c3f' }}>
                            Seleccionado
                          </span>
                        ) : null}
                      </div>
                      <span>{pair.myth}</span>
                    </button>
                  );
                })}
              </div>

              <div className="match-col">
                <div className="match-col-title">Verdades científicas</div>
                {shuffledTruths.map((item) => {
                  const isMatched = matchedIds.includes(item.id);
                  const isWrong = wrongTruthId === item.id;
                  const matchIndex = matchedIds.indexOf(item.id);
                  const color =
                    matchIndex >= 0 ? PAIR_COLORS[matchIndex % PAIR_COLORS.length] : '#10b981';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isMatched}
                      className={`match-card match-truth ${isMatched ? 'matched' : ''} ${isWrong ? 'wrong-flash' : ''}`}
                      style={isMatched ? { borderColor: color } : undefined}
                      onClick={() => handleSelectTruth(item.id)}
                    >
                      <div className="match-card-meta">
                        <span className="truth-label">VERDAD</span>
                        {isMatched ? (
                          <span className="pair-chip" style={{ background: color }}>
                            ✓ Par {matchIndex + 1}
                          </span>
                        ) : null}
                      </div>
                      <span>{item.truth}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <CommentsSection
          sectionKey="mitos"
          placeholderText="comparte tu duda o comentario sobre estos mitos"
          comments={comments}
          users={users}
          currentUser={currentUser}
          onAddComment={onAddComment}
          onEditComment={onEditComment}
          onDeleteComment={onDeleteComment}
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}

export function DinamicasView({
  siteContent,
  experiences,
  users = [],
  currentUser,
  onOpenDynamic,
  onPublishExperience,
  onDeleteExperience,
  onNavigate,
}) {
  const [community, setCommunity] = useState(currentUser?.community || '');
  const [story, setStory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!story.trim()) return;
    onPublishExperience(community.trim(), story.trim());
    setStory('');
  };

  return (
    <section
      id="dinamicas"
      className="editorial-band band-lavender"
      aria-labelledby="dinamicas-title"
    >
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker">Participación comunitaria</span>
            <h2 id="dinamicas-title" className="section-heading">
              Dinámicas educativas y experiencias
            </h2>
            <p className="section-lead">
              Pon a prueba lo aprendido sobre el río Nanay, corrige errores al instante y comparte
              testimonios de tu comunidad.
            </p>
          </div>
        </div>

        <CardCarousel
          items={[
            {
              id: 'dyn-trivia',
              title: 'Trivia',
              desc: `${siteContent.trivia.length} preguntas sobre el río y su impacto en la salud. Gana puntos.`,
              pill: '+10 pts / acierto',
              btn: 'Jugar trivia',
              kind: 'trivia',
            },
            {
              id: 'dyn-tf',
              title: 'Verdadero o falso',
              desc: `Separa mitos de verdades (${siteContent.trueFalse.length} retos).`,
              pill: '+10 pts / acierto',
              btn: 'Comenzar',
              kind: 'tf',
            },
            {
              id: 'dyn-pledge',
              title: 'Compromiso verde',
              desc: `Elige una acción para cuidar el Nanay (${siteContent.commitments.length} acciones).`,
              pill: 'Acción comunitaria',
              btn: 'Elegir acción',
              kind: 'pledge',
            },
          ]}
          desktopColumns={3}
          ariaLabel="Dinámicas participativas"
          renderItem={(d) => (
            <article className="dynamic-card pro-card" style={{ height: '100%' }}>
              <div>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </div>
              <div className="dynamic-footer">
                <span className="points-pill">{d.pill}</span>
                <button
                  type="button"
                  className="btn btn-purple btn-sm"
                  onClick={() => onOpenDynamic(d.kind)}
                >
                  {d.btn}
                </button>
              </div>
            </article>
          )}
        />

        <div className="surface-box purple-surface" style={{ marginTop: '24px' }}>
          <div className="box-header-row">
            <h3>Cuenta tu experiencia</h3>
            {currentUser ? (
              <span className="badge badge-Visitante">Tus puntos: {currentUser.points || 0}</span>
            ) : null}
          </div>

          {currentUser ? (
            <form onSubmit={handleSubmit}>
              <div className="form-row-inline" style={{ marginBottom: '10px' }}>
                <input
                  type="text"
                  className="input"
                  value={community}
                  onChange={(e) => setCommunity(e.target.value)}
                  placeholder="Comunidad o zona (ej. Santa Clara)"
                  style={{ maxWidth: '260px' }}
                />
                <span className="points-pill" style={{ alignSelf: 'center' }}>
                  Publicando como {currentUser.name}
                </span>
              </div>
              <div className="form-row-inline">
                <textarea
                  className="textarea"
                  required
                  maxLength={500}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="Escribe aquí tu historia o experiencia observada en el río Nanay..."
                />
                <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
                  Publicar
                </button>
              </div>
            </form>
          ) : (
            <div className="box-header-row" style={{ marginBottom: 0 }}>
              <span style={{ color: 'var(--text-secondary)' }}>
                Escribe aquí tu historia <strong>(requiere sesión)</strong>
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('acceso')}
              >
                Iniciar sesión para publicar
              </button>
            </div>
          )}

          <div className="experiences-list">
            {experiences.map((exp) => {
              const authorUser = users.find((u) => u.id === exp.authorId) || {
                name: exp.authorName,
                avatarColor: '#3b82f6',
                avatarImage: '',
              };
              return (
                <article key={exp.id} className="comment-item">
                  <div className="comment-top">
                    <div className="comment-author">
                      <UserAvatar user={authorUser} size={28} />
                      <span>{exp.authorName}</span>
                      {exp.community ? (
                        <span className="badge badge-Visitante">{exp.community}</span>
                      ) : null}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="comment-meta">{exp.createdAt}</span>
                      {currentUser?.role === 'Administrador' ? (
                        <button
                          type="button"
                          className="btn btn-danger-soft btn-sm"
                          onClick={() => onDeleteExperience(exp.id)}
                        >
                          Eliminar
                        </button>
                      ) : null}
                    </div>
                  </div>
                  <p className="comment-body">{exp.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EncuestaView({ questions, onSubmitSurvey }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSurvey(answers);
    setAnswers({});
    setSubmitted(true);
  };

  return (
    <section id="encuesta" className="editorial-band band-white" aria-labelledby="encuesta-title">
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker">Diagnóstico comunitario</span>
            <h2 id="encuesta-title" className="section-heading">
              Encuesta ciudadana sobre agua y consumo
            </h2>
            <p className="section-lead">
              Responde las 3 preguntas para conocer los resultados acumulados de las comunidades del
              Nanay.
            </p>
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <div className="survey-list">
              {questions.map((q) => (
                <div key={q.id} className="survey-card">
                  <div className="survey-question-row">
                    <span className="survey-question-text">{q.text}</span>
                    <div className="survey-options">
                      {q.options.map((opt) => (
                        <label key={opt} className="radio-pill">
                          <input
                            type="radio"
                            name={`survey-${q.id}`}
                            value={opt}
                            required
                            checked={answers[q.id] === opt}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button type="submit" className="btn btn-primary">
              Enviar respuestas y ver resultados
            </button>
          </form>
        ) : (
          <div className="survey-results-box">
            <div className="match-win-banner" style={{ marginBottom: '18px' }}>
              <span>Cuestionario completado. Resultados acumulados de la comunidad:</span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSubmitted(false)}
              >
                Responder de nuevo
              </button>
            </div>
            <div className="box-header-row">
              <h3>Resultados acumulados</h3>
              <span className="badge badge-Visitante">
                {questions[0] ? Object.values(questions[0].counts).reduce((a, b) => a + b, 0) : 0}{' '}
                respuestas
              </span>
            </div>
            {questions.map((q) => {
              const total = Object.values(q.counts).reduce((a, b) => a + b, 0) || 1;
              return (
                <div key={q.id} style={{ marginBottom: '18px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: '8px' }}>
                    {q.text}
                  </div>
                  {q.options.map((opt) => {
                    const val = q.counts[opt] || 0;
                    const pct = Math.round((val / total) * 100);
                    return (
                      <div key={opt} className="result-bar-row">
                        <div className="result-bar-label">
                          <span>{opt}</span>
                          <span>
                            {val} ({pct}%)
                          </span>
                        </div>
                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{ width: `${pct}%`, background: 'var(--blue)' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export function DenunciarView({ prefilledLocation = '', onSubmitReport, onShowToast }) {
  const [type, setType] = useState('');
  const [location, setLocation] = useState(prefilledLocation);
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState({ dataUrl: '', type: '' });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      onShowToast('Para el prototipo local, adjunta un archivo menor a 1.5 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setMedia({ dataUrl: reader.result, type: file.type });
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitReport({ type, location: location.trim(), description: description.trim(), media });
    setType('');
    setLocation('');
    setDescription('');
    setMedia({ dataUrl: '', type: '' });
  };

  return (
    <section id="denunciar" className="editorial-band band-rose" aria-labelledby="denunciar-title">
      <div className="section-inner">
        <div className="section-header-flex">
          <div>
            <span className="section-kicker" style={{ color: '#be123c' }}>
              Canal confidencial
            </span>
            <h2 id="denunciar-title" className="section-heading">
              Denuncia anónima
            </h2>
            <p className="section-lead">
              No se guarda tu nombre ni tu dirección IP. Cualquier persona puede alertar sobre
              dragas, derrames o contaminación en el río Nanay.
            </p>
          </div>
          <div className="niveles-photo-pill" style={{ borderColor: '#fecdd3' }}>
            <img src="/assets/sec-denunciar.jpg" alt="Protección ambiental del Nanay" />
            <div>
              <strong>Privacidad total</strong>
              <span>Sin registro ni rastreo</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="report-surface-card">
          <div className="report-form-grid">
            <div className="report-field">
              <label htmlFor="report-type">Tipo de contaminación</label>
              <select
                id="report-type"
                className="select"
                required
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Seleccionar tipo...</option>
                <option value="Mercurio / Minería ilegal">Mercurio / Minería ilegal (dragas)</option>
                <option value="Hidrocarburos">Hidrocarburos / Derrame de combustible</option>
                <option value="Residuos sólidos">Residuos sólidos / Basura</option>
                <option value="Aguas residuales">Aguas residuales / Desagües</option>
                <option value="Otro">Otro incidente ambiental</option>
              </select>
            </div>
            <div className="report-field">
              <label htmlFor="report-location">Lugar o comunidad</label>
              <input
                id="report-location"
                type="text"
                className="input"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej. Bocatoma, Santa Clara, Mazán..."
              />
            </div>
          </div>

          <div className="report-field report-textarea-wrap">
            <label htmlFor="report-desc">Describe lo que viste</label>
            <textarea
              id="report-desc"
              className="textarea"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe fecha aproximada, embarcaciones, color del agua o situación observada..."
            />
          </div>

          <div className="report-actions-row">
            <div>
              <label className="file-upload-btn" htmlFor="report-media-input">
                <span>Adjuntar foto o video (opcional)</span>
              </label>
              <input
                id="report-media-input"
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={handleFileChange}
              />
              {media.dataUrl ? (
                <div className="media-preview-box">
                  {media.type.startsWith('video/') ? (
                    <video src={media.dataUrl} controls />
                  ) : (
                    <img src={media.dataUrl} alt="Evidencia adjunta" />
                  )}
                </div>
              ) : null}
            </div>
            <button type="submit" className="btn btn-danger">
              Enviar denuncia
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export function LoginView({ onLogin, onOpenRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <section className="section-inner page-standalone-wrap" aria-labelledby="acceso-title">
      <div className="auth-standalone-shell">
        <aside className="auth-aside-card">
          <div>
            <div className="auth-aside-logo">
              <img src="/assets/logo-nanay.jpg" alt="Logo SOS Río Nanay" />
            </div>
            <h2>Defiende el río Nanay junto a tu comunidad</h2>
            <p>
              Ingresa a tu cuenta para comentar resultados de mercurio, compartir experiencias y
              participar en nuestras dinámicas educativas.
            </p>
          </div>
          <div className="auth-aside-perks">
            <strong>Permisos del Visitante</strong>
            Ver contenido, comentar, denunciar anónimamente, participar en dinámicas, contar
            experiencias y editar tu perfil con tu propia foto.
          </div>
        </aside>

        <div className="auth-form-card">
          <h1 id="acceso-title">Iniciar sesión</h1>
          <p className="auth-form-subtitle">
            Ingresa tus credenciales y elige tu tipo de acceso.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const role = e.nativeEvent?.submitter?.dataset?.role || 'Visitante';
              onLogin(email, password, role);
            }}
          >
            <div className="auth-field-box">
              <label htmlFor="login-email">Correo electrónico</label>
              <input
                id="login-email"
                type="email"
                className="input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
              />
            </div>
            <div className="auth-field-box">
              <label htmlFor="login-pass">Contraseña</label>
              <input
                id="login-pass"
                type="password"
                className="input"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <div className="auth-btn-row">
              <button type="submit" className="btn btn-primary" data-role="Visitante">
                Entrar como Visitante
              </button>
              <button type="submit" className="btn btn-purple" data-role="Administrador">
                Entrar como Administrador
              </button>
            </div>
          </form>

          <div className="auth-divider-row">
            <span>¿Aún no tienes cuenta de visitante?</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenRegister}>
              Crear cuenta nueva
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PerfilView({
  currentUser,
  onUpdateProfile,
  onLogout,
  onNavigate,
  onShowToast,
}) {
  const [profName, setProfName] = useState(currentUser?.name || '');
  const [profCommunity, setProfCommunity] = useState(currentUser?.community || '');

  if (!currentUser) return null;

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      onShowToast('Elige una foto menor a 1.5 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onUpdateProfile({ avatarImage: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <section className="section-inner page-standalone-wrap" aria-labelledby="perfil-title">
      <div className="profile-shell">
        <div className="profile-cover">
          <span className="profile-cover-tag">SOS Río Nanay • Perfil de {currentUser.role}</span>
        </div>

        <div className="profile-body">
          <div className="profile-identity-row">
            <div className="profile-avatar-stage">
              <div className="profile-avatar-frame">
                <UserAvatar user={currentUser} size={100} />
                <label
                  htmlFor="profile-avatar-upload"
                  className="profile-photo-trigger"
                  title="Subir foto de perfil"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </label>
                <input
                  id="profile-avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </div>

              <div className="profile-name-block">
                <h1 id="perfil-title">{currentUser.name}</h1>
                <div className="profile-name-meta">
                  {currentUser.email}
                  {currentUser.community ? ` • ${currentUser.community}` : ''}
                </div>
              </div>
            </div>

            <div className="profile-stats-pills">
              <div className="profile-stat-chip">
                <strong>{currentUser.points || 0}</strong>
                <span>Puntos</span>
              </div>
              <div className="profile-stat-chip">
                <strong>{(currentUser.pledges || []).length}</strong>
                <span>Compromisos</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateProfile({ name: profName.trim(), community: profCommunity.trim() });
            }}
          >
            <div className="profile-photo-card">
              <div className="profile-photo-card-top">
                <div>
                  <strong style={{ fontSize: '0.92rem', color: '#0f2c3f' }}>
                    Foto de perfil personalizada
                  </strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Sube una imagen desde tu dispositivo o elige un color de avatar.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <label htmlFor="profile-avatar-upload" className="btn btn-primary btn-sm">
                    Subir foto
                  </label>
                  {currentUser.avatarImage ? (
                    <button
                      type="button"
                      className="btn btn-danger-soft btn-sm"
                      onClick={() => onUpdateProfile({ avatarImage: '' })}
                    >
                      Quitar foto
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="avatar-picker">
                {AVATAR_COLORS.map((col) => (
                  <button
                    key={col}
                    type="button"
                    className={`avatar-preset ${
                      currentUser.avatarColor === col && !currentUser.avatarImage ? 'selected' : ''
                    }`}
                    style={{ background: col }}
                    onClick={() => onUpdateProfile({ avatarColor: col, avatarImage: '' })}
                    aria-label={`Color ${col}`}
                  >
                    {(currentUser.name || 'U')[0].toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="report-form-grid" style={{ marginBottom: '4px' }}>
              <div className="auth-field-box" style={{ marginBottom: 0 }}>
                <label htmlFor="prof-name">Nombre completo o apodo</label>
                <input
                  id="prof-name"
                  type="text"
                  className="input"
                  required
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                />
              </div>

              <div className="auth-field-box" style={{ marginBottom: 0 }}>
                <label htmlFor="prof-community">Comunidad o distrito</label>
                <input
                  id="prof-community"
                  type="text"
                  className="input"
                  value={profCommunity}
                  onChange={(e) => setProfCommunity(e.target.value)}
                  placeholder="Ej. Santa Clara, Punchana, Iquitos..."
                />
              </div>
            </div>

            <div className="profile-actions-bar">
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-primary">
                  Guardar cambios
                </button>
                {currentUser.role === 'Administrador' ? (
                  <button
                    type="button"
                    className="btn btn-purple"
                    onClick={() => onNavigate('admin')}
                  >
                    Ir al Panel Admin
                  </button>
                ) : null}
              </div>

              <button type="button" className="btn btn-secondary" onClick={onLogout}>
                Cerrar sesión
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function RegisterModalForm({ onSubmit, onShowToast }) {
  const [avatarImage, setAvatarImage] = useState('');

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      onShowToast('Elige una foto menor a 1.5 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setAvatarImage(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        onSubmit({
          name: String(fd.get('name')).trim(),
          community: String(fd.get('community')).trim(),
          email: String(fd.get('email')).trim().toLowerCase(),
          password: String(fd.get('password')),
          avatarImage,
        });
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
        <div
          className="avatar-circle"
          style={{ width: '56px', height: '56px', background: '#0369a1', fontSize: '1.1rem' }}
        >
          {avatarImage ? <img src={avatarImage} alt="Vista previa" /> : 'NV'}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
            Subir foto de perfil (opcional)
            <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          </label>
          {avatarImage ? (
            <button
              type="button"
              className="btn btn-danger-soft btn-sm"
              onClick={() => setAvatarImage('')}
            >
              Quitar
            </button>
          ) : null}
        </div>
      </div>

      <div className="auth-field-box">
        <label htmlFor="reg-name">Nombre completo o apodo</label>
        <input
          id="reg-name"
          name="name"
          type="text"
          className="input"
          required
          placeholder="Ej. Carlos Ríos"
        />
      </div>
      <div className="auth-field-box">
        <label htmlFor="reg-community">Comunidad</label>
        <input
          id="reg-community"
          name="community"
          type="text"
          className="input"
          required
          placeholder="Ej. Padre Cocha"
        />
      </div>
      <div className="auth-field-box">
        <label htmlFor="reg-email">Correo</label>
        <input
          id="reg-email"
          name="email"
          type="email"
          className="input"
          required
          placeholder="carlos@ejemplo.com"
        />
      </div>
      <div className="auth-field-box">
        <label htmlFor="reg-pass">Contraseña</label>
        <input
          id="reg-pass"
          name="password"
          type="password"
          className="input"
          required
          minLength={4}
          placeholder="Mínimo 4 caracteres"
        />
      </div>
      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
        Crear cuenta y entrar
      </button>
    </form>
  );
}
