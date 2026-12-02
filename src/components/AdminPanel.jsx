import { useState } from 'react';
import { todayLabel } from '../data/defaultState';
import { UserAvatar } from './CommentsSection';

export function UserDetailModalContent({ user, commentsCount, experiencesCount, onToggleRisk, onDeleteRiskUser }) {
  const isRisk = user.status === 'En riesgo';
  const [reason, setReason] = useState(user.riskReason || '');

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
        <UserAvatar user={user} size={48} />
        <div>
          <div style={{ fontWeight: 800 }}>
            {user.name}{' '}
            <span className={`badge ${isRisk ? 'badge-Riesgo' : 'badge-Activo'}`}>{user.status}</span>
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {user.email} • {user.community || 'Sin comunidad'}
          </div>
        </div>
      </div>
      <p style={{ fontSize: '0.9rem' }}>
        <strong>Rol:</strong> {user.role} | <strong>Puntos en dinámicas:</strong> {user.points || 0}
      </p>
      <p style={{ fontSize: '0.9rem' }}>
        <strong>Actividad:</strong> {commentsCount} comentarios, {experiencesCount} experiencias
        publicadas.
      </p>

      {user.role !== 'Administrador' ? (
        <>
          <div className="auth-field-box" style={{ marginTop: '12px' }}>
            <label htmlFor="risk-reason-input">Motivo de riesgo / observación</label>
            <input
              id="risk-reason-input"
              type="text"
              className="input"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ej. Spam, suplantación o lenguaje ofensivo"
            />
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
            <button
              type="button"
              className={`btn ${isRisk ? 'btn-secondary' : 'btn-danger-soft'}`}
              onClick={() => onToggleRisk(user.id, reason)}
            >
              {isRisk ? 'Quitar estado En riesgo' : 'Marcar En riesgo'}
            </button>
            {isRisk ? (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDeleteRiskUser(user.id)}
              >
                Eliminar usuario de riesgo
              </button>
            ) : null}
          </div>
        </>
      ) : (
        <p style={{ color: 'var(--purple-text)', fontSize: '0.88rem' }}>
          Las cuentas de Administrador no pueden ser eliminadas desde esta vista.
        </p>
      )}
    </div>
  );
}

