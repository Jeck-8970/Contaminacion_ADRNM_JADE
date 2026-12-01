import { useEffect, useState } from 'react';
import { AdminPanel, UserDetailModalContent } from './components/AdminPanel';
import { UserAvatar } from './components/CommentsSection';
import { PledgeModal, TriviaModal, TrueFalseModal } from './components/DynamicsModals';
import {
  AccesoView,
  ContaminantesView,
  DenunciarView,
  DinamicasView,
  EncuestaView,
  InicioView,
  MitosView,
  NivelesView,
} from './components/PublicViews';
import { AVATAR_COLORS, loadAppState, STORAGE_KEY, todayLabel } from './data/defaultState';

const PUBLIC_NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'niveles', label: 'Niveles' },
  { id: 'contaminantes', label: 'Contaminantes' },
  { id: 'mitos', label: 'Mitos' },
  { id: 'dinamicas', label: 'Dinámicas' },
  { id: 'encuesta', label: 'Encuesta' },
  { id: 'denunciar', label: 'Denunciar' },
];

const ADMIN_TABS = [
  { id: 'contenido', label: 'Contenido' },
  { id: 'usuarios', label: 'Usuarios' },
  { id: 'denuncias', label: 'Denuncias' },
  { id: 'encuesta', label: 'Encuesta' },
  { id: 'dinamicas', label: 'Dinámicas' },
];

