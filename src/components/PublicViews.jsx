import { useState } from 'react';
import { AVATAR_COLORS, formatNumber } from '../data/defaultState';
import { CommentsSection, UserAvatar } from './CommentsSection';

export function InicioView({ hero, totalReportsCount, onNavigate }) {
  return (
    <section className="page-view active" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <h1 id="hero-title" className="hero-title">
            {hero.title}
          </h1>
          <p className="hero-desc">{hero.subtitle}</p>
          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('niveles')}>
              Ver niveles de mercurio
            </button>
            <button
              type="button"
              className="btn btn-danger-soft"
              onClick={() => onNavigate('denunciar')}
            >
              Denunciar de forma anónima
            </button>
          </div>
        </div>
        <div className="hero-image-card">
          <img
            src={hero.imageUrl || '/assets/rio-nanay.jpg'}
            alt="Vista panorámica del río Nanay en la Amazonía peruana"
          />
          <div className="hero-image-caption">
            <span>{hero.imageCaption || 'Río Nanay, Loreto'}</span>
            <span className={`badge badge-${hero.currentLevel}`}>Nivel {hero.currentLevel}</span>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Nivel actual</div>
          <div className={`metric-value level-${hero.currentLevel}`}>{hero.currentLevel}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Denuncias recibidas</div>
          <div className="metric-value">{formatNumber(totalReportsCount)}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Participantes</div>
          <div className="metric-value">{formatNumber(hero.participantsCount)}</div>
        </div>
      </div>

      <div className="home-quick-grid">
        <button
          type="button"
          className="quick-link-card"
          onClick={() => onNavigate('contaminantes')}
        >
          <h3>Tipos de contaminantes</h3>
          <p>Conoce cómo afectan el mercurio, hidrocarburos, plásticos y desagües al río.</p>
        </button>
        <button type="button" className="quick-link-card" onClick={() => onNavigate('dinamicas')}>
          <h3>Dinámicas y experiencias</h3>
          <p>Participa en la trivia, verdadero o falso, compromiso verde y cuenta tu historia.</p>
        </button>
        <button type="button" className="quick-link-card" onClick={() => onNavigate('encuesta')}>
          <h3>Encuesta ciudadana</h3>
          <p>Responde 3 preguntas rápidas sobre consumo de pescado y percepción del río.</p>
        </button>
      </div>
    </section>
  );
}

export function NivelesView({
  points,
  comments,
  currentUser,
  onAddComment,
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
    <section className="page-view active" aria-labelledby="niveles-title">
      <h1 id="niveles-title" className="page-title">
        Niveles de mercurio
      </h1>
      <p className="page-subtitle">
        Referencias de concentración y resultados recientes por punto de monitoreo en la cuenca del
        Nanay.
      </p>

      <div className="legend-grid">
        <div className="legend-pill legend-low">Bajo: menos de 0,5 mg/kg</div>
        <div className="legend-pill legend-med">Medio: 0,5 a 1 mg/kg</div>
        <div className="legend-pill legend-high">Alto: más de 1 mg/kg</div>
      </div>

      <div className="points-grid">
        {points.map((pt) => (
          <article key={pt.id} className="point-card">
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
        ))}
      </div>

      <CommentsSection
        sectionKey="niveles"
        placeholderText="escribe tu comentario sobre estos resultados"
        comments={comments}
        currentUser={currentUser}
        onAddComment={onAddComment}
        onDeleteComment={onDeleteComment}
        onNavigate={onNavigate}
      />
    </section>
  );
}