export function AdminPanel({
  adminTab,
  onChangeTab,
  state,
  onUpdateState,
  onOpenUserModal,
  onDeleteRiskUser,
  onDeleteComment,
  onDeleteExperience,
  onShowToast,
}) {
  const { siteContent, users, reports, comments, experiences } = state;

  const updateSiteContent = (updater) => {
    onUpdateState((prev) => ({
      ...prev,
      siteContent: updater(prev.siteContent),
    }));
  };

  if (adminTab === 'usuarios') {
    return (
      <section className="page-view active" aria-labelledby="admin-title">
        <h1 id="admin-title" className="page-title">
          Usuarios registrados
        </h1>
        <p className="page-subtitle">
          Revisa el estado de los visitantes y elimina cuentas marcadas en riesgo para proteger la
          comunidad.
        </p>

        <div className="admin-table-wrap">
          <div className="admin-table-header">
            <span>Nombre</span>
            <span>Correo</span>
            <span>Rol</span>
            <span>Estado</span>
            <span>Acción</span>
          </div>
          {users.map((u) => {
            const isRisk = u.status === 'En riesgo';
            return (
              <div key={u.id} className={`admin-table-row ${isRisk ? 'is-risk' : ''}`}>
                <strong>{u.name}</strong>
                <span>{u.email}</span>
                <span>{u.role}</span>
                <span>
                  <span className={`badge ${isRisk ? 'badge-Riesgo' : 'badge-Activo'}`}>
                    {u.status}
                  </span>
                </span>
                <div className="admin-row-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onOpenUserModal(u)}
                  >
                    Ver
                  </button>
                  {u.role !== 'Administrador' && isRisk ? (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDeleteRiskUser(u.id)}
                    >
                      Eliminar
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div className="admin-cards-grid">
          <button
            type="button"
            className="admin-shortcut-card"
            style={{ textAlign: 'left', border: '1px solid rgba(85,145,245,0.12)' }}
            onClick={() => onChangeTab('contenido')}
          >
            <h3>Editar páginas</h3>
            <p>Niveles, contaminantes, mitos, dinámicas y encuesta.</p>
          </button>
          <button
            type="button"
            className="admin-shortcut-card"
            style={{ textAlign: 'left', border: '1px solid rgba(85,145,245,0.12)' }}
            onClick={() => onChangeTab('denuncias')}
          >
            <h3>Gestionar denuncias y comentarios</h3>
            <p>Revisar, responder o retirar contenido.</p>
          </button>
        </div>
      </section>
    );
  }

  if (adminTab === 'contenido') {
    const { hero, mercuryPoints, contaminants, myths, pamaPrograms = [] } = siteContent;
    return (
      <section className="page-view active" aria-labelledby="admin-title">
        <h1 id="admin-title" className="page-title">
          Editar contenido del sitio
        </h1>
        <p className="page-subtitle">
          Los cambios que guardes aquí se reflejan al instante en las páginas públicas de Nanay Vivo.
        </p>

        <div className="admin-editor-section">
          <h3>Inicio (Portada y métricas)</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              updateSiteContent((sc) => ({
                ...sc,
                hero: {
                  ...sc.hero,
                  title: String(fd.get('title')).trim(),
                  subtitle: String(fd.get('subtitle')).trim(),
                  currentLevel: String(fd.get('currentLevel')),
                  participantsCount: Number(fd.get('participantsCount')) || 0,
                },
              }));
              onShowToast('Portada de Inicio actualizada.', 'success');
            }}
          >
            <div className="admin-form-grid">
              <div>
                <label>Título principal</label>
                <input className="input" name="title" defaultValue={hero.title} required />
              </div>
              <div>
                <label>Nivel actual general</label>
                <select className="select" name="currentLevel" defaultValue={hero.currentLevel}>
                  <option>Bajo</option>
                  <option>Medio</option>
                  <option>Alto</option>
                </select>
              </div>
              <div>
                <label>Participantes</label>
                <input
                  className="input"
                  type="number"
                  name="participantsCount"
                  defaultValue={hero.participantsCount}
                />
              </div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label>Subtítulo</label>
              <textarea className="textarea" name="subtitle" defaultValue={hero.subtitle} />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Guardar Inicio
            </button>
          </form>
        </div>

        <div className="admin-editor-section">
          <div className="box-header-row">
            <h3>Niveles de mercurio (Puntos de monitoreo)</h3>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() =>
                updateSiteContent((sc) => ({
                  ...sc,
                  mercuryPoints: [
                    ...sc.mercuryPoints,
                    {
                      id: `pt-${Date.now()}`,
                      name: 'Nuevo punto de monitoreo',
                      sample: 'agua',
                      level: 'Medio',
                      value: '0.60',
                      date: todayLabel(),
                    },
                  ],
                }))
              }
            >
              + Agregar punto
            </button>
          </div>
          {mercuryPoints.map((pt, idx) => (
            <form
              key={pt.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                updateSiteContent((sc) => ({
                  ...sc,
                  mercuryPoints: sc.mercuryPoints.map((item, i) =>
                    i === idx
                      ? {
                          ...item,
                          name: String(fd.get('name')).trim(),
                          sample: String(fd.get('sample')).trim(),
                          level: String(fd.get('level')),
                          value: String(fd.get('value')).trim(),
                          date: String(fd.get('date')).trim(),
                        }
                      : item
                  ),
                }));
                onShowToast('Punto de monitoreo actualizado.', 'success');
              }}
            >
              <div className="admin-form-grid">
                <div>
                  <label>Nombre del punto</label>
                  <input className="input" name="name" defaultValue={pt.name} required />
                </div>
                <div>
                  <label>Muestra</label>
                  <input className="input" name="sample" defaultValue={pt.sample} required />
                </div>
                <div>
                  <label>Nivel</label>
                  <select className="select" name="level" defaultValue={pt.level}>
                    <option>Bajo</option>
                    <option>Medio</option>
                    <option>Alto</option>
                  </select>
                </div>
                <div>
                  <label>Valor (mg/kg)</label>
                  <input className="input" name="value" defaultValue={pt.value} />
                </div>
                <div>
                  <label>Fecha</label>
                  <input className="input" name="date" defaultValue={pt.date} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Guardar punto
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() =>
                    updateSiteContent((sc) => ({
                      ...sc,
                      mercuryPoints: sc.mercuryPoints.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Eliminar
                </button>
              </div>
            </form>
          ))}
        </div>

        <div className="admin-editor-section">
          <div className="box-header-row">
            <h3>Tipos de contaminantes</h3>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() =>
                updateSiteContent((sc) => ({
                  ...sc,
                  contaminants: [
                    ...sc.contaminants,
                    {
                      id: `cont-${Date.now()}`,
                      name: 'Nuevo contaminante',
                      description: 'Descripción breve del contaminante.',
                      detail: 'Detalle del impacto.',
                      priority: false,
                    },
                  ],
                }))
              }
            >
              + Agregar contaminante
            </button>
          </div>
          {contaminants.map((c, idx) => (
            <form
              key={c.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                updateSiteContent((sc) => ({
                  ...sc,
                  contaminants: sc.contaminants.map((item, i) =>
                    i === idx
                      ? {
                          ...item,
                          name: String(fd.get('name')).trim(),
                          description: String(fd.get('description')).trim(),
                          detail: String(fd.get('detail')).trim(),
                          priority: fd.get('priority') === 'on',
                        }
                      : item
                  ),
                }));
                onShowToast('Contaminante actualizado.', 'success');
              }}
            >
              <div className="admin-form-grid">
                <div>
                  <label>Nombre</label>
                  <input className="input" name="name" defaultValue={c.name} required />
                </div>
                <div>
                  <label>Descripción</label>
                  <input className="input" name="description" defaultValue={c.description} required />
                </div>
                <div>
                  <label>Detalle de impacto</label>
                  <input className="input" name="detail" defaultValue={c.detail || ''} />
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                  <input type="checkbox" name="priority" defaultChecked={c.priority} /> Destacar en
                  rojo (riesgo crítico)
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Guardar
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-sm"
                    onClick={() =>
                      updateSiteContent((sc) => ({
                        ...sc,
                        contaminants: sc.contaminants.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </form>
          ))}
        </div>

        <div className="admin-editor-section">
          <div className="box-header-row">
            <h3>Mitos y verdades</h3>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() =>
                updateSiteContent((sc) => ({
                  ...sc,
                  myths: [
                    ...sc.myths,
                    {
                      id: `myth-${Date.now()}`,
                      myth: 'Nuevo mito por verificar.',
                      truth: 'Explicación verificada.',
                    },
                  ],
                }))
              }
            >
              + Agregar par Mito/Verdad
            </button>
          </div>
          {myths.map((m, idx) => (
            <form
              key={m.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                updateSiteContent((sc) => ({
                  ...sc,
                  myths: sc.myths.map((item, i) =>
                    i === idx
                      ? {
                          ...item,
                          myth: String(fd.get('myth')).trim(),
                          truth: String(fd.get('truth')).trim(),
                        }
                      : item
                  ),
                }));
                onShowToast('Mito y verdad actualizados.', 'success');
              }}
            >
              <div className="admin-form-grid">
                <div>
                  <label>Mito</label>
                  <input className="input" name="myth" defaultValue={m.myth} required />
                </div>
                <div>
                  <label>Verdad</label>
                  <input className="input" name="truth" defaultValue={m.truth} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Guardar
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() =>
                    updateSiteContent((sc) => ({
                      ...sc,
                      myths: sc.myths.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Eliminar
                </button>
              </div>
            </form>
          ))}
        </div>

        <div className="admin-editor-section">
          <div className="box-header-row">
            <h3>Programas y metas PAMA Río Nanay</h3>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() =>
                updateSiteContent((sc) => ({
                  ...sc,
                  pamaPrograms: [
                    ...(sc.pamaPrograms || []),
                    {
                      id: `pama-${Date.now()}`,
                      axis: 'Gestión ambiental',
                      title: 'Nueva medida PAMA',
                      measure: 'Descripción de la acción de prevención o mitigación.',
                      indicator: 'Indicador de cumplimiento',
                      status: 'En ejecución',
                      targetSection: 'niveles',
                    },
                  ],
                }))
              }
            >
              + Agregar medida PAMA
            </button>
          </div>
          {pamaPrograms.map((p, idx) => (
            <form
              key={p.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                updateSiteContent((sc) => ({
                  ...sc,
                  pamaPrograms: (sc.pamaPrograms || []).map((item, i) =>
                    i === idx
                      ? {
                          ...item,
                          axis: String(fd.get('axis')).trim(),
                          title: String(fd.get('title')).trim(),
                          measure: String(fd.get('measure')).trim(),
                          indicator: String(fd.get('indicator')).trim(),
                          status: String(fd.get('status')),
                        }
                      : item
                  ),
                }));
                onShowToast('Medida PAMA actualizada.', 'success');
              }}
            >
              <div className="admin-form-grid">
                <div>
                  <label>Eje PAMA</label>
                  <input className="input" name="axis" defaultValue={p.axis} required />
                </div>
                <div>
                  <label>Programa / Medida</label>
                  <input className="input" name="title" defaultValue={p.title} required />
                </div>
                <div>
                  <label>Estado</label>
                  <select className="select" name="status" defaultValue={p.status}>
                    <option>Prioritario</option>
                    <option>En ejecución</option>
                    <option>Vigilancia activa</option>
                  </select>
                </div>
                <div>
                  <label>Indicador</label>
                  <input className="input" name="indicator" defaultValue={p.indicator} required />
                </div>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Descripción de la medida</label>
                <input className="input" name="measure" defaultValue={p.measure} required />
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Guardar
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() =>
                    updateSiteContent((sc) => ({
                      ...sc,
                      pamaPrograms: (sc.pamaPrograms || []).filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Eliminar
                </button>
              </div>
            </form>
          ))}
        </div>
      </section>
    );
  }

  if (adminTab === 'denuncias') {
    return (
      <section className="page-view active" aria-labelledby="admin-title">
        <h1 id="admin-title" className="page-title">
          Gestionar denuncias y comentarios
        </h1>
        <p className="page-subtitle">
          Revisa las denuncias anónimas recibidas (sin identidad ni IP) y modera comentarios o
          experiencias.
        </p>

        <div className="admin-editor-section">
          <h3>Denuncias anónimas recibidas ({reports.length})</h3>
          {reports.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No hay denuncias registradas.</p>
          ) : (
            reports.map((r, idx) => (
              <form
                key={r.id}
                className="admin-item-card"
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  onUpdateState((prev) => ({
                    ...prev,
                    reports: prev.reports.map((item, i) =>
                      i === idx
                        ? {
                            ...item,
                            status: String(fd.get('status')),
                            adminNote: String(fd.get('adminNote')).trim(),
                          }
                        : item
                    ),
                  }));
                  onShowToast('Denuncia actualizada.', 'success');
                }}
              >
                <div className="comment-top">
                  <strong>
                    {r.code} — {r.type}
                  </strong>
                  <span
                    className={`badge badge-${
                      r.status === 'Verificada' ? 'Bajo' : r.status === 'En revisión' ? 'Medio' : 'Alto'
                    }`}
                  >
                    {r.status}
                  </span>
                </div>
                <p style={{ margin: '6px 0', fontSize: '0.92rem' }}>
                  <strong>Lugar:</strong> {r.location} • <strong>Fecha:</strong> {r.createdAt}
                </p>
                <p style={{ margin: '0 0 10px', fontSize: '0.93rem' }}>{r.description}</p>
                {r.mediaDataUrl ? (
                  <div className="media-preview-box" style={{ marginBottom: '10px' }}>
                    {r.mediaType.startsWith('video/') ? (
                      <video src={r.mediaDataUrl} controls />
                    ) : (
                      <img src={r.mediaDataUrl} alt="Evidencia" />
                    )}
                  </div>
                ) : null}
                <div className="admin-form-grid">
                  <div>
                    <label>Estado</label>
                    <select className="select" name="status" defaultValue={r.status}>
                      <option>Pendiente</option>
                      <option>En revisión</option>
                      <option>Verificada</option>
                    </select>
                  </div>
                  <div>
                    <label>Nota de seguimiento</label>
                    <input
                      className="input"
                      name="adminNote"
                      defaultValue={r.adminNote || ''}
                      placeholder="Agregar nota interna..."
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Actualizar denuncia
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-sm"
                    onClick={() => {
                      onUpdateState((prev) => ({
                        ...prev,
                        reports: prev.reports.filter((_, i) => i !== idx),
                      }));
                      onShowToast('Denuncia retirada.');
                    }}
                  >
                    Retirar
                  </button>
                </div>
              </form>
            ))
          )}
        </div>

        <div className="admin-editor-section">
          <h3>Comentarios de usuarios ({comments.length})</h3>
          {comments.map((c, idx) => (
            <form
              key={c.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                onUpdateState((prev) => ({
                  ...prev,
                  comments: prev.comments.map((item, i) =>
                    i === idx ? { ...item, adminReply: String(fd.get('adminReply')).trim() } : item
                  ),
                }));
                onShowToast('Respuesta guardada.', 'success');
              }}
            >
              <div className="comment-top">
                <strong>
                  {c.authorName} ({c.section})
                </strong>
                <span className="comment-meta">{c.createdAt}</span>
              </div>
              <p style={{ margin: '6px 0 10px' }}>{c.text}</p>
              <div className="form-row-inline">
                <input
                  className="input"
                  name="adminReply"
                  defaultValue={c.adminReply || ''}
                  placeholder="Responder como Administrador..."
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Guardar respuesta
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() => onDeleteComment(c.id)}
                >
                  Retirar
                </button>
              </div>
            </form>
          ))}
        </div>

        <div className="admin-editor-section">
          <h3>Experiencias publicadas ({experiences.length})</h3>
          {experiences.map((exp) => (
            <div key={exp.id} className="admin-item-card">
              <div className="comment-top">
                <strong>
                  {exp.authorName} — {exp.community}
                </strong>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() => onDeleteExperience(exp.id)}
                >
                  Retirar experiencia
                </button>
              </div>
              <p style={{ margin: '6px 0 0' }}>{exp.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (adminTab === 'encuesta') {
    const questions = siteContent.surveyQuestions;
    return (
      <section className="page-view active" aria-labelledby="admin-title">
        <h1 id="admin-title" className="page-title">
          Gestión de encuesta ciudadana
        </h1>
        <p className="page-subtitle">
          Edita las preguntas de la encuesta y consulta los resultados acumulados.
        </p>

        <div className="admin-editor-section">
          <div className="box-header-row">
            <h3>Preguntas activas ({questions.length})</h3>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() =>
                updateSiteContent((sc) => ({
                  ...sc,
                  surveyQuestions: [
                    ...sc.surveyQuestions,
                    {
                      id: `sq-${Date.now()}`,
                      text: `${sc.surveyQuestions.length + 1}. Nueva pregunta ciudadana`,
                      options: ['Sí', 'No'],
                      counts: { Sí: 0, No: 0 },
                    },
                  ],
                }))
              }
            >
              + Nueva pregunta
            </button>
          </div>
          {questions.map((q, idx) => (
            <form
              key={q.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const opts = String(fd.get('options'))
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean);
                updateSiteContent((sc) => ({
                  ...sc,
                  surveyQuestions: sc.surveyQuestions.map((item, i) => {
                    if (i !== idx) return item;
                    const nextCounts = {};
                    opts.forEach((o) => {
                      nextCounts[o] = item.counts[o] || 0;
                    });
                    return { ...item, text: String(fd.get('text')).trim(), options: opts, counts: nextCounts };
                  }),
                }));
                onShowToast('Pregunta de encuesta actualizada.', 'success');
              }}
            >
              <div className="admin-form-grid">
                <div>
                  <label>Texto de la pregunta</label>
                  <input className="input" name="text" defaultValue={q.text} required />
                </div>
                <div>
                  <label>Opciones (separadas por coma)</label>
                  <input
                    className="input"
                    name="options"
                    defaultValue={q.options.join(', ')}
                    required
                  />
                </div>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                Votos actuales: {q.options.map((o) => `${o}: ${q.counts[o] || 0}`).join(' | ')}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Guardar pregunta
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() =>
                    updateSiteContent((sc) => ({
                      ...sc,
                      surveyQuestions: sc.surveyQuestions.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Eliminar
                </button>
              </div>
            </form>
          ))}
        </div>

        <div className="admin-editor-section">
          <div className="box-header-row">
            <h3>Programas y metas PAMA Río Nanay</h3>
            <button
              type="button"
              className="btn btn-purple btn-sm"
              onClick={() =>
                updateSiteContent((sc) => ({
                  ...sc,
                  pamaPrograms: [
                    ...(sc.pamaPrograms || []),
                    {
                      id: `pama-${Date.now()}`,
                      axis: 'Gestión ambiental',
                      title: 'Nueva medida PAMA',
                      measure: 'Descripción de la acción de prevención o mitigación.',
                      indicator: 'Indicador de cumplimiento',
                      status: 'En ejecución',
                      targetSection: 'niveles',
                    },
                  ],
                }))
              }
            >
              + Agregar medida PAMA
            </button>
          </div>
          {pamaPrograms.map((p, idx) => (
            <form
              key={p.id}
              className="admin-item-card"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                updateSiteContent((sc) => ({
                  ...sc,
                  pamaPrograms: (sc.pamaPrograms || []).map((item, i) =>
                    i === idx
                      ? {
                          ...item,
                          axis: String(fd.get('axis')).trim(),
                          title: String(fd.get('title')).trim(),
                          measure: String(fd.get('measure')).trim(),
                          indicator: String(fd.get('indicator')).trim(),
                          status: String(fd.get('status')),
                        }
                      : item
                  ),
                }));
                onShowToast('Medida PAMA actualizada.', 'success');
              }}
            >
              <div className="admin-form-grid">
                <div>
                  <label>Eje PAMA</label>
                  <input className="input" name="axis" defaultValue={p.axis} required />
                </div>
                <div>
                  <label>Programa / Medida</label>
                  <input className="input" name="title" defaultValue={p.title} required />
                </div>
                <div>
                  <label>Estado</label>
                  <select className="select" name="status" defaultValue={p.status}>
                    <option>Prioritario</option>
                    <option>En ejecución</option>
                    <option>Vigilancia activa</option>
                  </select>
                </div>
                <div>
                  <label>Indicador</label>
                  <input className="input" name="indicator" defaultValue={p.indicator} required />
                </div>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Descripción de la medida</label>
                <input className="input" name="measure" defaultValue={p.measure} required />
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Guardar
                </button>
                <button
                  type="button"
                  className="btn btn-danger-soft btn-sm"
                  onClick={() =>
                    updateSiteContent((sc) => ({
                      ...sc,
                      pamaPrograms: (sc.pamaPrograms || []).filter((_, i) => i !== idx),
                    }))
                  }
                >
                  Eliminar
                </button>
              </div>
            </form>
          ))}
        </div>
      </section>
    );
  }

  // Dinámicas tab
  const { trivia, commitments } = siteContent;
  return (
    <section className="page-view active" aria-labelledby="admin-title">
      <h1 id="admin-title" className="page-title">
        Gestión de dinámicas
      </h1>
      <p className="page-subtitle">
        Administra las preguntas de la Trivia y las acciones del Compromiso verde.
      </p>

      <div className="admin-editor-section">
        <div className="box-header-row">
          <h3>Preguntas de Trivia ({trivia.length})</h3>
          <button
            type="button"
            className="btn btn-purple btn-sm"
            onClick={() =>
              updateSiteContent((sc) => ({
                ...sc,
                trivia: [
                  ...sc.trivia,
                  {
                    id: `q-${Date.now()}`,
                    question: 'Nueva pregunta sobre el río Nanay',
                    options: ['Opción A', 'Opción B', 'Opción C'],
                    answer: 0,
                    explanation: '',
                  },
                ],
              }))
            }
          >
            + Agregar pregunta
          </button>
        </div>
        {trivia.map((q, idx) => (
          <form
            key={q.id}
            className="admin-item-card"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const opts = String(fd.get('options'))
                .split('|')
                .map((s) => s.trim())
                .filter(Boolean);
              const ans = Math.min(Math.max(0, Number(fd.get('answer'))), Math.max(0, opts.length - 1));
              updateSiteContent((sc) => ({
                ...sc,
                trivia: sc.trivia.map((item, i) =>
                  i === idx
                    ? { ...item, question: String(fd.get('question')).trim(), options: opts, answer: ans }
                    : item
                ),
              }));
              onShowToast('Pregunta de trivia guardada.', 'success');
            }}
          >
            <div style={{ marginBottom: '10px' }}>
              <label>Pregunta</label>
              <input className="input" name="question" defaultValue={q.question} required />
            </div>
            <div className="admin-form-grid">
              <div>
                <label>Opciones (separadas por | )</label>
                <input className="input" name="options" defaultValue={q.options.join(' | ')} required />
              </div>
              <div>
                <label>Índice correcto (0, 1 o 2)</label>
                <input className="input" type="number" min="0" name="answer" defaultValue={q.answer} required />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn btn-primary btn-sm">
                Guardar
              </button>
              <button
                type="button"
                className="btn btn-danger-soft btn-sm"
                onClick={() =>
                  updateSiteContent((sc) => ({
                    ...sc,
                    trivia: sc.trivia.filter((_, i) => i !== idx),
                  }))
                }
              >
                Eliminar
              </button>
            </div>
          </form>
        ))}
      </div>

      <div className="admin-editor-section">
        <div className="box-header-row">
          <h3>Acciones de Compromiso verde</h3>
          <button
            type="button"
            className="btn btn-purple btn-sm"
            onClick={() =>
              updateSiteContent((sc) => ({
                ...sc,
                commitments: [
                  ...sc.commitments,
                  { id: `c-${Date.now()}`, text: 'Nueva acción comunitaria por el río Nanay', count: 0 },
                ],
              }))
            }
          >
            + Agregar acción
          </button>
        </div>
        {commitments.map((c, idx) => (
          <form
            key={c.id}
            className="admin-item-card"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              updateSiteContent((sc) => ({
                ...sc,
                commitments: sc.commitments.map((item, i) =>
                  i === idx ? { ...item, text: String(fd.get('text')).trim() } : item
                ),
              }));
              onShowToast('Compromiso actualizado.', 'success');
            }}
          >
            <div className="form-row-inline">
              <input className="input" name="text" defaultValue={c.text} required />
              <button type="submit" className="btn btn-primary btn-sm">
                Guardar
              </button>
              <button
                type="button"
                className="btn btn-danger-soft btn-sm"
                onClick={() =>
                  updateSiteContent((sc) => ({
                    ...sc,
                    commitments: sc.commitments.filter((_, i) => i !== idx),
                  }))
                }
              >
                Eliminar
              </button>
            </div>
          </form>
        ))}
      </div>
    </section>
  );
}