export default function App() {
  const [state, setState] = useState(() => loadAppState());
  const [activeView, setActiveView] = useState('inicio');
  const [adminTab, setAdminTab] = useState('usuarios');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in prototype mode
    }
  }, [state]);

  const currentUser = state.users.find((u) => u.id === state.currentUserId) || null;
  const totalReportsCount =
    (Number(state.siteContent.hero.reportsBaseCount) || 0) + state.reports.length;

  const showToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const navigateTo = (view) => {
    if (view === 'admin' && (!currentUser || currentUser.role !== 'Administrador')) {
      showToast('Solo el Administrador puede acceder al Panel Admin.', 'error');
      setActiveView('acceso');
    } else {
      setActiveView(view);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddComment = (section, text) => {
    if (!currentUser) return showToast('Debes iniciar sesión para comentar.', 'error');
    setState((prev) => ({
      ...prev,
      comments: [
        {
          id: `cm-${Date.now()}`,
          section,
          authorId: currentUser.id,
          authorName: currentUser.name,
          authorCommunity: currentUser.community,
          authorRole: currentUser.role,
          text,
          createdAt: todayLabel(),
          adminReply: '',
        },
        ...prev.comments,
      ],
    }));
    showToast('Comentario publicado.', 'success');
  };

  const handleDeleteComment = (id) => {
    setState((prev) => ({ ...prev, comments: prev.comments.filter((c) => c.id !== id) }));
    showToast('Comentario retirado.');
  };

  const handlePublishExperience = (community, text) => {
    if (!currentUser) return showToast('Debes iniciar sesión para contar tu experiencia.', 'error');
    setState((prev) => ({
      ...prev,
      experiences: [
        {
          id: `exp-${Date.now()}`,
          authorId: currentUser.id,
          authorName: currentUser.name,
          community: community || currentUser.community || 'Comunidad del Nanay',
          text,
          createdAt: todayLabel(),
        },
        ...prev.experiences,
      ],
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, points: (u.points || 0) + 10 } : u
      ),
    }));
    showToast('¡Experiencia publicada! (+10 pts)', 'success');
  };

  const handleDeleteExperience = (id) => {
    setState((prev) => ({ ...prev, experiences: prev.experiences.filter((x) => x.id !== id) }));
    showToast('Experiencia retirada.');
  };

  const handleSubmitSurvey = (answers) => {
    setState((prev) => ({
      ...prev,
      siteContent: {
        ...prev.siteContent,
        hero: {
          ...prev.siteContent.hero,
          participantsCount: prev.siteContent.hero.participantsCount + 1,
        },
        surveyQuestions: prev.siteContent.surveyQuestions.map((q) => {
          const ans = answers[q.id];
          if (!ans) return q;
          return { ...q, counts: { ...q.counts, [ans]: (q.counts[ans] || 0) + 1 } };
        }),
      },
    }));
    showToast('¡Gracias! Tus respuestas se han registrado.', 'success');
  };

  const handleSubmitReport = ({ type, location, description, media }) => {
    const code = `NV-2026-${String(totalReportsCount + 1).padStart(4, '0')}`;
    setState((prev) => ({
      ...prev,
      reports: [
        {
          id: `rep-${Date.now()}`,
          code,
          type,
          location,
          description,
          mediaDataUrl: media.dataUrl || '',
          mediaType: media.type || '',
          createdAt: todayLabel(),
          status: 'Pendiente',
          adminNote: '',
        },
        ...prev.reports,
      ],
    }));
    setModal({
      title: 'Denuncia anónima enviada',
      content: (
        <div>
          <p>
            Tu reporte fue recibido de forma <strong>100% anónima</strong> (sin guardar tu nombre
            ni tu IP).
          </p>
          <p>
            Código de referencia: <span className="badge badge-Visitante">{code}</span>
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setModal(null)}>
            Entendido
          </button>
        </div>
      ),
    });
  };

  const handleLogin = (email, password, desiredRole) => {
    const cleanEmail = email.trim().toLowerCase();
    if (state.blockedEmails.includes(cleanEmail)) {
      return showToast('Esta cuenta fue eliminada por riesgo.', 'error');
    }
    const found = state.users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (!found) {
      return showToast('Correo o contraseña incorrectos. Usa los botones Demo para probar.', 'error');
    }
    if (found.role !== desiredRole) {
      return showToast(
        `Esta cuenta tiene rol ${found.role}. Usa el botón "Entrar como ${found.role}".`,
        'error'
      );
    }
    setState((prev) => ({ ...prev, currentUserId: found.id }));
    showToast(`Sesión iniciada como ${found.name} (${found.role}).`, 'success');
    if (found.role === 'Administrador') {
      setAdminTab('usuarios');
      navigateTo('admin');
    }
  };

  const handleLogout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    showToast('Sesión cerrada.');
    navigateTo('inicio');
  };

  const handleUpdateProfile = (patch) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u)),
      comments: prev.comments.map((c) =>
        c.authorId === currentUser.id
          ? {
              ...c,
              authorName: patch.name ?? c.authorName,
              authorCommunity: patch.community ?? c.authorCommunity,
            }
          : c
      ),
      experiences: prev.experiences.map((x) =>
        x.authorId === currentUser.id ? { ...x, authorName: patch.name ?? x.authorName } : x
      ),
    }));
    showToast('Perfil actualizado correctamente.', 'success');
  };

  const openRegisterModal = () => {
    setModal({
      title: 'Crear cuenta de Visitante',
      content: (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const email = String(fd.get('email')).trim().toLowerCase();
            if (state.blockedEmails.includes(email)) {
              return showToast(
                'Esta cuenta fue eliminada por riesgo y no puede volver a registrarse.',
                'error'
              );
            }
            if (state.users.some((u) => u.email.toLowerCase() === email)) {
              return showToast('Ya existe un usuario con ese correo.', 'error');
            }
            const newUser = {
              id: `u-${Date.now()}`,
              name: String(fd.get('name')).trim(),
              email,
              password: String(fd.get('password')),
              role: 'Visitante',
              community: String(fd.get('community')).trim(),
              status: 'Activo',
              riskReason: '',
              avatarColor: AVATAR_COLORS[state.users.length % AVATAR_COLORS.length],
              avatarImage: '',
              points: 0,
              pledges: [],
            };
            setState((prev) => ({
              ...prev,
              users: [...prev.users, newUser],
              currentUserId: newUser.id,
              siteContent: {
                ...prev.siteContent,
                hero: {
                  ...prev.siteContent.hero,
                  participantsCount: prev.siteContent.hero.participantsCount + 1,
                },
              },
            }));
            setModal(null);
            showToast(`¡Bienvenido, ${newUser.name}!`, 'success');
          }}
        >
          <div className="auth-field-box">
            <label htmlFor="reg-name">Nombre completo o apodo</label>
            <input id="reg-name" name="name" type="text" className="input" required placeholder="Ej. Carlos Ríos" />
          </div>
          <div className="auth-field-box">
            <label htmlFor="reg-community">Comunidad</label>
            <input id="reg-community" name="community" type="text" className="input" required placeholder="Ej. Padre Cocha" />
          </div>
          <div className="auth-field-box">
            <label htmlFor="reg-email">Correo</label>
            <input id="reg-email" name="email" type="email" className="input" required placeholder="carlos@ejemplo.com" />
          </div>
          <div className="auth-field-box">
            <label htmlFor="reg-pass">Contraseña</label>
            <input id="reg-pass" name="password" type="password" className="input" required minLength={4} placeholder="Mínimo 4 caracteres" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Crear cuenta y entrar
          </button>
        </form>
      ),
    });
  };

  const handleOpenDynamic = (kind) => {
    if (!currentUser) {
      setModal({
        title: 'Inicia sesión para participar',
        content: (
          <div>
            <p>
              Para guardar tus puntos y registrar tu participación en esta dinámica, inicia sesión
              como Visitante.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setModal(null);
                  navigateTo('acceso');
                }}
              >
                Ir a Iniciar sesión
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        ),
      });
      return;
    }

    const addPoints = (pts) => {
      if (!pts) return;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === currentUser.id ? { ...u, points: (u.points || 0) + pts } : u
        ),
      }));
    };

    if (kind === 'trivia') {
      setModal({
        title: 'Trivia sobre el río Nanay',
        content: (
          <TriviaModal
            questions={state.siteContent.trivia}
            currentPoints={currentUser.points || 0}
            onComplete={addPoints}
            onClose={() => setModal(null)}
          />
        ),
      });
    } else if (kind === 'tf') {
      setModal({
        title: 'Verdadero o falso',
        content: (
          <TrueFalseModal
            items={state.siteContent.trueFalse}
            currentPoints={currentUser.points || 0}
            onComplete={addPoints}
            onClose={() => setModal(null)}
          />
        ),
      });
    } else if (kind === 'pledge') {
      setModal({
        title: 'Compromiso verde por el río Nanay',
        content: (
          <PledgeModal
            commitments={state.siteContent.commitments}
            userPledges={currentUser.pledges || []}
            onSave={(selected) => {
              const prevSet = new Set(currentUser.pledges || []);
              let newlyAdded = 0;
              const nextCommitments = state.siteContent.commitments.map((c) => {
                const hasNow = selected.includes(c.id);
                const hadBefore = prevSet.has(c.id);
                if (hasNow && !hadBefore) {
                  newlyAdded += 1;
                  return { ...c, count: c.count + 1 };
                }
                if (!hasNow && hadBefore) {
                  return { ...c, count: Math.max(0, c.count - 1) };
                }
                return c;
              });
              setState((prev) => ({
                ...prev,
                siteContent: { ...prev.siteContent, commitments: nextCommitments },
                users: prev.users.map((u) =>
                  u.id === currentUser.id
                    ? { ...u, pledges: selected, points: (u.points || 0) + newlyAdded * 15 }
                    : u
                ),
              }));
              setModal(null);
              showToast('¡Compromiso verde guardado!', 'success');
            }}
          />
        ),
      });
    }
  };

  const handleDeleteRiskUser = (userId) => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    if (target.status !== 'En riesgo') {
      return showToast('Solo se pueden eliminar usuarios marcados en riesgo.', 'error');
    }
    setState((prev) => ({
      ...prev,
      blockedEmails: [...prev.blockedEmails, target.email.toLowerCase()],
      users: prev.users.filter((u) => u.id !== userId),
    }));
    setModal(null);
    showToast(`Usuario "${target.name}" eliminado por riesgo.`, 'success');
  };

  const handleToggleRisk = (userId, reason) => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    const nextStatus = target.status === 'En riesgo' ? 'Activo' : 'En riesgo';
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              status: nextStatus,
              riskReason:
                nextStatus === 'En riesgo'
                  ? reason.trim() || 'Marcado como usuario de riesgo por el Administrador.'
                  : '',
            }
          : u
      ),
    }));
    setModal(null);
    showToast(`Estado actualizado a ${nextStatus}.`, 'success');
  };

  const handleOpenUserModal = (user) => {
    setModal({
      title: `Detalle de usuario: ${user.name}`,
      content: (
        <UserDetailModalContent
          user={user}
          commentsCount={state.comments.filter((c) => c.authorId === user.id).length}
          experiencesCount={state.experiences.filter((e) => e.authorId === user.id).length}
          onToggleRisk={handleToggleRisk}
          onDeleteRiskUser={handleDeleteRiskUser}
        />
      ),
    });
  };

  return (
    <div className="app-shell">
      {activeView !== 'admin' ? (
        <header className="site-header">
          <div className="header-inner">
            <nav className="nav-pill" aria-label="Navegación principal">
              <a
                href="#inicio"
                className="brand-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('inicio');
                }}
              >
                <span className="brand-dot" aria-hidden="true" />
                <span>Nanay Vivo</span>
              </a>
              <span className="nav-divider" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Abrir menú"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
              <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                {PUBLIC_NAV.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="header-actions">
              {!currentUser ? (
                <button
                  type="button"
                  className="btn btn-primary btn-auth"
                  onClick={() => navigateTo('acceso')}
                >
                  Iniciar sesión
                </button>
              ) : (
                <>
                  {currentUser.role === 'Administrador' ? (
                    <button
                      type="button"
                      className="btn btn-purple btn-sm"
                      onClick={() => navigateTo('admin')}
                    >
                      Panel Admin
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="user-nav-chip"
                    onClick={() => navigateTo('acceso')}
                  >
                    <UserAvatar user={currentUser} size={32} />
                    <span className="user-chip-info">
                      <span className="user-chip-name">{currentUser.name}</span>
                      <span className="user-chip-role">{currentUser.role}</span>
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>
        </header>
      ) : (
        <header className="site-header">
          <div className="header-inner">
            <nav className="nav-pill admin-nav-pill" aria-label="Navegación de administración">
              <span className="brand-link admin-brand">
                <span className="brand-dot admin-dot" aria-hidden="true" />
                <span>Panel Admin</span>
              </span>
              <span className="nav-divider" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Abrir menú admin"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
              <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                {ADMIN_TABS.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      className={`nav-item ${adminTab === t.id ? 'active' : ''}`}
                      onClick={() => {
                        setAdminTab(t.id);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    className="nav-item admin-exit-btn"
                    onClick={() => navigateTo('inicio')}
                  >
                    Ver sitio
                  </button>
                </li>
                <li>
                  <button type="button" className="nav-item admin-logout-btn" onClick={handleLogout}>
                    Salir
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </header>
      )}

      <main className="main-container">
        {activeView === 'inicio' ? (
          <InicioView
            hero={state.siteContent.hero}
            totalReportsCount={totalReportsCount}
            onNavigate={navigateTo}
          />
        ) : null}
        {activeView === 'niveles' ? (
          <NivelesView
            points={state.siteContent.mercuryPoints}
            comments={state.comments}
            currentUser={currentUser}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
            onNavigate={navigateTo}
          />
        ) : null}
        {activeView === 'contaminantes' ? (
          <ContaminantesView contaminants={state.siteContent.contaminants} />
        ) : null}
        {activeView === 'mitos' ? (
          <MitosView
            myths={state.siteContent.myths}
            comments={state.comments}
            currentUser={currentUser}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
            onNavigate={navigateTo}
          />
        ) : null}
        {activeView === 'dinamicas' ? (
          <DinamicasView
            siteContent={state.siteContent}
            experiences={state.experiences}
            currentUser={currentUser}
            onOpenDynamic={handleOpenDynamic}
            onPublishExperience={handlePublishExperience}
            onDeleteExperience={handleDeleteExperience}
            onNavigate={navigateTo}
          />
        ) : null}
        {activeView === 'encuesta' ? (
          <EncuestaView
            questions={state.siteContent.surveyQuestions}
            onSubmitSurvey={handleSubmitSurvey}
          />
        ) : null}
        {activeView === 'denunciar' ? (
          <DenunciarView onSubmitReport={handleSubmitReport} onShowToast={showToast} />
        ) : null}
        {activeView === 'acceso' ? (
          <AccesoView
            key={currentUser?.id || 'guest'}
            currentUser={currentUser}
            onLogin={handleLogin}
            onLogout={handleLogout}
            onUpdateProfile={handleUpdateProfile}
            onOpenRegister={openRegisterModal}
            onNavigate={navigateTo}
            onShowToast={showToast}
          />
        ) : null}
        {activeView === 'admin' && currentUser?.role === 'Administrador' ? (
          <AdminPanel
            adminTab={adminTab}
            onChangeTab={setAdminTab}
            state={state}
            onUpdateState={setState}
            onOpenUserModal={handleOpenUserModal}
            onDeleteRiskUser={handleDeleteRiskUser}
            onDeleteComment={handleDeleteComment}
            onDeleteExperience={handleDeleteExperience}
            onShowToast={showToast}
          />
        ) : null}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>Nanay Vivo</strong> — Plataforma ciudadana por la defensa y monitoreo del río
            Nanay (Loreto, Perú).
          </div>
          <div className="footer-links">
            <a
              href="#niveles"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('niveles');
              }}
            >
              Niveles
            </a>
            <a
              href="#mitos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('mitos');
              }}
            >
              Mitos y verdades
            </a>
            <a
              href="#denunciar"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('denunciar');
              }}
            >
              Denuncia anónima
            </a>
          </div>
        </div>
      </footer>

      {modal ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <h3>{modal.title}</h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Cerrar ventana"
                onClick={() => setModal(null)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">{modal.content}</div>
          </div>
        </div>
      ) : null}

      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