export function ContaminantesView({ contaminants }) {
  return (
    <section className="page-view active" aria-labelledby="contaminantes-title">
      <h1 id="contaminantes-title" className="page-title">
        Tipos de contaminantes
      </h1>
      <p className="page-subtitle">
        Principales agentes que afectan la calidad del agua, los peces y la salud de las comunidades
        del río Nanay.
      </p>

      <div className="contaminants-grid">
        {contaminants.map((item) => (
          <article
            key={item.id}
            className={`contaminant-card ${item.priority ? 'is-priority' : ''}`}
          >
            <div className="point-header" style={{ marginBottom: '8px' }}>
              <h3>{item.name}</h3>
              {item.priority ? <span className="badge badge-Alto">Riesgo crítico</span> : null}
            </div>
            <p>{item.description}</p>
            {item.detail ? (
              <div className="contaminant-detail">
                <strong>Impacto:</strong> {item.detail}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export function MitosView({
  myths,
  comments,
  currentUser,
  onAddComment,
  onDeleteComment,
  onNavigate,
}) {
  return (
    <section className="page-view active" aria-labelledby="mitos-title">
      <h1 id="mitos-title" className="page-title">
        Mitos y verdades
      </h1>
      <p className="page-subtitle">
        Información verificada para desmontar creencias erróneas sobre el mercurio y el consumo de
        agua o pescado.
      </p>

      <div className="myths-grid">
        {myths.map((pair) => (
          <div key={pair.id} style={{ display: 'contents' }}>
            <article className="myth-card">
              <span className="myth-label">MITO</span>
              <p>{pair.myth}</p>
            </article>
            <article className="truth-card">
              <span className="truth-label">VERDAD</span>
              <p>{pair.truth}</p>
            </article>
          </div>
        ))}
      </div>

      <CommentsSection
        sectionKey="mitos"
        placeholderText="comparte tu duda o comentario sobre estos mitos"
        comments={comments}
        currentUser={currentUser}
        onAddComment={onAddComment}
        onDeleteComment={onDeleteComment}
        onNavigate={onNavigate}
      />
    </section>
  );
}

export function DinamicasView({
  siteContent,
  experiences,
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
    <section className="page-view active" aria-labelledby="dinamicas-title">
      <h1 id="dinamicas-title" className="page-title">
        Dinámicas y experiencias
      </h1>
      <p className="page-subtitle">
        Aprende jugando sobre el cuidado del río Nanay y comparte testimonios de tu comunidad.
      </p>

      <div className="dynamics-grid">
        <article className="dynamic-card">
          <div>
            <h3>Trivia</h3>
            <p>{siteContent.trivia.length} preguntas sobre el río. Gana puntos.</p>
          </div>
          <div className="dynamic-footer">
            <span className="points-pill">+10 pts / acierto</span>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() => onOpenDynamic('trivia')}
            >
              Jugar trivia
            </button>
          </div>
        </article>

        <article className="dynamic-card">
          <div>
            <h3>Verdadero o falso</h3>
            <p>Separa mitos de verdades ({siteContent.trueFalse.length} retos).</p>
          </div>
          <div className="dynamic-footer">
            <span className="points-pill">+10 pts / acierto</span>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() => onOpenDynamic('tf')}
            >
              Comenzar
            </button>
          </div>
        </article>

        <article className="dynamic-card">
          <div>
            <h3>Compromiso verde</h3>
            <p>Elige una acción para cuidar el Nanay ({siteContent.commitments.length} acciones).</p>
          </div>
          <div className="dynamic-footer">
            <span className="points-pill">Acción comunitaria</span>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() => onOpenDynamic('pledge')}
            >
              Elegir acción
            </button>
          </div>
        </article>
      </div>

      <div className="surface-box purple-surface">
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
          {experiences.map((exp) => (
            <article key={exp.id} className="comment-item">
              <div className="comment-top">
                <div className="comment-author">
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
          ))}
        </div>
      </div>
    </section>
  );
}

export function EncuestaView({ questions, onSubmitSurvey }) {
  const [answers, setAnswers] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSurvey(answers);
    setAnswers({});
  };

  return (
    <section className="page-view active" aria-labelledby="encuesta-title">
      <h1 id="encuesta-title" className="page-title">
        Encuesta ciudadana
      </h1>
      <p className="page-subtitle">
        Tu opinión ayuda a visibilizar los hábitos de consumo y la percepción de riesgo en las
        comunidades del Nanay.
      </p>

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
          Enviar respuestas
        </button>
      </form>

      <div className="survey-results-box">
        <div className="box-header-row">
          <h3>Resultados acumulados de la comunidad</h3>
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
                      <div className="bar-fill" style={{ width: `${pct}%`, background: 'var(--blue)' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function DenunciarView({ onSubmitReport, onShowToast }) {
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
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
    <section className="page-view active" aria-labelledby="denunciar-title">
      <h1 id="denunciar-title" className="page-title">
        Denuncia anónima
      </h1>
      <p className="page-subtitle">
        No se guarda tu nombre ni tu IP. Cualquier persona puede denunciar.
      </p>

      <form onSubmit={handleSubmit}>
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
    </section>
  );
}

export function AccesoView({
  currentUser,
  onLogin,
  onLogout,
  onUpdateProfile,
  onOpenRegister,
  onNavigate,
  onShowToast,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profName, setProfName] = useState(currentUser?.name || '');
  const [profCommunity, setProfCommunity] = useState(currentUser?.community || '');

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser) return;
    if (file.size > 1024 * 1024) {
      onShowToast('Elige una foto menor a 1 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onUpdateProfile({ avatarImage: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <section className="page-view active" aria-labelledby="acceso-title">
      <div className="auth-profile-grid">
        <div>
          <div id="acceso-title" className="auth-panel-header">
            Iniciar sesión
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const role = e.nativeEvent?.submitter?.dataset?.role || 'Visitante';
              onLogin(email, password, role);
            }}
          >
            <div className="auth-field-box">
              <label htmlFor="login-email">Correo</label>
              <input
                id="login-email"
                type="email"
                className="input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo1@ejemplo.com"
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
                placeholder="••••"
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

          <div className="demo-accounts-box">
            <strong>Acceso rápido de prueba:</strong>
            <div className="demo-btn-group">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setEmail('correo1@ejemplo.com');
                  setPassword('1234');
                }}
              >
                Demo Visitante
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setEmail('admin@nanay.org');
                  setPassword('admin123');
                }}
              >
                Demo Administrador
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenRegister}>
                Registrar Visitante nuevo
              </button>
            </div>
          </div>
        </div>

        {currentUser ? (
          <div>
            <div className="auth-panel-header">Mi perfil ({currentUser.role})</div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateProfile({ name: profName.trim(), community: profCommunity.trim() });
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                <UserAvatar user={currentUser} size={56} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{currentUser.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {currentUser.email} • Puntos: {currentUser.points || 0}
                  </div>
                </div>
              </div>

              <div className="auth-field-box">
                <label htmlFor="prof-name">Nombre</label>
                <input
                  id="prof-name"
                  type="text"
                  className="input"
                  required
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                />
              </div>

              <div className="auth-field-box">
                <label htmlFor="prof-community">Comunidad</label>
                <input
                  id="prof-community"
                  type="text"
                  className="input"
                  value={profCommunity}
                  onChange={(e) => setProfCommunity(e.target.value)}
                  placeholder="Tu comunidad o distrito"
                />
              </div>

              <div className="auth-field-box">
                <label>Foto de perfil (color o subir imagen)</label>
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
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                    Cambiar foto
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handlePhotoChange}
                    />
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '14px' }}>
                <button type="submit" className="btn btn-primary">
                  Guardar cambios
                </button>
                <button type="button" className="btn btn-secondary" onClick={onLogout}>
                  Cerrar sesión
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
            </form>
          </div>
        ) : (
          <div>
            <div className="auth-panel-header">Mi perfil (Visitante)</div>
            <div className="auth-field-box">
              <label>Nombre</label>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Inicia sesión para editar tu nombre
              </div>
            </div>
            <div className="auth-field-box">
              <label>Comunidad</label>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Inicia sesión para indicar tu comunidad
              </div>
            </div>
            <div className="auth-field-box">
              <label>Foto de perfil</label>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Podrás subir una foto o elegir avatar
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              disabled
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            >
              Guardar cambios
            </button>
          </div>
        )}
      </div>

      <div className="permissions-banner">
        <h4>Permisos del Visitante</h4>
        <p>
          Ver contenido, comentar, denunciar, participar en dinámicas, contar experiencias y editar
          su perfil.
        </p>
      </div>
    </section>
  );
}
